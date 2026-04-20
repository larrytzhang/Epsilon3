/**
 * Token-budget guardrail for the compliance analyzer.
 *
 * Anthropic charges per token and Claude rejects requests that exceed the
 * model's context window. For a portfolio demo we want to fail fast and
 * cheap on documents that are too long, with a friendly message — *before*
 * the API call burns budget.
 *
 * The estimate uses the standard rule of thumb: ~4 characters per token for
 * English-ish text. We leave generous headroom for the system prompt and
 * the model's response.
 */

/** Approximate characters-per-token ratio used to estimate input size. */
const CHARS_PER_TOKEN = 4;

/**
 * Hard ceiling on estimated input tokens. The Sonnet 4 context window is
 * ~200K, but we cap aggressively to keep cost predictable for the demo and
 * to leave room for the (~4K-token) system prompt and the response.
 */
export const MAX_INPUT_TOKENS = 12_000;

/** Maximum document character length implied by MAX_INPUT_TOKENS. */
export const MAX_INPUT_CHARS = MAX_INPUT_TOKENS * CHARS_PER_TOKEN;

/**
 * Estimate the token count of a text string. Cheap, deterministic, and
 * conservative enough for a guardrail; do not use as a billing estimator.
 */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / CHARS_PER_TOKEN);
}

/**
 * True when a document is too long to safely send to the analyzer.
 */
export function exceedsTokenBudget(text: string): boolean {
  return estimateTokens(text) > MAX_INPUT_TOKENS;
}
