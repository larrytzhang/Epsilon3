/**
 * In-memory IP-based sliding-window rate limiter.
 *
 * Why in-memory: this is a single-instance demo. Persisting limits to KV /
 * Redis would be the right call for production multi-region traffic, but
 * for a portfolio demo the cost/complexity isn't justified. On Vercel each
 * serverless instance keeps its own counter, so this should be treated as
 * a defense-in-depth speed bump, not a hard quota.
 *
 * Algorithm: per-key timestamp queue. On every check we drop timestamps
 * older than the window, count what remains, and admit the request iff
 * the count is below the limit.
 */

export interface RateLimitConfig {
  /** Maximum requests allowed within the window. */
  limit: number;
  /** Window length in milliseconds. */
  windowMs: number;
}

export interface RateLimitResult {
  /** True when the request is allowed. */
  allowed: boolean;
  /** Requests remaining in the current window after this call. */
  remaining: number;
  /** Wall-clock ms until the oldest request in the window ages out. */
  retryAfterMs: number;
}

/** Default policy: 5 analyses per IP per 5 minutes. Tuned for demo traffic. */
export const DEFAULT_ANALYZE_LIMIT: RateLimitConfig = {
  limit: 5,
  windowMs: 5 * 60 * 1000,
};

const buckets = new Map<string, number[]>();

/**
 * Apply a sliding-window rate-limit decision for the given key (typically
 * an IP). Mutates the bucket: a successful call records a timestamp, a
 * blocked call does not.
 */
export function checkRateLimit(
  key: string,
  config: RateLimitConfig = DEFAULT_ANALYZE_LIMIT,
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - config.windowMs;

  const existing = buckets.get(key) ?? [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= config.limit) {
    buckets.set(key, recent);
    const oldest = recent[0];
    return {
      allowed: false,
      remaining: 0,
      retryAfterMs: Math.max(0, oldest + config.windowMs - now),
    };
  }

  recent.push(now);
  buckets.set(key, recent);

  return {
    allowed: true,
    remaining: config.limit - recent.length,
    retryAfterMs: 0,
  };
}

/**
 * Best-effort client-IP extraction from a Fetch-style Request. Trusts
 * `x-forwarded-for` and Vercel's `x-real-ip` since this app runs behind a
 * known proxy (Vercel edge / Next.js dev server).
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const real = headers.get('x-real-ip');
  if (real) return real;
  return 'unknown';
}

/**
 * Test helper — clears all in-memory buckets. Not exported through the
 * package barrel; tests can import it directly.
 */
export function _resetRateLimitForTests(): void {
  buckets.clear();
}
