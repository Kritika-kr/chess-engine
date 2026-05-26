// src/utils/ai/minimax.ts

import { SquareData }
from "@/types/chess";

import { CastlingRights }
from "@/types/game";

import { alphaBeta }
from "./alphaBeta";

export const minimax = (
  board: SquareData[][],

  depth: number,

  maximizingPlayer: boolean,

  castlingRights: CastlingRights,

  enPassantTarget: {
    row: number;
    col: number;
  } | null
): number => {
  return alphaBeta(
    board,

    depth,

    -Infinity,

    Infinity,

    maximizingPlayer,

    castlingRights,

    enPassantTarget
  );
};