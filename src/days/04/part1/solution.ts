import { minInstructionsNeeded, parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  let result = 0;

  data.forEach((barcode) => {
    result += minInstructionsNeeded(barcode);
  });

  return result;
}
