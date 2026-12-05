import { parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  return data.length;
}
