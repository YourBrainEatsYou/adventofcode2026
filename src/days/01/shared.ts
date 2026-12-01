import { lines } from '#utils';

/** Numbers of the input with their occurrence count, most frequent first. */
export function parse(input: string): [number, number][] {
  const counts = new Map<number, number>();

  for (const number of lines(input).map((line) => parseInt(line))) {
    counts.set(number, (counts.get(number) ?? 0) + 1);
  }

  return [...counts.entries()].toSorted(([, countA], [, countB]) => countB - countA);
}
