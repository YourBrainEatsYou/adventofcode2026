import { lines } from '#utils';

import { gaussJordanEliminate, isRowSolved } from './utils/gauss-jordan-eliminate.ts';

type NumberTuple = [number, number];

export type Instruction =
  | {
      type: 'AT';
      label: string;
      location: NumberTuple;
    }
  | {
      type: 'FROM';
      label: string;
      otherLabel: string;
      delta: NumberTuple;
    }
  | {
      type: 'BETWEEN';
      label: string;
      location1: string;
      location2: string;
    };

function tokenToPoint(token: string): NumberTuple {
  const points = token.split(',').map((num) => parseInt(num));
  if (points.length !== 2) {
    throw new Error(`${token}: could not be convertet to point`);
  }

  return [points[0]!, points[1]!];
}

function parseLine(line: string): Instruction {
  const tokens = line.split(' ');
  const label = tokens[0]!;

  if (tokens[2] === 'at') {
    return {
      type: 'AT',
      label,
      location: tokenToPoint(tokens[3]!),
    };
  }

  if (tokens[3] === 'from') {
    return {
      type: 'FROM',
      label,
      otherLabel: tokens[4]!,
      delta: tokenToPoint(tokens[2]!),
    };
  }

  if (tokens[2] === 'between') {
    return {
      type: 'BETWEEN',
      label,
      location1: tokens[3]!,
      location2: tokens[5]!,
    };
  }

  throw new Error(`${line} Invalid Instruction`);
}

export function getSymbols(instructions: Instruction[]): Set<string> {
  // const map = new Map<string, NumberTuple>();
  const symbols = new Set<string>();

  for (let instruction of instructions) {
    const key = instruction.label;
    symbols.add(key);

    switch (instruction.type) {
      case 'AT':
        //map.set(key, instruction.location);
        break;
      case 'FROM':
        symbols.add(instruction.otherLabel);
        break;
      case 'BETWEEN':
        symbols.add(instruction.location1);
        symbols.add(instruction.location2);
        break;
    }
  }

  return symbols;
}

function parse(input: string): Instruction[] {
  return lines(input).map((line) => parseLine(line));
}

function convertToMatrixLine(
  instruction: Instruction,
  symbolToIndexMap: Map<string, number>,
): number[] {
  const buf = Array(symbolToIndexMap.size).fill(0);
  let x = 0;
  let y = 0;

  // the key SHOULD exist in the map
  let index = symbolToIndexMap.get(instruction.label) as number;

  switch (instruction.type) {
    case 'AT':
      {
        buf[index] = 1;
        [x, y] = instruction.location;
      }
      break;
    case 'FROM':
      {
        let from = symbolToIndexMap.get(instruction.otherLabel) as number;
        buf[index] = 1;
        buf[from] = -1;
        [x, y] = instruction.delta;
      }
      break;
    case 'BETWEEN':
      {
        let loc1 = symbolToIndexMap.get(instruction.location1) as number;
        let loc2 = symbolToIndexMap.get(instruction.location2) as number;

        buf[index] = 2;
        buf[loc1] = -1;
        buf[loc2] = -1;
      }
      break;
  }

  // the right-hand side of the equation goes last
  buf.push(x, y);

  return buf;
}

export function solveFor(label: string, input: string): NumberTuple {
  const instructions = parse(input);
  const symbolList = getSymbols(instructions);
  let symbols = [...symbolList.keys()].toSorted();

  const symbolToIndexMap = new Map<string, number>();
  symbols.forEach((symbol, index) => {
    symbolToIndexMap.set(symbol, index);
  });

  const matrix = instructions.map((instruction) =>
    convertToMatrixLine(instruction, symbolToIndexMap),
  );

  gaussJordanEliminate(matrix);

  const targetIndex = symbolToIndexMap.get(label);
  if (targetIndex === undefined) {
    throw new Error('this symbol does not exist');
  }

  let targetRow: number[] | undefined = undefined;

  // get the row which holds the solved value
  for (let row of matrix) {
    if (row[targetIndex] === 1) {
      targetRow = row;
      break;
    }
  }

  if (targetRow === undefined) {
    throw new Error('row is not found');
  }

  // get result (last two positions, y comes first)
  const yCoord = targetRow.pop();
  const xCoord = targetRow.pop();

  if (!isRowSolved(targetRow)) {
    throw new Error('row is not solved');
  }

  return [Math.round(xCoord!), Math.round(yCoord!)];
}
