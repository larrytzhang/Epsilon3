import mammoth from 'mammoth';
import * as cheerio from 'cheerio';
import type { ParserResult } from '../types';
import { CorruptedDocumentError } from '../errors';

/**
 * Extract text from a DOCX buffer.
 *
 * Strategy: Use mammoth to convert to HTML, then use cheerio to extract
 * text with paragraph structure preserved as newlines.
 *
 * DOCX has no concept of "pages" at the file level (page breaks are
 * rendering-dependent), so pageCount is estimated from word count
 * (~250 words/page) with a minimum of 1.
 */
export async function parseDocx(
  buffer: Buffer,
  filename: string
): Promise<ParserResult> {
  try {
    const result = await mammoth.convertToHtml({ buffer });
    const html = result.value;

    // Use cheerio to extract text with structure
    const $ = cheerio.load(html);

    // Build text: each block element gets a newline
    const paragraphs: string[] = [];
    $('p, h1, h2, h3, h4, h5, h6, li, tr').each((_, el) => {
      const text = $(el).text().trim();
      if (text) {
        paragraphs.push(text);
      }
    });

    const text = paragraphs.join('\n');

    // Estimate page count (~250 words per page)
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const pageCount = Math.max(1, Math.ceil(wordCount / 250));

    return { text, pageCount };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);

    if (message.includes('Could not find')) {
      throw new CorruptedDocumentError(
        filename,
        'Not a valid DOCX file (missing required XML parts)'
      );
    }

    throw new CorruptedDocumentError(
      filename,
      `DOCX parsing failed: ${message}`
    );
  }
}
