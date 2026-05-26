import { Position, SquareData, ChessPiece } from "@/types/chess";
import { addMoveIfValid } from "./chessHelpers";

export const generateBishopMoves = (
  board: SquareData[][],
  row: number,
  col: number,
  piece: ChessPiece
): Position[] => {
  const moves: Position[] = [];

  const directions = [
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];

  directions.forEach(([rowDir, colDir]) => {
    let currentRow = row + rowDir;
    let currentCol = col + colDir;

    while (true) {
      const canContinue = addMoveIfValid(
        moves,
        board,
        currentRow,
        currentCol,
        piece.color
      );

      if (!canContinue) break;

      currentRow += rowDir;
      currentCol += colDir;
    }
  });

  return moves;
};