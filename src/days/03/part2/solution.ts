import { hasTreeAtPoints, parse, type Point } from '../shared.ts';

function getSquareCorners([x, y]: Point, hypothenuse: number = 1) {
  let points: Point[][] = [];

  let kathete1 = hypothenuse;
  let kathete2 = 0;

  while (kathete1 > 0) {
    let p1: Point = [x, y];
    let p2: Point = [p1[0] + kathete1, p1[1] + kathete2];
    let p3: Point = [p2[0] - kathete2, p2[1] + kathete1];
    let p4: Point = [p3[0] - kathete1, p3[1] - kathete2];

    points.push([p1, p2, p3, p4]);

    kathete1--;
    kathete2++;
  }

  return points;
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

      while (distance < mapWidth) {
        const squares = getSquareCorners(pointToCheck, distance);

        squares.forEach((points) => {
          try {
            if (hasTreeAtPoints(points, data)) {
              squaresFound++;
            }
          } catch {}
        });

        distance++;
      }
    }
  }

  return squaresFound;
}
