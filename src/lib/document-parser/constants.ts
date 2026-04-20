import { MAX_FILE_SIZE_BYTES, SUPPORTED_MIME_TYPES, EXTENSION_TO_FILE_TYPE } from '@/lib/constants';
export { MAX_FILE_SIZE_BYTES, SUPPORTED_MIME_TYPES, EXTENSION_TO_FILE_TYPE };
export type { SupportedFileType } from '@/lib/constants';

// Parser-specific constants (not shared)
export const HEADER_FOOTER_PATTERNS: RegExp[] = [
  /^Page \d+ of \d+$/gm,
  /^Page \d+$/gm,
  /^\d+ of \d+$/gm,
  /^CONFIDENTIAL$/gim,
  /^UNCONTROLLED COPY$/gim,
  /^DRAFT$/gim,
];

export const MIN_TEXT_LENGTH = 1;
