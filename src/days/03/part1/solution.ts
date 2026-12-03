import { hasTreeAtPoints, parse, type Point } from '../shared.ts';

function pointsToCheck([x, y]: Point, size: number = 1): Point[] {
  return [
    [x, y],
    [x, y + size],
    [x + size, y + size],
    [x + size, y],
  ];
}

function inBounds({
  distance,
  height,
  width,
  point: [x, y],
}: {
  distance: number;
  height: number;
  width: number;
  point: Point;
}) {
  return x + distance < width && y + distance < height;
}

export default function solve(input: string): string | number {
  const data = parse(input);

  const mapHeight = data.length;
  const mapWidth = data[0]?.length ?? 1;

  let squaresFound = 0;

  // i dont have to check the last row
  for (let y = 0; y < mapHeight - 1; y++) {
    // i dont have to check the last column
    for (let x = 0; x < mapWidth - 1; x++) {
      const pointToCheck: Point = [x, y];
      let distance = 1;

      while (inBounds({ distance, height: mapHeight, width: mapWidth, point: pointToCheck })) {
        const points = pointsToCheck(pointToCheck, distance);

        if (hasTreeAtPoints(points, data)) {
          squaresFound++;
        }

        distance++;
      }
    }
  }

  return squaresFound;
}
