import { grid } from '#utils';
// x -
// y |

export type Point = [number, number];

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[][] {
  return grid(input);
}

export function isTree(cell: string) {
  return cell === '#';
}
function getMapTerrain(map: string[][], [x, y]: Point) {
  if (!map[y] || !map[y][x]) {
    throw new Error(`${x}|${y} is out of bounds`);
  }

  return map[y][x];
}

export function hasTreeAtPoints(points: Point[], map: string[][]) {
  return points.every((point) => isTree(getMapTerrain(map, point)));
}
