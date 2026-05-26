// src/utils/generateAllMoves.ts

import {
  SquareData,
  PieceColor,
  Position,
} from "@/types/chess";

import { CastlingRights }
from "@/types/game";

import { generateLegalMoves }
from "./legalMoveGenerator";

import { EngineMove }
from "./ai/moveOrdering";

export const generateAllMoves = (
  board: SquareData[][],

  color: PieceColor,

  castlingRights: CastlingRights,

  enPassantTarget: Position | null
): EngineMove[] => {
  const allMoves: EngineMove[] =
    [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece =
        board[row][col].piece;

      if (!piece) continue;

      if (piece.color !== color)
        continue;

      const legalMoves =
        generateLegalMoves(
          board,

          { row, col },

          color,

          castlingRights,

          enPassantTarget
        );

      for (const move of legalMoves) {
        const capturedPiece =
          board[move.row][move.col]
            .piece;

        allMoves.push({
          from: {
            row,
            col,
          },

          to: move,

          capturedPiece:
            capturedPiece || undefined,
        });
      }
    }
  }

  return allMoves;
};