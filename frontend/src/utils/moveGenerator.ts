import {
  SquareData,
  Position,
  ChessPiece,
} from "@/types/chess";

import { CastlingRights } from "@/types/game";

import { generatePawnMoves } from "./pawnMoves";

import { generateRookMoves } from "./rookMoves";

import { generateKnightMoves } from "./knightMoves";

import { generateBishopMoves } from "./bishopMoves";

import { generateQueenMoves } from "./queenMoves";

import { generateKingMoves } from "./kingMoves";

export const generateMoves = (
  board: SquareData[][],
  row: number,
  col: number,
  piece: ChessPiece,
  castlingRights: CastlingRights,
  enPassantTarget: Position | null
): Position[] => {
  switch (piece.type) {
    /*
      =========================
      PAWN
      =========================
    */

    case "pawn":
      return generatePawnMoves(
        board,
        row,
        col,
        piece,
        enPassantTarget
      );

    /*
      =========================
      ROOK
      =========================
    */

    case "rook":
      return generateRookMoves(
        board,
        row,
        col,
        piece
      );

    /*
      =========================
      KNIGHT
      =========================
    */

    case "knight":
      return generateKnightMoves(
        board,
        row,
        col,
        piece
      );

    /*
      =========================
      BISHOP
      =========================
    */

    case "bishop":
      return generateBishopMoves(
        board,
        row,
        col,
        piece
      );

    /*
      =========================
      QUEEN
      =========================
    */

    case "queen":
      return generateQueenMoves(
        board,
        row,
        col,
        piece
      );

    /*
      =========================
      KING
      =========================
    */

    case "king":
      return generateKingMoves(
        board,
        row,
        col,
        piece,
        castlingRights
      );

    default:
      return [];
  }
};