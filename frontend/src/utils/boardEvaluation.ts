import {
  SquareData,
  PieceColor,
} from "@/types/chess";

import { generateLegalMoves } from "./legalMoveGenerator";

/*
  =========================
  PIECE VALUES
  =========================
*/

const pieceValues: Record<
  string,
  number
> = {
  pawn: 100,

  knight: 320,

  bishop: 330,

  rook: 500,

  queen: 900,

  king: 20000,
};

/*
  =========================
  EVALUATE BOARD
  =========================
*/

export const evaluateBoard = (
  board: SquareData[][],
  perspective: PieceColor
): number => {
  let score = 0;

  /*
    =========================
    LOOP BOARD
    =========================
  */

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

      /*
        EMPTY SQUARE
      */

      if (!piece) {
        continue;
      }

      /*
        =========================
        BASE MATERIAL
        =========================
      */

      const pieceValue =
        pieceValues[piece.type];

      /*
        =========================
        MOBILITY BONUS
        =========================
      */

      const legalMoves =
        generateLegalMoves(
          board,
          {
            row,
            col,
          },
          piece.color,
          {
            whiteKingSide: false,
            whiteQueenSide: false,
            blackKingSide: false,
            blackQueenSide: false,
          },
          null
        );

      const mobilityBonus =
        legalMoves.length * 5;

      /*
        =========================
        TOTAL PIECE SCORE
        =========================
      */

      const totalValue =
        pieceValue +
        mobilityBonus;

      /*
        =========================
        PERSPECTIVE SCORING
        =========================
      */

      if (
        piece.color === perspective
      ) {
        score += totalValue;
      } else {
        score -= totalValue;
      }
    }
  }

  return score;
};