import { describe, expect, it } from 'vitest';

import { increasePasswordSize, parse } from './shared.ts';

describe('parse', () => {
  it('splits the Input into lines', () => {
    expect(parse('seed: asd\npasswordStart: 3\nlength: 5')).toEqual({
      seed: 'asd',
      passwordStart: 3,
      passwordLength: 5,
    });
  });
});

describe('increasePasswordSize', () => {
  it.each([
    { pwd: 'abcde', iteration: 1, out: 'abcdea' },
    { pwd: 'abcdea', iteration: 2, out: 'abcdeacb' },
    { pwd: 'abcdeacb', iteration: 3, out: 'abcdeacbedc' },
    {
      pwd: 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd',
      iteration: 11,
      out: 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc',
    },
  ])('should append the rewerse to the end of the password', ({ pwd, iteration, out }) => {
    const result = increasePasswordSize(pwd, iteration);

    expect(result).toBe(out);
  });
});
