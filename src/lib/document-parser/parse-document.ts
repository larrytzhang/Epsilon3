import type { DocumentInput, ParsedDocument } from './types';
import type { SupportedFileType } from '@/lib/constants';
import { validateDocument } from './utils/validate';
import { cleanText, countWords } from './utils/clean-text';
import { parsePdf } from './parsers/pdf';
import { parseDocx } from './parsers/docx';
import { parseTxt } from './parsers/txt';
import { EmptyDocumentError } from './errors';
import { MIN_TEXT_LENGTH } from './constants';

/**
 * Main entry point. Accepts a document buffer + metadata, returns
 * cleaned text with metadata.
 *
 * Flow:
 * 1. Validate input (size, type)
 * 2. Detect file type
 * 3. Delegate to format-specific parser
 * 4. Clean extracted text
 * 5. Validate non-empty
 * 6. Build metadata
 * 7. Return ParsedDocument
 */
export async function parseDocument(
  input: DocumentInput
): Promise<ParsedDocument> {
  // Step 1-2: Validate and detect type
  const { fileType } = validateDocument(input);

  // Step 3: Parse
  const parserResult = await getParser(fileType)(input.buffer, input.filename);

  // Step 4: Clean
  const text = cleanText(parserResult.text);

  // Step 5: Check non-empty
  if (text.length < MIN_TEXT_LENGTH) {
    throw new EmptyDocumentError(input.filename);
  }

  // Step 6-7: Build and return
  return {
    text,
    metadata: {
      filename: input.filename,
      fileType,
      pageCount: parserResult.pageCount,
      wordCount: countWords(text),
      fileSizeBytes: input.buffer.length,
    },
  };
}

function getParser(
  fileType: SupportedFileType
): (buffer: Buffer, filename: string) => Promise<{ text: string; pageCount: number }> {
  switch (fileType) {
    case '.pdf':
      return parsePdf;
    case '.docx':
      return parseDocx;
    case '.txt':
      return parseTxt;
  }
}
