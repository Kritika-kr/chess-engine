export type PieceType =
  | "pawn"
  | "rook"
  | "knight"
  | "bishop"
  | "queen"
  | "king";

export type PieceColor =
  | "white"
  | "black";

/*
  ENGINE PIECE MODEL
*/

export interface ChessPiece {
  type: PieceType;

  color: PieceColor;
}

/*
  BOARD POSITION
*/

export interface Position {
  row: number;

  col: number;
}

/*
  BOARD CELL DATA
*/

export interface SquareData {
  row: number;

  col: number;

  piece: ChessPiece | null;

  isHighlighted?: boolean;
}

/*
  MOVE HISTORY RECORD
*/

export interface MoveRecord {
  moveNumber: number;

  from: Position;

  to: Position;

  movedPiece: ChessPiece;

  capturedPiece: ChessPiece | null;
}

/*
  GAME STATUS
*/

export type GameStatus =
  | "ongoing"
  | "check"
  | "checkmate"
  | "stalemate";