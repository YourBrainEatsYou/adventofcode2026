import { parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const least3 = parse(input).slice(-3);

  return least3.reduce((acc, [number]) => acc * number, 1);
}
