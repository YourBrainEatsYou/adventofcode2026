import { parse } from '../shared.ts';

function setConnection(bucket: Map<number, Set<number>>, bulbA: number, bulbB: number) {
  if (!bucket.has(bulbA)) {
    bucket.set(bulbA, new Set<number>());
  }

  bucket.get(bulbA)?.add(bulbB);
}

function findBulbWithConnections(bucket: Map<number, Set<number>>, connections: number[]) {
  return [...bucket.entries()].filter(([, conn]) => connections.every((c) => conn.has(c)));
}

function move(origin: [number, number], vector: [number, number]): [number, number] {
  return [origin[0] + vector[0], origin[1] + vector[1]];
}

function rotateRight(origin: [number, number], point: [number, number]): [number, number] {
  return [origin[0] + (point[1] - origin[1]), origin[1] - (point[0] - origin[0])];
}

function flip(origin: [number, number], point: [number, number]): [number, number] {
  return [2 * origin[0] - point[0], point[1]];
}
function isSamePoint(pointA: [number, number], pointB: [number, number]) {
  return pointA[0] === pointB[0] && pointA[1] === pointB[1];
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

  const edgeLength = Math.sqrt(bulbs.size);

  const corners = [...bulbs.entries()]
    .filter(([, connections]) => connections.size === 2)
    .map(([key]) => key);

  // draw square
  const lightArray: number[][] = Array(edgeLength)
    .fill(0)
    .map(() => Array(edgeLength).fill(0));

  let lastAddedElement = corners.shift() as number;

  lightArray[0]![0] = lastAddedElement;

  for (let y = 0; y < edgeLength; y++) {
    for (let x = 0; x < edgeLength; x++) {
      if (y === 0 && x === 0) {
        // set root element
        lightArray[y]![x] = lastAddedElement;
        bulbs.delete(lightArray[y]![x] ?? 0);

        x++;
      }

      const neededConnections: number[] = [];

      if (x - 1 >= 0) {
        neededConnections.push(lightArray[y]![x - 1] ?? 0);
      }

      if (y - 1 >= 0) {
        neededConnections.push(lightArray[y - 1]![x] ?? 0);
      }

      const possibilities = findBulbWithConnections(bulbs, neededConnections).toSorted(
        (a, b) => a[1].size - b[1].size,
      );

      lightArray[y]![x] = possibilities.at(0)![0]!;

      bulbs.delete(lightArray[y]![x] ?? 0);
    }
  }

  const untangledLights = new Map<number, [number, number]>();

  lightArray.forEach((line, y) => {
    line.forEach((cell, x) => {
      untangledLights.set(cell, [x, y]);
    });
  });

  // move point 1 to destination
  const p1Destination: [number, number] = [47, 30];
  const p2Destination: [number, number] = [29, 59];
  const p3Destination: [number, number] = [56, 35];

  let coordsMatch = false;

  for (let shouldFlip = 0; shouldFlip <= 1; shouldFlip++) {
    for (let rotation = 0; rotation <= 3; rotation++) {
      if (shouldFlip) {
        [...untangledLights.entries()].forEach(([key, point]) => {
          untangledLights.set(key, flip(untangledLights.get(6)!, point));
        });
      }

      [...untangledLights.entries()].forEach(([key, point]) => {
        untangledLights.set(key, rotateRight(untangledLights.get(6)!, point));
      });

      const point1 = untangledLights.get(1)!;

      const moveVector: [number, number] = [
        p1Destination[0] - point1[0],
        p1Destination[1] - point1[1],
      ];

      [...untangledLights.entries()].forEach(([key, point]) => {
        untangledLights.set(key, move(point, moveVector));
      });

      if (
        isSamePoint(p2Destination, untangledLights.get(2)!) &&
        isSamePoint(p3Destination, untangledLights.get(3)!)
      ) {
        coordsMatch = true;
        break;
      }
    }
    if (coordsMatch) {
      break;
    }
  }

  return untangledLights.get(2026)?.join(',') ?? '';
}
