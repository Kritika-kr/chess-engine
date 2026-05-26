// src/utils/pieceSymbols.ts

import { ChessPiece } from "@/types/chess";

export const getPieceSymbol = (
  piece: ChessPiece
): string => {
  const symbols = {
    white: {
      king: "♔",
      queen: "♕",
      rook: "♖",
      bishop: "♗",
      knight: "♘",
      pawn: "♙",
    },

    black: {
      king: "♚",
      queen: "♛",
      rook: "♜",
      bishop: "♝",
      knight: "♞",
      pawn: "♟",
    },
  };

  return symbols[piece.color][piece.type];
};