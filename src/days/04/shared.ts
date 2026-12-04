import { grid } from '#utils';

export const CHARS = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
export const WILDCARD = '?' as const;

export type Char = (typeof CHARS)[number] | typeof WILDCARD;

/** Input preparation shared by both Puzzles. */
export function parse(input: string): Char[][] {
  return grid(input) as Char[][];
}

function isWildcard(value: unknown) {
  return value === WILDCARD;
}

function createPattern(barcode: Char[], length: number) {
  return barcode.slice(0, length);
}

function isEveryCharAtGivenDistanceTheSame(barcode: Char[], startIndex: number, interval: number) {
  const charSet = new Set();

  for (let checkIndex = startIndex; checkIndex < barcode.length; checkIndex += interval) {
    const charToCheckInBarcode = barcode[checkIndex];

    if (!isWildcard(charToCheckInBarcode)) {
      charSet.add(String(charToCheckInBarcode));
    }

    if (charSet.size > 1) {
      return false;
    }
  }

  return true;
}

function tryPattern(barcode: Char[], pattern: Char[]) {
  return barcode.every((charToCheck, barcodeIndex) => {
    const patternChar = pattern.at(barcodeIndex % pattern.length);

    if (isWildcard(charToCheck)) {
      return true;
    }

    if (isWildcard(patternChar)) {
      return isEveryCharAtGivenDistanceTheSame(barcode, barcodeIndex, pattern.length);
    }

    return charToCheck === patternChar;
  });
}

export function minInstructionsNeeded(barcode: Char[]) {
  let instructionLength = 1;

  while (instructionLength < barcode.length) {
    const pattern = createPattern(barcode, instructionLength);

    if (tryPattern(barcode, pattern)) {
      break;
    }

    instructionLength++;
  }

  return instructionLength;
}
