import { grid } from '#utils';

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[][] {
  return grid(input);
}

export function isTree(cell: string) {
  return cell === '#';
}
