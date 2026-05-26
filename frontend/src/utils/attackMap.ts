import {
  SquareData,
  Position,
  PieceColor,
} from "@/types/chess";

import { CastlingRights } from "@/types/game";

import { generateMoves } from "./moveGenerator";

/*
  =========================
  GENERATE ATTACK MAP
  =========================
*/

export const generateAttackMap = (
  board: SquareData[][],
  attackingColor: PieceColor,
  castlingRights?: CastlingRights,
  enPassantTarget?: Position | null
): Position[] => {
  const attackedSquares: Position[] =
    [];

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
        EMPTY SQUARE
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
        attackingColor
      ) {
        continue;
      }

      /*
        =========================
        GENERATE ATTACKS
        =========================
      */

      const moves =
        generateMoves(
          board,
          row,
          col,
          square.piece,
          castlingRights || {
            whiteKingSide: false,
            whiteQueenSide: false,
            blackKingSide: false,
            blackQueenSide: false,
          },
          enPassantTarget || null
        );

      attackedSquares.push(...moves);
    }
  }

  return attackedSquares;
};

/*
  =========================
  IS SQUARE UNDER ATTACK
  =========================
*/

export const isSquareUnderAttack = (
  board: SquareData[][],
  targetSquare: Position,
  defendingColor: PieceColor
): boolean => {
  /*
    =========================
    ATTACKING COLOR
    =========================
  */

  const attackingColor =
    defendingColor === "white"
      ? "black"
      : "white";

  /*
    =========================
    ATTACK MAP
    =========================
  */

  const attackMap =
    generateAttackMap(
      board,
      attackingColor
    );

  /*
    =========================
    TARGET CHECK
    =========================
  */

  return attackMap.some(
    (square) =>
      square.row ===
        targetSquare.row &&
      square.col ===
        targetSquare.col
  );
};