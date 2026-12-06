import { describe, expect, it } from 'vitest';

import { parse } from './shared.ts';

describe('parse', () => {
  it('splits the Input into lines', () => {
    expect(parse('a\nb\n')).toEqual(['a', 'b']);
  });
});
