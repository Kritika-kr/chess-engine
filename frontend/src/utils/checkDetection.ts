import {
  SquareData,
  Position,
  PieceColor,
} from "@/types/chess";

import { isSquareUnderAttack } from "./attackMap";

/*
  =========================
  FIND KING POSITION
  =========================
*/

export const findKingPosition = (
  board: SquareData[][],
  color: PieceColor
): Position | null => {
  for (
    let row = 0;
    row < 8;
    row++
  ) {
    for (
      let col = 0;
      col < 8;
      col++
    ) {
      const piece =
        board[row][col].piece;

      if (!piece) {
        continue;
      }

      /*
        =========================
        FIND KING
        =========================
      */

      if (
        piece.type === "king" &&
        piece.color === color
      ) {
        return {
          row,
          col,
        };
      }
    }
  }

  return null;
};

/*
  =========================
  CHECK DETECTION
  =========================
*/

export const isKingInCheck = (
  board: SquareData[][],
  color: PieceColor
): boolean => {
  /*
    =========================
    FIND KING
    =========================
  */

  const kingPosition =
    findKingPosition(
      board,
      color
    );

  if (!kingPosition) {
    return false;
  }

  /*
    =========================
    ATTACK VALIDATION
    =========================
  */

  return isSquareUnderAttack(
    board,
    kingPosition,
    color
  );
};