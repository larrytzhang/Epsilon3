import { cleanText, countWords } from '../utils/clean-text';

describe('cleanText', () => {
  it('normalizes \\r\\n to \\n', () => {
    expect(cleanText('a\r\nb')).toBe('a\nb');
  });

  it('collapses 3+ newlines to 2', () => {
    expect(cleanText('a\n\n\n\nb')).toBe('a\n\nb');
  });

  it('collapses multiple spaces to one', () => {
    expect(cleanText('hello    world')).toBe('hello world');
  });

  it('strips null bytes', () => {
    expect(cleanText('he\x00llo')).toBe('hello');
  });

  it('strips header/footer patterns', () => {
    expect(cleanText('Hello\nPage 1 of 5\nWorld')).toBe('Hello\n\nWorld');
  });

  it('trims each line', () => {
    expect(cleanText('  hello  \n  world  ')).toBe('hello\nworld');
  });

  it('returns empty for whitespace-only input', () => {
    expect(cleanText('   \n\n  \t  ')).toBe('');
  });
});

describe('countWords', () => {
  it('counts words', () => {
    expect(countWords('hello world foo')).toBe(3);
  });

  it('returns 0 for empty string', () => {
    expect(countWords('')).toBe(0);
  });

  it('returns 0 for whitespace-only', () => {
    expect(countWords('   ')).toBe(0);
  });

  it('handles multi-line text', () => {
    expect(countWords('one two\nthree four')).toBe(4);
  });
});
