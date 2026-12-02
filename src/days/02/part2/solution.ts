import {
  calculateDistance,
  createWaypoints,
  parse,
  rotateWaypoints,
  runProgram,
} from '../shared.ts';

function createSort(data: string[]): string[] {
  const availableStops = [...new Set(data)];
  const sortedStops = [];
  const waypoints = createWaypoints();

  while (availableStops.length) {
    let maxDistance = 0;

    availableStops.forEach((stop) => {
      let distance = calculateDistance(stop, waypoints);
      if (distance > maxDistance) {
        maxDistance = distance;
      }
    });

    const nextIndex = maxDistance % waypoints.length;
    const nextStop = waypoints[nextIndex];

    if (!nextStop) {
      break;
    }
    sortedStops.push(...availableStops.splice(availableStops.indexOf(nextStop), 1));

    rotateWaypoints(nextIndex, waypoints);
  }

  return sortedStops;
}

export default function solve(input: string): string | number {
  const data = parse(input);
  const sortArray = createSort(data);

  data.sort((a, b) => sortArray.indexOf(a) - sortArray.indexOf(b));

  return runProgram(data);
}
