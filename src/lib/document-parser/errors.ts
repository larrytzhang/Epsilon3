export class DocumentParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DocumentParseError';
  }
}

export class UnsupportedFileTypeError extends DocumentParseError {
  constructor(filename: string, mimeType: string) {
    super(
      `Unsupported file type: "${filename}" (MIME: ${mimeType}). Supported: PDF, DOCX, TXT.`
    );
    this.name = 'UnsupportedFileTypeError';
  }
}

export class FileTooLargeError extends DocumentParseError {
  constructor(sizeBytes: number, maxBytes: number) {
    super(
      `File size ${(sizeBytes / 1024 / 1024).toFixed(1)}MB exceeds limit of ${(maxBytes / 1024 / 1024).toFixed(0)}MB.`
    );
    this.name = 'FileTooLargeError';
  }
}

export class EmptyDocumentError extends DocumentParseError {
  constructor(filename: string) {
    super(`Document "${filename}" contains no extractable text.`);
    this.name = 'EmptyDocumentError';
  }
}

export class CorruptedDocumentError extends DocumentParseError {
  constructor(filename: string, reason?: string) {
    super(
      `Document "${filename}" appears corrupted${reason ? ': ' + reason : ''}.`
    );
    this.name = 'CorruptedDocumentError';
  }
}
