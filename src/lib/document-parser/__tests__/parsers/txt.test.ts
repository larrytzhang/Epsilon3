import { readFileSync } from 'fs';
import path from 'path';
import { parseTxt } from '../../parsers/txt';

const fixtures = path.join(__dirname, '../fixtures');

describe('parseTxt', () => {
  it('reads UTF-8 text', async () => {
    const buffer = readFileSync(path.join(fixtures, 'sample.txt'));
    const result = await parseTxt(buffer, 'sample.txt');
    expect(result.text).toContain('Hello, this is sample text for testing.');
    expect(result.pageCount).toBe(1);
  });

  it('reads UTF-8 with BOM', async () => {
    const buffer = readFileSync(path.join(fixtures, 'sample-utf8-bom.txt'));
    const result = await parseTxt(buffer, 'sample-utf8-bom.txt');
    expect(result.text).not.toContain('\uFEFF');
  });

  it('returns empty for empty buffer', async () => {
    const result = await parseTxt(Buffer.alloc(0), 'empty.txt');
    expect(result.text).toBe('');
    expect(result.pageCount).toBe(1);
  });
});
