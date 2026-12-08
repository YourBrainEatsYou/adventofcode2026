import { parse } from '../shared.ts';

function find(index: number, seed: string) {
  let position = index;

  while (position >= seed.length) {
    // offset into the appended part, after the seed
    const appendedOffset = position - seed.length;

    // chunks fully appended before this position: inverse of the triangular number n(n+1)/2
    const completedChunks = Math.floor((Math.sqrt(8 * appendedOffset + 1) - 1) / 2);
    const chunkStart = (completedChunks * (completedChunks + 1)) / 2;
    const offsetInChunk = appendedOffset - chunkStart;

    // the chunk is a reversed copy, so map back to the position it was copied from
    position = 2 * completedChunks - offsetInChunk;
  }

  return seed[position];
}

export default function solve(input: string): string | number {
  const config = parse(input);

  config.passwordStart += 100000000000000;

  let pwd = '';

  for (let i = 0; i < config.passwordLength; i++) {
    const index = config.passwordStart + i;

    pwd += find(index - 1, config.seed);
  }

  return pwd;
}
