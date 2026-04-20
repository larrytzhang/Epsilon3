import { resolveFileType } from '../lib/constants';

describe('resolveFileType', () => {
  it('returns .pdf for application/pdf', () => {
    expect(resolveFileType('application/pdf', 'doc.pdf')).toBe('.pdf');
  });

  it('returns .docx for correct MIME', () => {
    expect(
      resolveFileType(
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'doc.docx'
      )
    ).toBe('.docx');
  });

  it('returns .txt for text/plain', () => {
    expect(resolveFileType('text/plain', 'readme.txt')).toBe('.txt');
  });

  it('falls back to extension when MIME is unknown', () => {
    expect(resolveFileType('application/x-unknown', 'file.pdf')).toBe('.pdf');
  });

  it('falls back to extension for application/octet-stream', () => {
    expect(resolveFileType('application/octet-stream', 'log.txt')).toBe('.txt');
  });

  it('handles uppercase MIME', () => {
    expect(resolveFileType('APPLICATION/PDF', 'x.pdf')).toBe('.pdf');
  });

  it('handles MIME with whitespace', () => {
    expect(resolveFileType('  application/pdf  ', 'x.pdf')).toBe('.pdf');
  });

  it('returns null for unsupported type', () => {
    expect(resolveFileType('image/png', 'photo.png')).toBeNull();
  });

  it('returns null for .doc extension', () => {
    expect(resolveFileType('application/msword', 'old.doc')).toBeNull();
  });

  it('returns null for no extension + unknown MIME', () => {
    expect(resolveFileType('application/octet-stream', 'README')).toBeNull();
  });
});
