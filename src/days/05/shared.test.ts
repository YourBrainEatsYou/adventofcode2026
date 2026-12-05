import { describe, expect, it } from 'vitest';

import { append, bksp, divide, extractNumber, multiply, oct, parse, replace } from './shared.ts';

describe('parse', () => {
  it('chunks the input', () => {
    const input = '[9] [*9] [/2] [1->9] [oct] [bksp]';
    const output = ['[9]', '[*9]', '[/2]', '[1->9]', '[oct]', '[bksp]'];

    expect(parse(input)).toEqual(output);
  });
});

describe('helpers', () => {
  describe('extract number', () => {
    it.each([
      { input: '[9]', output: 9 },
      { input: '[*9]', output: 9 },
      { input: '[/2]', output: 2 },
    ])('extracts only the number', ({ input, output }) => {
      expect(extractNumber(input)).toBe(output);
    });
  });
});

describe('mutation functions', () => {
  describe('append', () => {
    it('handles 0 as initial value', () => {
      expect(append(0, 3)).toEqual(3);
    });

    it('appends the value to the input', () => {
      expect(append(3, 3)).toEqual(33);
    });
  });

  describe('multiply', () => {
    it.each([
      { input: [0, 11] as [number, number], output: 0 },
      { input: [123, 11] as [number, number], output: 1353 },
    ])('multiplies the input by the value', ({ input, output }) => {
      expect(multiply(...input)).toBe(output);
    });
  });

  describe('divide', () => {
    it.each([
      { input: [118, 7] as [number, number], output: 16 },
      { input: [16, 7] as [number, number], output: 2 },
    ])('divides the input by the value', ({ input, output }) => {
      expect(divide(...input)).toBe(output);
    });
  });

  describe('replace', () => {
    it.each([
      { input: [101, [1, 8]] as [number, [number, number]], output: 808 },
      { input: [0, [0, 8]] as [number, [number, number]], output: 8 },
    ])('replaces the input by the value', ({ input, output }) => {
      expect(replace(...input)).toBe(output);
    });
  });

  describe('oct', () => {
    it.each([
      { input: 123, output: 173 },
      { input: 173, output: 255 },
    ])('gets the octal representation of the string', ({ input, output }) => {
      expect(oct(input)).toBe(output);
    });
  });

  describe('bksp', () => {
    it.each([
      { input: 26, output: 2 },
      { input: 2, output: 0 },
      { input: 0, output: 0 },
    ])('removes the last digit', ({ input, output }) => {
      expect(bksp(input)).toBe(output);
    });
  });
});
