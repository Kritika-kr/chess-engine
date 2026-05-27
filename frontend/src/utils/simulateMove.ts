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
  },
  enPassantTarget: Position | null = null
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

  const isCastleMove =
    piece.type === "king" &&
    Math.abs(
      move.to.col - move.from.col
    ) === 2;

  newBoard[move.to.row][
    move.to.col
  ].piece = piece;

  newBoard[move.from.row][
    move.from.col
  ].piece = null;

  if (isCastleMove) {
    const isKingSide =
      move.to.col === 6;
    const rookFromCol =
      isKingSide ? 7 : 0;
    const rookToCol =
      isKingSide ? 5 : 3;

    newBoard[move.from.row][
      rookToCol
    ].piece =
      newBoard[move.from.row][
        rookFromCol
      ].piece;

    newBoard[move.from.row][
      rookFromCol
    ].piece = null;
  }

  const isEnPassant =
    piece.type === "pawn" &&
    enPassantTarget &&
    move.to.row ===
      enPassantTarget.row &&
    move.to.col ===
      enPassantTarget.col &&
    board[move.to.row][move.to.col]
      .piece === null &&
    move.from.col !== move.to.col;

  if (isEnPassant) {
    const capturedPawnRow =
      piece.color === "white"
        ? move.to.row + 1
        : move.to.row - 1;

    newBoard[capturedPawnRow][
      move.to.col
    ].piece = null;
  }

  return newBoard;
};
