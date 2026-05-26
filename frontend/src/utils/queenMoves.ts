import { Position, SquareData, ChessPiece } from "@/types/chess";

import { generateRookMoves } from "./rookMoves";
import { generateBishopMoves } from "./bishopMoves";

export const generateQueenMoves = (
  board: SquareData[][],
  row: number,
  col: number,
  piece: ChessPiece
): Position[] => {
  return [
    ...generateRookMoves(board, row, col, piece),
    ...generateBishopMoves(board, row, col, piece),
  ];
};