// src/utils/ai/engineEvaluation.ts

import { SquareData } from "@/types/chess";

const pieceValues: Record<string, number> = {
  pawn: 100,
  knight: 320,
  bishop: 330,
  rook: 500,
  queen: 900,
  king: 20000,
};

const centerSquares = [
  "d4",
  "d5",
  "e4",
  "e5",
];

export const evaluateBoard = (
  board: SquareData[][]
): number => {
  let score = 0;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col].piece;

      if (!piece) continue;

      const pieceValue =
        pieceValues[piece.type];

if (piece.color === "black") {
  score += pieceValue;
} else {
  score -= pieceValue;
}

      // CENTER CONTROL
      const square =
        String.fromCharCode(97 + col) +
        (8 - row);

      if (centerSquares.includes(square)) {
        if (piece.color === "black") {
          score += 20;
        } else {
          score -= 20;
        }
      }

      // PIECE ACTIVITY
      if (
        piece.type === "knight" ||
        piece.type === "bishop"
      ) {
        if (
          row > 1 &&
          row < 6 &&
          col > 1 &&
          col < 6
        ) {
          if (piece.color === "black") {
            score += 15;
          } else {
            score -= 15;
          }
        }
      }
    }
  }

  return score;
};