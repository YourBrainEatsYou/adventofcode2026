import { lines } from '#utils';

interface Config {
  seed: string;
  passwordStart: number;
  passwordLength: number;
}

export function parse(input: string): Config {
  const lns = lines(input).map((line) => line.split(':')[1]?.trim());

  return {
    seed: lns[0] as string,
    passwordStart: parseInt(lns[1] as string),
    passwordLength: parseInt(lns[2] as string),
  };
}

function reverseString(input: string) {
  return input.split('').toReversed().join('');
}

export function increasePasswordSize(password: string, iteration: number): string {
  if (password.length < 2 * iteration) {
    throw new Error('input pawword to short');
  }

  const slice = password.slice(iteration - 1, iteration * 2 - 1);

  return password.concat(reverseString(slice));
}
