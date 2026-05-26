import {
  PieceType,
  PieceColor,
  SquareData,
} from "../types/chess";

const createPiece = (
  type: PieceType,
  color: PieceColor
) => ({
  type,
  color,
});

export const initialBoard: SquareData[][] = [
  [
    { row: 0, col: 0, piece: createPiece("rook", "black") },
    { row: 0, col: 1, piece: createPiece("knight", "black") },
    { row: 0, col: 2, piece: createPiece("bishop", "black") },
    { row: 0, col: 3, piece: createPiece("queen", "black") },
    { row: 0, col: 4, piece: createPiece("king", "black") },
    { row: 0, col: 5, piece: createPiece("bishop", "black") },
    { row: 0, col: 6, piece: createPiece("knight", "black") },
    { row: 0, col: 7, piece: createPiece("rook", "black") },
  ],

  Array.from({ length: 8 }, (_, col) => ({
    row: 1,
    col,
    piece: createPiece("pawn", "black"),
  })),

  ...Array.from({ length: 4 }, (_, rowOffset) =>
    Array.from({ length: 8 }, (_, col) => ({
      row: rowOffset + 2,
      col,
      piece: null,
    }))
  ),

  Array.from({ length: 8 }, (_, col) => ({
    row: 6,
    col,
    piece: createPiece("pawn", "white"),
  })),

  [
    { row: 7, col: 0, piece: createPiece("rook", "white") },
    { row: 7, col: 1, piece: createPiece("knight", "white") },
    { row: 7, col: 2, piece: createPiece("bishop", "white") },
    { row: 7, col: 3, piece: createPiece("queen", "white") },
    { row: 7, col: 4, piece: createPiece("king", "white") },
    { row: 7, col: 5, piece: createPiece("bishop", "white") },
    { row: 7, col: 6, piece: createPiece("knight", "white") },
    { row: 7, col: 7, piece: createPiece("rook", "white") },
  ],
];