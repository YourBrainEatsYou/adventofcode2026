import { parse } from '../shared.ts';

function setConnection(bucket: Map<number, Set<number>>, bulbA: number, bulbB: number) {
  if (!bucket.has(bulbA)) {
    bucket.set(bulbA, new Set<number>());
  }

  bucket.get(bulbA)?.add(bulbB);
}

export default function solve(input: string): string | number {
  const data = parse(input);

  const bulbs = new Map<number, Set<number>>();

  data.forEach((line) => {
    const [bulb, conn] = line.split('-');
    const connections = conn?.split(',').map((c) => parseInt(c));

    if (!bulb || !connections) {
      return;
    }

    connections.forEach((connection) => {
      setConnection(bulbs, parseInt(bulb), connection);
      setConnection(bulbs, connection, parseInt(bulb));
    });
  });

  while (bulbs.size > 1) {
    const outline = [...bulbs.entries()].filter(([, connections]) => connections.size <= 3);

    outline.forEach(([bulb]) => bulbs.delete(bulb));

    bulbs.forEach((connections) => {
      outline.forEach(([bulb]) => connections.delete(bulb));
    });
  }

  return [...bulbs.keys()][0] || 0;
}
