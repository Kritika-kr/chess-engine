import {
  SquareData,
  PieceColor,
  Position,
} from "@/types/chess";

import { CastlingRights } from "@/types/game";

import { isKingInCheck } from "./checkDetection";

import { generateLegalMoves } from "./legalMoveGenerator";

/*
  =========================
  CHECK LEGAL MOVES
  =========================
*/

export const hasLegalMoves = (
  board: SquareData[][],
  currentTurn: PieceColor,
  castlingRights: CastlingRights,
  enPassantTarget: Position | null
): boolean => {
  /*
    =========================
    LOOP THROUGH BOARD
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
      const square =
        board[row][col];

      /*
        =========================
        NO PIECE
        =========================
      */

      if (!square.piece) {
        continue;
      }

      /*
        =========================
        WRONG COLOR
        =========================
      */

      if (
        square.piece.color !==
        currentTurn
      ) {
        continue;
      }

      /*
        =========================
        GENERATE LEGAL MOVES
        =========================
      */

      const legalMoves =
        generateLegalMoves(
          board,
          { row, col },
          currentTurn,
          castlingRights,
          enPassantTarget
        );

      /*
        =========================
        MOVE EXISTS
        =========================
      */

      if (legalMoves.length > 0) {
        return true;
      }
    }
  }

  return false;
};

/*
  =========================
  EVALUATE GAME STATUS
  =========================
*/

export const evaluateGameStatus = (
  board: SquareData[][],
  currentTurn: PieceColor,
  castlingRights: CastlingRights,
  enPassantTarget: Position | null
):
  | "ongoing"
  | "check"
  | "checkmate"
  | "stalemate" => {
  /*
    =========================
    CHECK STATUS
    =========================
  */

  const kingInCheck =
    isKingInCheck(
      board,
      currentTurn
    );

  /*
    =========================
    LEGAL MOVES
    =========================
  */

  const legalMovesExist =
    hasLegalMoves(
      board,
      currentTurn,
      castlingRights,
      enPassantTarget
    );

  /*
    =========================
    CHECKMATE
    =========================
  */

  if (
    kingInCheck &&
    !legalMovesExist
  ) {
    return "checkmate";
  }

  /*
    =========================
    STALEMATE
    =========================
  */

  if (
    !kingInCheck &&
    !legalMovesExist
  ) {
    return "stalemate";
  }

  /*
    =========================
    CHECK
    =========================
  */

  if (kingInCheck) {
    return "check";
  }

  /*
    =========================
    NORMAL GAME
    =========================
  */

  return "ongoing";
};