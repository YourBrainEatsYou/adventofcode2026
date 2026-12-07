import { solveFor } from '../shared.ts';

export default async function solve(inputData: string) {
  return solveFor('X', inputData).join(',');
}
