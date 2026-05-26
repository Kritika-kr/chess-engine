import {
  Position,
  SquareData,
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
    =========================
    ONLY PAWNS
    =========================
  */

  if (piece.type !== "pawn") {
    return null;
  }

  /*
    =========================
    DOUBLE MOVE CHECK
    =========================
  */

  const movedTwoSquares =
    Math.abs(to.row - from.row) === 2;

  if (!movedTwoSquares) {
    return null;
  }

  /*
    =========================
    TARGET SQUARE
    =========================
  */

  return {
    row: (from.row + to.row) / 2,
    col: from.col,
  };
};

/*
  =========================
  VALIDATE EN PASSANT
  =========================
*/

export const canEnPassant = (
  piece: ChessPiece,
  to: Position,
  enPassantTarget: Position | null
): boolean => {
  /*
    =========================
    ONLY PAWNS
    =========================
  */

  if (piece.type !== "pawn") {
    return false;
  }

  /*
    =========================
    TARGET EXISTS
    =========================
  */

  if (!enPassantTarget) {
    return false;
  }

  /*
    =========================
    TARGET MATCH
    =========================
  */

  return (
    to.row === enPassantTarget.row &&
    to.col === enPassantTarget.col
  );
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
  movingPiece: ChessPiece,
  enPassantTarget: Position | null
): {
  wasEnPassant: boolean;
} => {
  /*
    =========================
    VALIDATE EN PASSANT
    =========================
  */

  const isEnPassant =
    canEnPassant(
      movingPiece,
      to,
      enPassantTarget
    );

  if (!isEnPassant) {
    return {
      wasEnPassant: false,
    };
  }

  /*
    =========================
    MOVE PAWN
    =========================
  */

  board[to.row][to.col].piece =
    movingPiece;

  board[from.row][from.col].piece =
    null;

  /*
    =========================
    REMOVE CAPTURED PAWN
    =========================
  */

  const captureRow =
    movingPiece.color === "white"
      ? to.row + 1
      : to.row - 1;

  board[captureRow][to.col].piece =
    null;

  return {
    wasEnPassant: true,
  };
};