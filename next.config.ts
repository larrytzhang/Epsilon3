import type { NextConfig } from 'next';

/**
 * Standard security headers applied to every response.
 *
 * - X-Content-Type-Options: stops MIME-sniffing attacks.
 * - X-Frame-Options: clickjacking defense.
 * - Referrer-Policy: don't leak full URLs to outbound links.
 * - Permissions-Policy: disable browser APIs we never use.
 * - Strict-Transport-Security: pins HTTPS for repeat visitors (Vercel-served).
 * - X-DNS-Prefetch-Control: small perf win.
 *
 * No CSP yet because the demo loads a Google Font and an Anthropic asset
 * indirectly via Next/font; tightening this is a follow-up.
 */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
