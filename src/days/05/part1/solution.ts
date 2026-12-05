import { chunks } from '#utils';

import { chunksToMutations } from '../shared.ts';

function resolveMutations(mutations: ((input: number) => number)[], input = 0) {
  return mutations.reduce((acc, mutation) => mutation(acc), input);
}

export default function solve(input: string): string | number {
  const data = chunks(input, ' ');

  const availableNumbers = new Set<number>([0]);

  const mutations = chunksToMutations(data);

  const startIndexes: number[] = [];

  mutations.forEach((mutCb, index) => {
    const result = mutCb(0);

    if (result) {
      startIndexes.push(index);
    }
  });

  // 4 positions

  for (let mut1 of mutations) {
    const res1 = resolveMutations([mut1]);
    availableNumbers.add(res1);
    for (let mut2 of mutations) {
      const res2 = resolveMutations([mut1, mut2]);
      availableNumbers.add(res2);
      for (let mut3 of mutations) {
        const res3 = resolveMutations([mut1, mut2, mut3]);
        availableNumbers.add(res3);
      }
    }
  }

  return [...availableNumbers.values()].reduce((acc, num) => acc + num, 0);
}
