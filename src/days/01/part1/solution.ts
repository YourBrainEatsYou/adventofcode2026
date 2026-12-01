import { parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const top3 = parse(input).slice(0, 3);

  return top3.reduce((acc, [number]) => acc * number, 1);
}
