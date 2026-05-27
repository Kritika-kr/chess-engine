// src/utils/ai/findBestMove.ts

import { SquareData } from "@/types/chess";

import { CastlingRights } from "@/types/game";

import { generateAllMoves } from "../generateAllMoves";

import { simulateMove } from "../simulateMove";

import { minimax } from "./minimax";

import {
  orderMoves,
  EngineMove,
} from "./moveOrdering";

type FindBestMoveResult = {
  move: EngineMove | null;

  evaluation: number;

  depth: number;

  nodes: number;
};

export const findBestMove = (
  board: SquareData[][],

  aiColor: "white" | "black",

  depth: number,

  castlingRights: CastlingRights,

  enPassantTarget: {
    row: number;
    col: number;
  } | null
): FindBestMoveResult => {

  /*
    BEST MOVE
  */

  let bestMove:
    EngineMove | null = null;

  /*
    SCORE TRACKING
  */

  let bestScore =
    aiColor === "black"
      ? -Infinity
      : Infinity;

  /*
    NODE COUNT
  */

  let nodes = 0;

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
    NO MOVES
  */

  if (moves.length === 0) {
    return {
      move: null,

      evaluation: 0,

      depth,

      nodes,
    };
  }

  /*
    SEARCH MOVES
  */

  for (const move of moves) {

    /*
      SIMULATE POSITION
    */

    const simulatedBoard =
  simulateMove(board, move);
    nodes++;

    /*
      SEARCH POSITION

      black = maximizing
      white = minimizing

      after AI moves:
      next side searches
    */

    const score = minimax(
  simulatedBoard,

  depth - 1,

  aiColor === "white",

  castlingRights,

  enPassantTarget
);

    /*
      BLACK = MAXIMIZING
    */

    if (aiColor === "black") {

      if (score > bestScore) {

        bestScore = score;

        bestMove = move;
      }
    }

    /*
      WHITE = MINIMIZING
    */

    else {

      if (score < bestScore) {

        bestScore = score;

        bestMove = move;
      }
    }
  }

  /*
    RESULT
  */

  return {
    move: bestMove,

    evaluation: bestScore,

    depth,

    nodes,
  };
};