import type { SupportedFileType } from '@/lib/constants';

export interface DocumentInput {
  buffer: Buffer;
  mimeType: string;
  filename: string;
}

export interface DocumentMetadata {
  filename: string;
  fileType: SupportedFileType;
  pageCount: number;
  wordCount: number;
  fileSizeBytes: number;
}

export interface ParsedDocument {
  text: string;
  metadata: DocumentMetadata;
}

export interface ParserResult {
  text: string;
  pageCount: number;
}
