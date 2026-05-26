import {
  SquareData,
  Position,
  ChessPiece,
} from "@/types/chess";

/*
  =========================
  FILE LETTERS
  =========================
*/

const files = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
];

/*
  =========================
  PIECE SYMBOLS
  =========================
*/

const pieceSymbols: Record<
  string,
  string
> = {
  pawn: "",
  knight: "N",
  bishop: "B",
  rook: "R",
  queen: "Q",
  king: "K",
};

/*
  =========================
  POSITION TO ALGEBRAIC
  =========================
*/

export const positionToNotation = (
  position: Position
): string => {
  return `${files[position.col]}${
    8 - position.row
  }`;
};

/*
  =========================
  GENERATE MOVE NOTATION
  =========================
*/

export const generateMoveNotation = ({
  board,
  from,
  to,
  piece,
  capturedPiece,
  wasCastle,
  wasEnPassant,
  wasPromotion,
  gameStatus,
}: {
  board: SquareData[][];

  from: Position;

  to: Position;

  piece: ChessPiece;

  capturedPiece?: ChessPiece | null;

  wasCastle?: boolean;

  wasEnPassant?: boolean;

  wasPromotion?: boolean;

  gameStatus?:
    | "ongoing"
    | "check"
    | "checkmate"
    | "stalemate";
}): string => {
  /*
    =========================
    CASTLING
    =========================
  */

  if (wasCastle) {
    /*
      KINGSIDE
    */

    if (to.col === 6) {
      return "O-O";
    }

    /*
      QUEENSIDE
    */

    return "O-O-O";
  }

  /*
    =========================
    PIECE SYMBOL
    =========================
  */

  let notation =
    pieceSymbols[piece.type];

  /*
    =========================
    PAWN CAPTURE
    =========================
  */

  const isCapture =
    capturedPiece ||
    wasEnPassant;

  if (
    piece.type === "pawn" &&
    isCapture
  ) {
    notation +=
      files[from.col];
  }

  /*
    =========================
    CAPTURE SYMBOL
    =========================
  */

  if (isCapture) {
    notation += "x";
  }

  /*
    =========================
    DESTINATION
    =========================
  */

  notation +=
    positionToNotation(to);

  /*
    =========================
    PROMOTION
    =========================
  */

  if (wasPromotion) {
    notation += "=Q";
  }

  /*
    =========================
    CHECK
    =========================
  */

  if (gameStatus === "check") {
    notation += "+";
  }

  /*
    =========================
    CHECKMATE
    =========================
  */

  if (
    gameStatus === "checkmate"
  ) {
    notation += "#";
  }

  return notation;
};