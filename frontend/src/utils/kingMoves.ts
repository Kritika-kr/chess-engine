import {
  Position,
  SquareData,
  ChessPiece,
} from "@/types/chess";

import { CastlingRights } from "@/types/game";

import { addMoveIfValid } from "./chessHelpers";

import {
  canCastleKingSide,
  canCastleQueenSide,
} from "./castling";

export const generateKingMoves = (
  board: SquareData[][],
  row: number,
  col: number,
  piece: ChessPiece,
  castlingRights: CastlingRights
): Position[] => {
  const moves: Position[] = [];

  /*
    =========================
    NORMAL KING MOVES
    =========================
  */

  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],

    [0, -1],
    [0, 1],

    [1, -1],
    [1, 0],
    [1, 1],
  ];

  directions.forEach(
    ([rowDir, colDir]) => {
      addMoveIfValid(
        moves,
        board,
        row + rowDir,
        col + colDir,
        piece.color
      );
    }
  );

  /*
    =========================
    CASTLING MOVES
    =========================
  */

  const kingPosition = {
    row,
    col,
  };

  /*
    =========================
    KINGSIDE CASTLE
    =========================
  */

  if (
    canCastleKingSide(
      board,
      kingPosition,
      piece.color,
      castlingRights
    )
  ) {
    moves.push({
      row,
      col: 6,
    });
  }

  /*
    =========================
    QUEENSIDE CASTLE
    =========================
  */

  if (
    canCastleQueenSide(
      board,
      kingPosition,
      piece.color,
      castlingRights
    )
  ) {
    moves.push({
      row,
      col: 2,
    });
  }

  return moves;
};