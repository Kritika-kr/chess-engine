// src/utils/ai/moveOrdering.ts

import { Position } from "@/types/chess";

export type EngineMove = {
  from: Position;
  to: Position;
  capturedPiece?: {
    type: string;
  };
  notation?: string;
};

const captureScores: Record<
  string,
  number
> = {
  pawn: 100,
  knight: 300,
  bishop: 320,
  rook: 500,
  queen: 900,
  king: 20000,
};

export const orderMoves = (
  moves: EngineMove[]
): EngineMove[] => {
  return [...moves].sort(
    (a, b) => {
      const aScore =
        a.capturedPiece
          ? captureScores[
              a.capturedPiece.type
            ]
          : 0;

      const bScore =
        b.capturedPiece
          ? captureScores[
              b.capturedPiece.type
            ]
          : 0;

      return bScore - aScore;
    }
  );
};