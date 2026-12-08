import { increasePasswordSize, parse } from '../shared.ts';

export default function solve(input: string): string | number {
  const data = parse(input);

  const minLength = data.passwordLength + data.passwordStart;

  // prepare string
  let iteration = 0;
  let pwdString = data.seed;

  while (pwdString.length <= minLength) {
    iteration++;
    pwdString = increasePasswordSize(pwdString, iteration);
  }

  return pwdString.slice(data.passwordStart - 1, minLength - 1);
}
