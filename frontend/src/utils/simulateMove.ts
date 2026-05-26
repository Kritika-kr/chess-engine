// src/utils/simulateMove.ts

import {
  SquareData,
  Position,
} from "@/types/chess";

import { cloneBoard } from "./chessHelpers";

export const simulateMove = (
  board: SquareData[][],
  move: {
    from: Position;
    to: Position;
  }
): SquareData[][] => {
  const newBoard =
    cloneBoard(board);

  const piece =
    newBoard[move.from.row][
      move.from.col
    ].piece;

  if (!piece) {
    return newBoard;
  }

  newBoard[move.to.row][
    move.to.col
  ].piece = piece;

  newBoard[move.from.row][
    move.from.col
  ].piece = null;

  return newBoard;
};