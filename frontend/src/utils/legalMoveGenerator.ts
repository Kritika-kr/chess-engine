import {
  SquareData,
  Position,
  PieceColor,
} from "@/types/chess";

import { CastlingRights } from "@/types/game";

import { generateMoves } from "./moveGenerator";

import { simulateMove } from "./simulateMove";

import { isKingInCheck } from "./checkDetection";

export const generateLegalMoves = (
  board: SquareData[][],
  position: Position,
  currentTurn: PieceColor,
  castlingRights: CastlingRights,
  enPassantTarget: Position | null
): Position[] => {
  const square =
    board[position.row][position.col];

  /*
    =========================
    NO PIECE
    =========================
  */

  if (!square.piece) {
    return [];
  }

  /*
    =========================
    WRONG TURN
    =========================
  */

  if (
    square.piece.color !== currentTurn
  ) {
    return [];
  }

  /*
    =========================
    GENERATE RAW MOVES
    =========================
  */

  const rawMoves =
    generateMoves(
      board,
      position.row,
      position.col,
      square.piece,
      castlingRights,
      enPassantTarget
    );

  /*
    =========================
    FILTER LEGAL MOVES
    =========================
  */

  const legalMoves =
    rawMoves.filter((move) => {
      const simulatedBoard =
  simulateMove(
    board,
    {
      from: position,
      to: move,
    },
    enPassantTarget
  );

      const kingInCheck =
        isKingInCheck(
          simulatedBoard,
          currentTurn
        );

      return !kingInCheck;
    });

  return legalMoves;
};
