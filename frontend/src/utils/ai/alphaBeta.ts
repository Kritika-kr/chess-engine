// src/utils/ai/alphaBeta.ts

import { SquareData }
from "@/types/chess";

import { CastlingRights }
from "@/types/game";

import { evaluateBoard }
from "./engineEvaluation";

import { generateAllMoves }
from "../generateAllMoves";

import { simulateMove }
from "../simulateMove";

import { orderMoves }
from "./moveOrdering";

export const alphaBeta = (
  board: SquareData[][],

  depth: number,

  alpha: number,

  beta: number,

  maximizingPlayer: boolean,

  castlingRights: CastlingRights,

  enPassantTarget: {
    row: number;
    col: number;
  } | null
): number => {
  /*
    LEAF NODE
  */

  if (depth === 0) {
    return evaluateBoard(board);
  }

  /*
    SIDE TO MOVE
  */

  const currentColor =
    maximizingPlayer
      ? "black"
      : "white";

  /*
    GENERATE MOVES
  */

  const moves = orderMoves(
    generateAllMoves(
      board,

      currentColor,

      castlingRights,

      enPassantTarget
    )
  );

  /*
    MAXIMIZING
  */

  if (maximizingPlayer) {
    let maxEval = -Infinity;

    for (const move of moves) {
      const simulatedBoard =
        simulateMove(
          board,
          move
        );

      const evaluation =
        alphaBeta(
          simulatedBoard,

          depth - 1,

          alpha,

          beta,

          false,

          castlingRights,

          enPassantTarget
        );

      maxEval = Math.max(
        maxEval,
        evaluation
      );

      alpha = Math.max(
        alpha,
        evaluation
      );

      /*
        PRUNING
      */

      if (beta <= alpha) {
        break;
      }
    }

    return maxEval;
  }

  /*
    MINIMIZING
  */

  else {
    let minEval = Infinity;

    for (const move of moves) {
      const simulatedBoard =
        simulateMove(
          board,
          move
        );

      const evaluation =
        alphaBeta(
          simulatedBoard,

          depth - 1,

          alpha,

          beta,

          true,

          castlingRights,

          enPassantTarget
        );

      minEval = Math.min(
        minEval,
        evaluation
      );

      beta = Math.min(
        beta,
        evaluation
      );

      /*
        PRUNING
      */

      if (beta <= alpha) {
        break;
      }
    }

    return minEval;
  }
};