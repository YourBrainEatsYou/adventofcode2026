const EPSILON = 1e-10;

const isZero = (value: number): boolean => Math.abs(value) < EPSILON;

/**
 * Solves a system of linear equations using Gauss-Jordan elimination.
 *
 * INPUT: one row per equation. Each row lists the number in front of every
 * unknown (always in the same order), and the value after the `=` comes last.
 * An unknown that does not appear in an equation gets a 0.
 *
 *   Equations:        Matrix:
 *     a + b     = 5     [ 1,  1, 0, 5 ]
 *     a - b     = 1     [ 1, -1, 0, 1 ]
 *         b + c = 7     [ 0,  1, 1, 7 ]
 *
 *   `1` means "+1 × unknown", `-1` means "-1 × unknown", `0` means "unknown not used".
 *
 * OUTPUT: the same matrix (changed in place) rewritten so each row has a single
 * 1 among the unknowns. The last column of that row is then the unknown's value.
 *
 *     [ 1, 0, 0, 3 ]   → a = 3
 *     [ 0, 1, 0, 2 ]   → b = 2
 *     [ 0, 0, 1, 5 ]   → c = 5
 *
 * Rows that still have several non-zero numbers among the unknowns mean
 * there was not enough information to find those values.
 * Several values after the `=` are allowed (one column each); the same
 * equations are then solved for each of those columns at once.
 */
export function gaussJordanEliminate(matrix: number[][]): number[][] {
  const rowCount = matrix.length;
  const columnCount = matrix[0]?.length ?? 0;

  function getRow(rowIndex: number): number[] {
    const row = matrix[rowIndex];
    if (row === undefined) {
      throw new Error(`row ${rowIndex} is out of bounds`);
    }
    return row;
  }

  function getCell(rowIndex: number, columnIndex: number): number {
    const value = getRow(rowIndex)[columnIndex];
    if (value === undefined) {
      throw new Error(`cell (${rowIndex}, ${columnIndex}) is out of bounds`);
    }
    return value;
  }

  function swapRows(firstRowIndex: number, secondRowIndex: number): void {
    const firstRow = getRow(firstRowIndex);
    matrix[firstRowIndex] = getRow(secondRowIndex);
    matrix[secondRowIndex] = firstRow;
  }

  /** targetRow -= sourceRow * factor */
  function subtractScaledRow(targetRowIndex: number, sourceRowIndex: number, factor: number): void {
    const targetRow = getRow(targetRowIndex);
    const sourceRow = getRow(sourceRowIndex);
    for (let columnIndex = 0; columnIndex < targetRow.length; columnIndex++) {
      const result = targetRow[columnIndex]! - sourceRow[columnIndex]! * factor;
      targetRow[columnIndex] = isZero(result) ? 0 : result;
    }
  }

  /** row /= divisor */
  function divideRow(rowIndex: number, divisor: number): void {
    const row = getRow(rowIndex);
    for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
      const result = row[columnIndex]! / divisor;
      row[columnIndex] = isZero(result) ? 0 : result;
    }
  }

  function findFirstNonZeroColumn(rowIndex: number): number {
    return getRow(rowIndex).findIndex((value) => !isZero(value));
  }

  // Forward elimination (row echelon form) with partial pivoting.
  let pivotRowIndex = 0;
  let pivotColumnIndex = 0;
  while (pivotRowIndex < rowCount && pivotColumnIndex < columnCount) {
    let largestRowIndex = pivotRowIndex;
    let largestValue = getCell(pivotRowIndex, pivotColumnIndex);
    for (let rowIndex = pivotRowIndex; rowIndex < rowCount; rowIndex++) {
      const value = getCell(rowIndex, pivotColumnIndex);
      if (Math.abs(value) > Math.abs(largestValue)) {
        largestValue = value;
        largestRowIndex = rowIndex;
      }
    }

    if (isZero(largestValue)) {
      // No pivot in this column, move on to the next one.
      pivotColumnIndex += 1;
      continue;
    }

    swapRows(pivotRowIndex, largestRowIndex);

    const pivotValue = getCell(pivotRowIndex, pivotColumnIndex);

    for (let rowIndex = pivotRowIndex + 1; rowIndex < rowCount; rowIndex++) {
      const factor = getCell(rowIndex, pivotColumnIndex) / pivotValue;
      subtractScaledRow(rowIndex, pivotRowIndex, factor);
    }

    pivotRowIndex += 1;
    pivotColumnIndex += 1;
  }

  // Back substitution: normalize each pivot to 1 and clear the column above it.
  for (let rowIndex = rowCount - 1; rowIndex >= 0; rowIndex--) {
    const leadingColumnIndex = findFirstNonZeroColumn(rowIndex);
    if (leadingColumnIndex === -1) {
      continue;
    }

    const leadingValue = getCell(rowIndex, leadingColumnIndex);
    if (!isZero(leadingValue - 1)) {
      divideRow(rowIndex, leadingValue);
    }

    for (let upperRowIndex = rowIndex - 1; upperRowIndex >= 0; upperRowIndex--) {
      const valueAbovePivot = getCell(upperRowIndex, leadingColumnIndex);
      if (!isZero(valueAbovePivot)) {
        subtractScaledRow(upperRowIndex, rowIndex, valueAbovePivot);
      }
    }
  }

  return matrix;
}

/** A row is solved when it contains only zeros and ones. */
export function isRowSolved(row: number[]): boolean {
  return row.every((value) => isZero(value) || isZero(value - 1));
}
