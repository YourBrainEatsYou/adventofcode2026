import { chunks } from '#utils';

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[] {
  return chunks(input, ' ');
}

type InputMutation = (input: number, value: number) => number;

export const append: InputMutation = (input, value) => {
  if (!input) {
    return value;
  }

  return parseInt(`${input}${value}`);
};

export const multiply: InputMutation = (input, value) => {
  return input * value;
};

export const divide: InputMutation = (input, value) => {
  if (value === 0) {
    return 0;
  }
  return Math.floor(input / value);
};

export const replace = (input: number, [from, to]: [number, number]) => {
  return parseInt(input.toString().replaceAll(from.toString(), to.toString()));
};

export const oct = (input: number) => {
  return parseInt(input.toString(8));
};

export const bksp = (input: number) => {
  return divide(input, 10);
};

export function extractNumber(input: string) {
  const matches = input.match(/(\d+)/gm);

  if (!matches?.length) {
    return 0;
  }

  return parseInt(matches[0]);
}

export function chunkToMutationFn(chunk: string): (input: number) => number {
  if (chunk === '[bksp]') {
    return bksp;
  }

  if (chunk === '[oct]') {
    return oct;
  }

  if (chunk.includes('*')) {
    return function mult(input: number) {
      return multiply(input, extractNumber(chunk));
    };
  }

  if (chunk.includes('/')) {
    return function div(input: number) {
      return divide(input, extractNumber(chunk));
    };
  }

  if (chunk.includes('->')) {
    const parts = chunk.split('->');

    const value: [number, number] = [extractNumber(parts[0] ?? ''), extractNumber(parts[1] ?? '')];

    return function rep(input) {
      return replace(input, value);
    };
  }

  // append
  return function app(input: number) {
    return append(input, extractNumber(chunk));
  };
}

export function chunksToMutations(mutationChunk: string[]): ((input: number) => number)[] {
  return mutationChunk.map((chunk) => chunkToMutationFn(chunk));
}
