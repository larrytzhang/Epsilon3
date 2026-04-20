import type { ParserResult } from '../types';

export async function parseTxt(
  buffer: Buffer,
  _filename: string
): Promise<ParserResult> {
  let text: string;

  // Strip UTF-8 BOM if present
  if (buffer.length >= 3 && buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf) {
    text = buffer.toString('utf8').slice(1);
  } else {
    text = buffer.toString('utf8');
  }

  return { text, pageCount: 1 };
}
