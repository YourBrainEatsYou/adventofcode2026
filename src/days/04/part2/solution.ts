import { minInstructionsNeeded, parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  return minInstructionsNeeded(data.flat());
}
