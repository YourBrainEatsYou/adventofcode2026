import { parse, runProgram } from '../shared.ts';

export default function solve(input: string): string | number {
  return runProgram(parse(input));
}
