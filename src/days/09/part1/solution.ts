import { parse, type Node } from '../shared.ts';

function finalizeSolvableNodes(node: Node) {
  // countSolvedDirection
  if (node.solvedFalseConnections >= 2) {
    node.connections.north ??= true;
    node.connections.east ??= true;
    node.connections.south ??= true;
    node.connections.west ??= true;
  }

  if (node.solvedTrueConnections >= 2) {
    node.connections.north ??= false;
    node.connections.east ??= false;
    node.connections.south ??= false;
    node.connections.west ??= false;
  }
}

function checkNeighbour(currentNode: Node, neighbour: Node) {
  if (currentNode.position.x > neighbour.position.x) {
    // neighbour is to the left
    if (neighbour.connections.east !== null) {
      currentNode.connections.west = neighbour.connections.east;
    }

    return;
  }

  if (currentNode.position.x < neighbour.position.x) {
    // neighbour is to the right
    if (neighbour.connections.west !== null) {
      currentNode.connections.east = neighbour.connections.west;
    }

    return;
  }

  if (currentNode.position.y > neighbour.position.y) {
    // neighbour is to the top
    if (neighbour.connections.south !== null) {
      currentNode.connections.north = neighbour.connections.south;
    }
    return;
  }

  if (currentNode.position.y < neighbour.position.y) {
    // neighbour is to the bottom
    if (neighbour.connections.north !== null) {
      currentNode.connections.south = neighbour.connections.north;
    }

    return;
  }
}

function printMap(data: Node[][]) {
  let result = '';
  for (const row of data) {
    for (const node of row) {
      result += node.connections.toChar;
    }
    result += '\n';
  }

  return result;

  //console.log(result);
}

export default function solve(input: string): string | number {
  const data = parse(input);

  let previous = '';

  function setCornerConnections(node: Node) {
    // isFirstRow
    if (node.position.y == 0) {
      node.connections.north = false;
    }
    if (node.position.y == data.length - 1) {
      node.connections.south = false;
    }

    if (node.position.x == 0) {
      node.connections.west = false;
    }

    if (node.position.x == (data[0]?.length ?? 0) - 1) {
      node.connections.east = false;
    }
  }

  while (previous !== JSON.stringify(data)) {
    previous = JSON.stringify(data);

    for (const row of data) {
      for (const node of row) {
        if (!node.hasUnsolvedConnections) {
          continue;
        }
        setCornerConnections(node);
        finalizeSolvableNodes(node);

        for (let y = -1; y <= 1; y++) {
          if (y === 0) {
            continue;
          }
          const neighbour = data[node.position.y + y]?.[node.position.x];

          if (neighbour) {
            checkNeighbour(node, neighbour);
          }
        }

        for (let x = -1; x <= 1; x++) {
          if (x === 0) {
            continue;
          }
          const neighbour = data[node.position.y]?.[node.position.x + x];

          if (neighbour) {
            checkNeighbour(node, neighbour);
          }
        }
      }
    }
  }

  printMap(data);

  return data.flat().reduce((acc, node) => (acc += node.printTime), 0);
}
