import { fromCharCode, padStart, padEnd } from './sample.js';

describe('Variant 17 functions', () => {

  // 🔹 fromCharCode
  test('code 65 -> A', () => {
    expect(fromCharCode(65)).toBe('A');
  });

  test('code 97 -> a', () => {
    expect(fromCharCode(97)).toBe('a');
  });

  test('code 48 -> 0', () => {
    expect(fromCharCode(48)).toBe('0');
  });

  test('code 8364 -> €', () => {
    expect(fromCharCode(8364)).toBe('€');
  });

  test('code 0 -> \\u0000', () => {
    expect(fromCharCode(0)).toBe('\u0000');
  });

  // 🔹 padStart
  test('padStart basic', () => {
    expect(padStart('5', 3, '0')).toBe('005');
  });

  test('padStart no padding needed', () => {
    expect(padStart('123', 2, '0')).toBe('123');
  });

  test('padStart with spaces', () => {
    expect(padStart('hi', 5, ' ')).toBe('   hi');
  });

  test('padStart long pad string', () => {
    expect(padStart('a', 4, 'xyz')).toBe('xyza');
  });

  test('padStart empty pad', () => {
    expect(padStart('a', 3, '')).toBe('a');
  });

  // 🔹 padEnd
  test('padEnd basic', () => {
    expect(padEnd('5', 3, '0')).toBe('500');
  });

  test('padEnd no padding needed', () => {
    expect(padEnd('123', 2, '0')).toBe('123');
  });

  test('padEnd with spaces', () => {
    expect(padEnd('hi', 5, ' ')).toBe('hi   ');
  });

  test('padEnd long pad string', () => {
    expect(padEnd('a', 4, 'xyz')).toBe('axyz');
  });

  test('padEnd empty pad', () => {
    expect(padEnd('a', 3, '')).toBe('a');
  });

});