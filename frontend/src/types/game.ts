import {
  Position,
  ChessPiece,
  SquareData,
} from "./chess";

/*
  =========================
  CASTLING RIGHTS
  =========================
*/

export interface CastlingRights {
  whiteKingSide: boolean;

  whiteQueenSide: boolean;

  blackKingSide: boolean;

  blackQueenSide: boolean;
}

/*
  =========================
  MOVE RECORD
  =========================
*/

export interface MoveRecord {
  /*
    =========================
    MOVE NUMBER
    =========================
  */

  moveNumber: number;

  /*
    =========================
    MOVE POSITIONS
    =========================
  */

  from: Position;

  to: Position;

  /*
    =========================
    PIECES
    =========================
  */

  movedPiece: ChessPiece;

  capturedPiece?: ChessPiece | null;

  /*
    =========================
    BOARD SNAPSHOTS
    =========================
  */

  boardBefore: SquareData[][];

  boardAfter: SquareData[][];

  /*
    =========================
    STATE SNAPSHOTS
    =========================
  */

  castlingRightsBefore: CastlingRights;

  enPassantBefore:
    | Position
    | null;

  halfMoveClockBefore?: number;

  fullMoveNumberBefore?: number;

  /*
    =========================
    SPECIAL MOVES
    =========================
  */

  wasCastle?: boolean;

  wasEnPassant?: boolean;

  wasPromotion?: boolean;

  /*
    =========================
    NOTATION
    =========================
  */

  notation?: string;
}
