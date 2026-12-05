import { chunks } from '#utils';

import { chunksToMutations } from '../shared.ts';

function mutateWithOverflowProtection(mutation: (input: number) => number, input: number) {
  const result = mutation(input);

  if (result > 9999) {
    return input;
  }

  return result;
}

export default function solve(input: string): string | number {
  const data = chunks(input, ' ');

  const availableNumbers = new Set<number>([0]);

  const mutations = chunksToMutations(data);

  function tryNext(nextInput: number = 0) {
    for (let mutation of mutations) {
      const result = mutateWithOverflowProtection(mutation, nextInput);

      if (availableNumbers.has(result)) {
        continue;
      }

      availableNumbers.add(result);
      tryNext(result);
    }
  }

  tryNext(0);

  return [...availableNumbers.values()].reduce((acc, num) => acc + num, 0);
}
