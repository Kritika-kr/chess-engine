import { Position, SquareData, ChessPiece } from "@/types/chess";
import { addMoveIfValid } from "./chessHelpers";

export const generateKnightMoves = (
  board: SquareData[][],
  row: number,
  col: number,
  piece: ChessPiece
): Position[] => {
  const moves: Position[] = [];

  const knightOffsets = [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ];

  knightOffsets.forEach(([rowOffset, colOffset]) => {
    const newRow = row + rowOffset;
    const newCol = col + colOffset;

    addMoveIfValid(
      moves,
      board,
      newRow,
      newCol,
      piece.color
    );
  });

  return moves;
};