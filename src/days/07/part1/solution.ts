import { parse } from '../shared.ts';

function extractCoordinate(input: string): [number, number] {
  const matches = input.match(/((?:-|\+)?\d+)/gm);

  if (!matches) {
    throw new Error(input);
  }

  return [parseInt(matches[0]), parseInt(matches[1]!)];
}

function add(point: [number, number], vector: [number, number]): [number, number] {
  return [point[0] + vector[0], point[1] + vector[1]];
}

function between(point1: [number, number], point2: [number, number]): [number, number] {
  return [(point1[0] + point2[0]) / 2, (point1[1] + point2[1]) / 2];
}

export default function solve(inputData: string): string | number {
  const locations = new Map<string, string>();

  const data = parse(inputData);

  data.forEach((line) => {
    const loc = line.match(/^(\w)+/gm);

    if (loc?.length) {
      locations.set(loc[0], line);
    }
  });

  function getLocation(input: string): [number, number] {
    const position = locations.get(input);

    if (!position) {
      throw new Error();
    }

    if (position.includes('is at')) {
      return extractCoordinate(position);
    }

    if (position.includes('from')) {
      const vector = extractCoordinate(position);
      const destination = position.match(/(\w+)$/gm);

      if (!destination?.length) {
        throw new Error();
      }

      return add(getLocation(destination[0]), vector);
    }

    if (position.includes('between')) {
      const position1 = position.match(/(\w+) and/m);
      const position2 = position.match(/(\w+)$/gm);

      if (!position1?.length || !position2?.length) {
        throw new Error();
      }
      return between(getLocation(position1[1]!), getLocation(position2[0]!));
    }

    throw new Error();
  }

  return getLocation('SHOVEL')?.join(',');
}
