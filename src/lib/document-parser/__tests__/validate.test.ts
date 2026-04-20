import { validateDocument } from '../utils/validate';
import {
  EmptyDocumentError,
  FileTooLargeError,
  UnsupportedFileTypeError,
} from '../errors';
import { MAX_FILE_SIZE_BYTES } from '@/lib/constants';

describe('validateDocument', () => {
  it('passes valid PDF input', () => {
    const result = validateDocument({
      buffer: Buffer.from('x'),
      mimeType: 'application/pdf',
      filename: 'test.pdf',
    });
    expect(result.fileType).toBe('.pdf');
  });

  it('throws EmptyDocumentError for 0-byte buffer', () => {
    expect(() =>
      validateDocument({
        buffer: Buffer.alloc(0),
        mimeType: 'application/pdf',
        filename: 'test.pdf',
      })
    ).toThrow(EmptyDocumentError);
  });

  it('throws FileTooLargeError for oversized buffer', () => {
    expect(() =>
      validateDocument({
        buffer: Buffer.alloc(MAX_FILE_SIZE_BYTES + 1),
        mimeType: 'application/pdf',
        filename: 'test.pdf',
      })
    ).toThrow(FileTooLargeError);
  });

  it('throws UnsupportedFileTypeError for .doc', () => {
    expect(() =>
      validateDocument({
        buffer: Buffer.from('x'),
        mimeType: 'application/msword',
        filename: 'test.doc',
      })
    ).toThrow(UnsupportedFileTypeError);
  });
});
