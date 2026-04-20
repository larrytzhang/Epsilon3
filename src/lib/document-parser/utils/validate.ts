import type { DocumentInput } from '../types';
import type { SupportedFileType } from '@/lib/constants';
import { MAX_FILE_SIZE_BYTES, resolveFileType } from '@/lib/constants';
import {
  UnsupportedFileTypeError,
  FileTooLargeError,
  EmptyDocumentError,
} from '../errors';

export interface ValidationResult {
  fileType: SupportedFileType;
}

export function validateDocument(input: DocumentInput): ValidationResult {
  if (input.buffer.length === 0) {
    throw new EmptyDocumentError(input.filename);
  }

  if (input.buffer.length > MAX_FILE_SIZE_BYTES) {
    throw new FileTooLargeError(input.buffer.length, MAX_FILE_SIZE_BYTES);
  }

  const fileType = resolveFileType(input.mimeType, input.filename);
  if (!fileType) {
    throw new UnsupportedFileTypeError(input.filename, input.mimeType);
  }

  return { fileType };
}
