import { HEADER_FOOTER_PATTERNS } from '../constants';

/**
 * Clean extracted text:
 * 1. Normalize line endings to \n
 * 2. Strip common header/footer patterns
 * 3. Collapse 3+ consecutive newlines to 2
 * 4. Collapse multiple spaces/tabs to single space (per line)
 * 5. Trim leading/trailing whitespace
 * 6. Remove null bytes and control characters (except \n, \t)
 */
export function cleanText(raw: string): string {
  let text = raw;

  // Remove null bytes and non-printable control chars (keep \n \t)
  text = text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');

  // Normalize line endings
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // Strip header/footer patterns
  for (const pattern of HEADER_FOOTER_PATTERNS) {
    // Reset lastIndex for global regexes
    pattern.lastIndex = 0;
    text = text.replace(pattern, '');
  }

  // Collapse runs of whitespace within lines (spaces/tabs only, not newlines)
  text = text.replace(/[^\S\n]+/g, ' ');

  // Collapse 3+ consecutive newlines to 2
  text = text.replace(/\n{3,}/g, '\n\n');

  // Trim each line
  text = text
    .split('\n')
    .map((line) => line.trim())
    .join('\n');

  // Trim entire string
  text = text.trim();

  return text;
}

/**
 * Count words in cleaned text.
 */
export function countWords(text: string): number {
  if (!text.trim()) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}
