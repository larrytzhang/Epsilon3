import { NextRequest } from 'next/server';
import { parseDocument } from '@/lib/document-parser';
import { analyzeCompliance } from '@/lib/ai';
import { MAX_INPUT_TOKENS, exceedsTokenBudget } from '@/lib/ai/limits';
import { resolveFileType, MAX_FILE_SIZE_BYTES } from '@/lib/constants';
import { verifyContentMatchesType } from '@/lib/document-parser/utils/sniff';
import {
  checkRateLimit,
  getClientIp,
  DEFAULT_ANALYZE_LIMIT,
} from '@/lib/rate-limit';

type ErrorCode =
  | 'NO_FILE'
  | 'FILE_TOO_LARGE'
  | 'INVALID_FILE_TYPE'
  | 'EMPTY_FILE'
  | 'PARSE_ERROR'
  | 'DOC_TOO_LONG'
  | 'RATE_LIMITED'
  | 'AI_ERROR'
  | 'INTERNAL_ERROR';

/**
 * Build a uniform error response. All API errors share this envelope so the
 * client can dispatch on `error.code` without parsing free-form messages.
 */
function errorResponse(
  status: number,
  code: ErrorCode,
  message: string,
  extraHeaders?: Record<string, string>,
) {
  return Response.json(
    { success: false, error: { code, message } },
    { status, headers: extraHeaders },
  );
}

/**
 * POST /api/analyze
 *
 * Accepts `multipart/form-data` with a single `file` field (PDF / DOCX / TXT,
 * ≤ 10 MB), validates and parses it, then asks Claude to evaluate it against
 * the eight bundled compliance standards.
 *
 * Layered defenses (in order):
 *   1. IP rate limit (defense against demo-key abuse)
 *   2. Form-data parsing
 *   3. File presence + size + emptiness
 *   4. MIME / extension whitelist
 *   5. Magic-byte sniffing (rejects mismatched content)
 *   6. Document parsing
 *   7. Token-budget guardrail (cheap fail-fast before Claude)
 *   8. Claude analysis
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Rate limit per client IP.
    const ip = getClientIp(request.headers);
    const rl = checkRateLimit(ip);
    if (!rl.allowed) {
      const retryAfterSec = Math.ceil(rl.retryAfterMs / 1000);
      return errorResponse(
        429,
        'RATE_LIMITED',
        `Too many analyses from your IP. Try again in ${retryAfterSec}s.`,
        {
          'Retry-After': String(retryAfterSec),
          'X-RateLimit-Limit': String(DEFAULT_ANALYZE_LIMIT.limit),
          'X-RateLimit-Remaining': '0',
        },
      );
    }

    // 2. Parse multipart form data.
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return errorResponse(
        400,
        'NO_FILE',
        "Request must be multipart/form-data with a 'file' field.",
      );
    }

    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return errorResponse(
        400,
        'NO_FILE',
        "No file provided. Include a 'file' field in the form data.",
      );
    }

    // 3. Size + emptiness.
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return errorResponse(
        413,
        'FILE_TOO_LARGE',
        `File exceeds maximum size of 10 MB. Received: ${(file.size / 1024 / 1024).toFixed(1)} MB.`,
      );
    }
    if (file.size === 0) {
      return errorResponse(400, 'EMPTY_FILE', 'Uploaded file is empty.');
    }

    // 4. MIME / extension whitelist.
    const filename = file.name || 'unknown';
    const fileType = resolveFileType(file.type, filename);
    if (!fileType) {
      return errorResponse(
        415,
        'INVALID_FILE_TYPE',
        `Unsupported file type "${file.type}". Accepted types: PDF, DOCX, TXT.`,
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 5. Magic-byte sniffing — reject bytes that don't match the claimed type.
    const mismatchReason = verifyContentMatchesType(buffer, fileType);
    if (mismatchReason) {
      return errorResponse(415, 'INVALID_FILE_TYPE', mismatchReason);
    }

    // 6. Parse document into clean text.
    let parsed;
    try {
      parsed = await parseDocument({
        buffer,
        mimeType: file.type,
        filename,
      });
    } catch (err) {
      console.error('Document parsing failed:', err);
      const message =
        err instanceof Error ? err.message : 'Unknown parsing error';
      return errorResponse(
        422,
        'PARSE_ERROR',
        `Failed to parse document: ${message}`,
      );
    }

    if (!parsed.text || parsed.text.trim().length === 0) {
      return errorResponse(
        422,
        'PARSE_ERROR',
        'Document appears to contain no readable text.',
      );
    }

    // 7. Token-budget guardrail — fail fast before paying for a Claude call.
    if (exceedsTokenBudget(parsed.text)) {
      return errorResponse(
        413,
        'DOC_TOO_LONG',
        `Document is too long for this demo (~${MAX_INPUT_TOKENS.toLocaleString()} token limit). Try a shorter procedure or a section of the document.`,
      );
    }

    // 8. Claude compliance analysis.
    let report;
    try {
      report = await analyzeCompliance({
        documentText: parsed.text,
        metadata: {
          filename: parsed.metadata.filename,
          fileType: parsed.metadata.fileType,
          pageCount: parsed.metadata.pageCount,
        },
      });
    } catch (err) {
      console.error('AI analysis failed:', err);
      const message = err instanceof Error ? err.message : 'Unknown AI error';
      return errorResponse(
        502,
        'AI_ERROR',
        `Compliance analysis failed: ${message}`,
      );
    }

    return Response.json(
      { success: true, report },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': String(DEFAULT_ANALYZE_LIMIT.limit),
          'X-RateLimit-Remaining': String(rl.remaining),
        },
      },
    );
  } catch (err) {
    console.error('Unexpected error in /api/analyze:', err);
    return errorResponse(
      500,
      'INTERNAL_ERROR',
      'An unexpected error occurred. Please try again.',
    );
  }
}
