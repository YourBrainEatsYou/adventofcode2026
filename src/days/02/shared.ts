import { chars } from '#utils';

/** Input preparation shared by both Puzzles. */
export function parse(input: string): string[] {
  return chars(input);
}

export const createWaypoints = () => ['r', 'o', 'y', 'g', 'b', 'v'];

export function rotateWaypoints(index: number, waypoints: string[]) {
  const removedWaypoints = waypoints.splice(0, index);
  waypoints.push(...removedWaypoints);
}

export function calculateDistance(to: string, waypoints: string[]) {
  const distance = waypoints.indexOf(to) || waypoints.length;

  return distance;
}

export function runProgram(program: string[]) {
  const waypoints = createWaypoints();
  let acc = 0;

  program.forEach((point) => {
    const distance = calculateDistance(point, waypoints);
    rotateWaypoints(distance, waypoints);

    acc += distance;
  });

  return acc;
}
