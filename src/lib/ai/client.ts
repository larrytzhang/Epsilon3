import Anthropic from "@anthropic-ai/sdk";
import { ComplianceReportSchema, type ClaudeComplianceOutput } from "./schemas";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt";
import type { AnalysisInput, ComplianceReport } from "../types/compliance";
import { zodToJsonSchema } from "zod-to-json-schema";

/**
 * Claude model used for compliance analysis.
 *
 * Defaults to a recent Sonnet snapshot. Override via the `ANTHROPIC_MODEL`
 * env var when a newer model ships — model IDs are pinned by Anthropic for
 * ~12 months before deprecation, so making this configurable avoids a
 * silent breakage when the snapshot retires.
 */
const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-20250514";
const MAX_TOKENS = 16384;
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 1000;

function isRetryable(error: unknown): boolean {
  if (error instanceof Anthropic.APIError) {
    return error.status === 429 || (error.status >= 500 && error.status < 600);
  }
  return false;
}

function isAuthError(error: unknown): boolean {
  if (error instanceof Anthropic.APIError) {
    return error.status === 401 || error.status === 403;
  }
  return false;
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Create a fresh client each call so env reloads take effect (no stale singleton)
function createClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new ComplianceAnalysisError(
      "ANTHROPIC_API_KEY is not set in environment variables",
      "AUTH_ERROR"
    );
  }
  return new Anthropic({ apiKey });
}

export class ComplianceAnalysisError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "AUTH_ERROR"
      | "RATE_LIMIT"
      | "API_ERROR"
      | "VALIDATION_ERROR"
      | "TIMEOUT",
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "ComplianceAnalysisError";
  }
}

// Convert Zod schema to JSON Schema for the tool definition
const complianceReportJsonSchema = zodToJsonSchema(ComplianceReportSchema, {
  $refStrategy: "none",
});

async function callClaude(
  input: AnalysisInput
): Promise<ClaudeComplianceOutput> {
  const client = createClient();
  const userPrompt = buildUserPrompt(input.documentText, input.metadata);

  // Use tool-use to get guaranteed structured JSON output.
  // Claude is constrained to the tool's schema — no free-form text wrapping.
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    temperature: 0,
    system: SYSTEM_PROMPT,
    tools: [
      {
        name: "compliance_report",
        description:
          "Submit the structured compliance report after analyzing the procedure document.",
        input_schema: complianceReportJsonSchema as Anthropic.Tool["input_schema"],
      },
    ],
    tool_choice: { type: "tool" as const, name: "compliance_report" },
    messages: [{ role: "user", content: userPrompt }],
  });

  // Extract the tool use block
  const toolBlock = response.content.find((b) => b.type === "tool_use");
  if (!toolBlock || toolBlock.type !== "tool_use") {
    throw new ComplianceAnalysisError(
      "Claude did not return a tool_use block",
      "API_ERROR"
    );
  }

  // Validate with Zod
  const result = ComplianceReportSchema.safeParse(toolBlock.input);
  if (!result.success) {
    throw new ComplianceAnalysisError(
      `Response failed schema validation: ${result.error.message}`,
      "VALIDATION_ERROR"
    );
  }

  return result.data;
}

export async function analyzeCompliance(
  input: AnalysisInput
): Promise<ComplianceReport> {
  const startTime = Date.now();
  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const claudeOutput = await callClaude(input);

      const processingTimeMs = Date.now() - startTime;

      const report: ComplianceReport = {
        ...claudeOutput,
        metadata: {
          analyzedAt: new Date().toISOString(),
          modelUsed: MODEL,
          processingTimeMs,
        },
      };

      return report;
    } catch (error) {
      lastError = error;

      if (isAuthError(error)) {
        throw new ComplianceAnalysisError(
          "Invalid or missing ANTHROPIC_API_KEY",
          "AUTH_ERROR",
          error
        );
      }

      if (
        error instanceof ComplianceAnalysisError &&
        error.code === "VALIDATION_ERROR"
      ) {
        throw error;
      }

      if (
        error instanceof ComplianceAnalysisError &&
        error.code === "AUTH_ERROR"
      ) {
        throw error;
      }

      if (isRetryable(error) && attempt < MAX_RETRIES) {
        const delay = RETRY_DELAY_MS * Math.pow(2, attempt);
        console.error(
          `Attempt ${attempt + 1} failed, retrying in ${delay}ms:`,
          error
        );
        await sleep(delay);
        continue;
      }

      console.error(`Attempt ${attempt + 1} failed:`, error);
      break;
    }
  }

  if (lastError instanceof ComplianceAnalysisError) {
    throw lastError;
  }

  throw new ComplianceAnalysisError(
    `Claude API call failed after ${MAX_RETRIES + 1} attempts`,
    "API_ERROR",
    lastError
  );
}
