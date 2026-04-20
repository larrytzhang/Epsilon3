import pdfParse from 'pdf-parse';
import type { ParserResult } from '../types';
import { CorruptedDocumentError } from '../errors';

/**
 * Extract text from a PDF buffer.
 *
 * Uses pdf-parse (wraps pdf.js). Returns raw text and page count.
 * Throws CorruptedDocumentError if pdf-parse fails to read the file.
 */
export async function parsePdf(
  buffer: Buffer,
  filename: string
): Promise<ParserResult> {
  try {
    // Cap page count as a defense-in-depth against malicious PDFs that
    // pass the 10 MB file-size check but explode internally (compressed
    // streams, malformed page trees). Real procedure docs almost never
    // exceed 500 pages; if a legitimate one does, the user can split it.
    const data = await pdfParse(buffer, {
      max: 500,
    });

    return {
      text: data.text,
      pageCount: data.numpages,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);

    // pdf-parse throws generic errors for corrupted files
    if (
      message.includes('Invalid PDF') ||
      message.includes('password') ||
      message.includes('encrypted')
    ) {
      throw new CorruptedDocumentError(filename, message);
    }

    throw new CorruptedDocumentError(
      filename,
      `PDF parsing failed: ${message}`
    );
  }
}
