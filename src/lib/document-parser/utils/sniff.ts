import type { SupportedFileType } from '@/lib/constants';

/**
 * Magic-byte file-type sniffer.
 *
 * Used as a defense-in-depth check after MIME / extension validation. A
 * malicious or careless caller can trivially set Content-Type to anything;
 * this verifies the bytes actually match the claimed format.
 *
 *  - PDF:  starts with "%PDF-"   (0x25 0x50 0x44 0x46 0x2D)
 *  - DOCX: ZIP container         (0x50 0x4B 0x03 0x04 / 0x05 0x06 / 0x07 0x08)
 *  - TXT:  no magic; we accept iff the prefix is mostly printable text
 */

const PDF_MAGIC = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d]); // "%PDF-"
const ZIP_MAGICS = [
  Buffer.from([0x50, 0x4b, 0x03, 0x04]),
  Buffer.from([0x50, 0x4b, 0x05, 0x06]),
  Buffer.from([0x50, 0x4b, 0x07, 0x08]),
];

/** Return the format the buffer's magic bytes claim, or null if unknown. */
export function sniffFileType(buffer: Buffer): SupportedFileType | null {
  if (buffer.length === 0) return null;

  if (buffer.subarray(0, PDF_MAGIC.length).equals(PDF_MAGIC)) {
    return '.pdf';
  }

  for (const magic of ZIP_MAGICS) {
    if (buffer.subarray(0, magic.length).equals(magic)) {
      return '.docx';
    }
  }

  if (looksLikePlainText(buffer)) {
    return '.txt';
  }

  return null;
}

/**
 * True when the first 1KB of the buffer is at least 90% printable ASCII +
 * common whitespace (newline, tab, CR). Heuristic, but a good guard against
 * binary blobs masquerading as `.txt`.
 */
function looksLikePlainText(buffer: Buffer): boolean {
  const sample = buffer.subarray(0, Math.min(buffer.length, 1024));
  if (sample.length === 0) return false;

  let printable = 0;
  for (const byte of sample) {
    const isPrintable =
      (byte >= 0x20 && byte <= 0x7e) ||
      byte === 0x09 ||
      byte === 0x0a ||
      byte === 0x0d;
    if (isPrintable) printable += 1;
  }
  return printable / sample.length >= 0.9;
}

/**
 * Verify the sniffed format matches the claimed format. Returns null on
 * match, or a human-readable error string on mismatch.
 */
export function verifyContentMatchesType(
  buffer: Buffer,
  claimed: SupportedFileType,
): string | null {
  const sniffed = sniffFileType(buffer);
  if (sniffed === null) {
    return 'Could not recognize the file contents as a supported format.';
  }
  if (sniffed !== claimed) {
    return `File contents look like ${sniffed} but the file claims to be ${claimed}.`;
  }
  return null;
}
