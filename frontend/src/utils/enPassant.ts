import {
  SquareData,
  Position,
  ChessPiece,
} from "@/types/chess";

/*
  =========================
  GET EN PASSANT TARGET
  =========================
*/

export const getEnPassantTarget = (
  piece: ChessPiece,
  from: Position,
  to: Position
): Position | null => {
  /*
    ONLY PAWNS
  */

  if (piece.type !== "pawn") {
    return null;
  }

  /*
    TWO-SQUARE MOVE
  */

  const movedTwoSquares =
    Math.abs(to.row - from.row) ===
    2;

  if (!movedTwoSquares) {
    return null;
  }

  /*
    TARGET SQUARE
  */

  return {
    row: (from.row + to.row) / 2,
    col: from.col,
  };
};

/*
  =========================
  PERFORM EN PASSANT
  =========================
*/

export const performEnPassant = (
  board: SquareData[][],
  from: Position,
  to: Position,
  piece: ChessPiece,
  enPassantTarget: Position | null
): {
  wasEnPassant: boolean;
} => {
  /*
    ONLY PAWNS
  */

  if (piece.type !== "pawn") {
    return {
      wasEnPassant: false,
    };
  }

  /*
    TARGET REQUIRED
  */

  if (!enPassantTarget) {
    return {
      wasEnPassant: false,
    };
  }

  /*
    MATCH TARGET
  */

  const matchesTarget =
    to.row ===
      enPassantTarget.row &&
    to.col ===
      enPassantTarget.col;

  if (!matchesTarget) {
    return {
      wasEnPassant: false,
    };
  }

  /*
    REMOVE CAPTURED PAWN
  */

  const capturedPawnRow =
    piece.color === "white"
      ? to.row + 1
      : to.row - 1;

  board[capturedPawnRow][
    to.col
  ].piece = null;

  return {
    wasEnPassant: true,
  };
};