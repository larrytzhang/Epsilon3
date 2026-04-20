export type SupportedFileType = ".pdf" | ".docx" | ".txt";

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const SUPPORTED_MIME_TYPES: Record<string, SupportedFileType> = {
  "application/pdf": ".pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    ".docx",
  "text/plain": ".txt",
};

export const EXTENSION_TO_FILE_TYPE: Record<string, SupportedFileType> = {
  ".pdf": ".pdf",
  ".docx": ".docx",
  ".txt": ".txt",
};

export const ACCEPTED_MIME_TYPES = Object.keys(SUPPORTED_MIME_TYPES);

export const ACCEPTED_EXTENSIONS = new Set(Object.keys(EXTENSION_TO_FILE_TYPE));

/**
 * Resolve file type from MIME type with extension fallback.
 * Returns null if type is not supported.
 */
export function resolveFileType(
  mimeType: string,
  filename: string
): SupportedFileType | null {
  const fromMime = SUPPORTED_MIME_TYPES[mimeType.toLowerCase().trim()];
  if (fromMime) return fromMime;

  const dot = filename.lastIndexOf(".");
  if (dot !== -1) {
    const ext = filename.slice(dot).toLowerCase();
    const fromExt = EXTENSION_TO_FILE_TYPE[ext];
    if (fromExt) return fromExt;
  }

  return null;
}
