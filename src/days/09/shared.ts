import { grid } from '#utils';

type ConnectionString = '.' | '#' | 'F' | '7' | 'L' | 'J' | '|' | '-';

class Position {
  public readonly x: number;
  public readonly y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

class Connection {
  public north: boolean | null = null;
  public east: boolean | null = null;
  public south: boolean | null = null;
  public west: boolean | null = null;

  get toChar() {
    if (this.east && this.south) {
      return 'F';
    }

    if (this.south && this.west) {
      return '7';
    }

    if (this.north && this.east) {
      return 'L';
    }

    if (this.north && this.west) {
      return 'J';
    }

    if (this.north && this.south) {
      return '|';
    }

    if (this.east && this.west) {
      return '-';
    }

    if (
      this.north === false &&
      this.east === false &&
      this.south === false &&
      this.west === false
    ) {
      return '#';
    }

    return '.';
  }
}

export const printMap = new Map<ConnectionString, number>([
  ['.', 0],
  ['#', 0],
  ['|', 2],
  ['-', 3],
  ['F', 5],
  ['7', 7],
  ['L', 11],
  ['J', 13],
]);

export class Node {
  public readonly position: Position;
  public readonly connections: Connection;

  constructor(position: Position, connection: Connection) {
    this.position = position;
    this.connections = connection;
  }

  get solvedFalseConnections() {
    let solved = 0;

    solved += this.connections.north === false ? 1 : 0;
    solved += this.connections.east === false ? 1 : 0;
    solved += this.connections.south === false ? 1 : 0;
    solved += this.connections.west === false ? 1 : 0;

    return solved;
  }

  get solvedTrueConnections() {
    let solved = 0;

    solved += this.connections.north === true ? 1 : 0;
    solved += this.connections.east === true ? 1 : 0;
    solved += this.connections.south === true ? 1 : 0;
    solved += this.connections.west === true ? 1 : 0;

    return solved;
  }

  get hasUnsolvedConnections() {
    let solved = 0;

    solved += this.connections.north !== null ? 1 : 0;
    solved += this.connections.east !== null ? 1 : 0;
    solved += this.connections.south !== null ? 1 : 0;
    solved += this.connections.west !== null ? 1 : 0;

    return solved !== 4;
  }

  get printTime() {
    if (!printMap.get(this.connections.toChar)) {
      return 0;
    }

    return (
      (printMap.get(this.connections.toChar) || 0) * (1 + this.position.y + this.position.x * 1000)
    );
  }
}

function parseConnection(connString: ConnectionString): Connection {
  const conn = new Connection();

  switch (connString) {
    case 'F':
      conn.north = false;
      conn.east = true;
      conn.south = true;
      conn.west = false;
      break;

    case '7':
      conn.north = false;
      conn.east = false;
      conn.south = true;
      conn.west = true;
      break;
    case 'L':
      conn.north = true;
      conn.east = true;
      conn.south = false;
      conn.west = false;
      break;
    case 'J':
      conn.north = true;
      conn.east = false;
      conn.south = false;
      conn.west = true;
      break;

    case '|':
      conn.north = true;
      conn.east = false;
      conn.south = true;
      conn.west = false;
      break;

    case '-':
      conn.north = false;
      conn.east = true;
      conn.south = false;
      conn.west = true;
      break;
    case '#':
      conn.north = false;
      conn.east = false;
      conn.south = false;
      conn.west = false;
      break;
  }

  return conn;
}

/** Input preparation shared by both Puzzles. */
export function parse(input: string): Node[][] {
  return grid(input).map((line, y) =>
    line.map((cell, x) => {
      const position = new Position(x, y);
      const connection = parseConnection(cell as ConnectionString);
      return new Node(position, connection);
    }),
  );
}
