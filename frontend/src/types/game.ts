import {
  Position,
  ChessPiece,
  SquareData,
} from "./chess";

export interface CastlingRights {
  whiteKingSide: boolean;

  whiteQueenSide: boolean;

  blackKingSide: boolean;

  blackQueenSide: boolean;
}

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