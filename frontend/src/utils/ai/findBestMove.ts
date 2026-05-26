// src/utils/ai/findBestMove.ts

import { SquareData }
from "@/types/chess";

import { CastlingRights }
from "@/types/game";

import { generateAllMoves }
from "../generateAllMoves";

import { simulateMove }
from "../simulateMove";

import { minimax }
from "./minimax";

import { orderMoves }
from "./moveOrdering";

export const findBestMove = (
  board: SquareData[][],

  aiColor: "white" | "black",

  depth: number,

  castlingRights: CastlingRights,

  enPassantTarget: {
    row: number;
    col: number;
  } | null
) => {
  let bestMove = null;

  let bestScore =
    aiColor === "black"
      ? -Infinity
      : Infinity;

  /*
    GENERATE MOVES
  */

  const moves = orderMoves(
    generateAllMoves(
      board,

      aiColor,

      castlingRights,

      enPassantTarget
    )
  );

  /*
    SEARCH
  */

  for (const move of moves) {
    const simulatedBoard =
      simulateMove(
        board,
        move
      );

    const score = minimax(
      simulatedBoard,

      depth - 1,

      aiColor !== "black",

      castlingRights,

      enPassantTarget
    );

    /*
      MAXIMIZING
    */

    if (aiColor === "black") {
      if (score > bestScore) {
        bestScore = score;

        bestMove = move;
      }
    }

    /*
      MINIMIZING
    */

    else {
      if (score < bestScore) {
        bestScore = score;

        bestMove = move;
      }
    }
  }

  return {
    move: bestMove,

    score: bestScore,
  };
};