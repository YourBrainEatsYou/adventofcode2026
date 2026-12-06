import { lines } from '#utils';

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[] {
  return lines(input);
}
