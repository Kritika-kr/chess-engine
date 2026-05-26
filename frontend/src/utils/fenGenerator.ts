import {
  SquareData,
  PieceColor,
  Position,
} from "@/types/chess";

import { CastlingRights } from "@/types/game";

/*
  =========================
  PIECE TO FEN SYMBOL
  =========================
*/

const pieceToFen = (
  type: string,
  color: PieceColor
): string => {
  const symbols: Record<string, string> =
    {
      pawn: "p",
      rook: "r",
      knight: "n",
      bishop: "b",
      queen: "q",
      king: "k",
    };

  const symbol = symbols[type];

  /*
    WHITE = UPPERCASE
  */

  return color === "white"
    ? symbol.toUpperCase()
    : symbol;
};

/*
  =========================
  POSITION TO ALGEBRAIC
  =========================
*/

const positionToAlgebraic = (
  position: Position
): string => {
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

  return `${files[position.col]}${
    8 - position.row
  }`;
};

/*
  =========================
  GENERATE CASTLING STRING
  =========================
*/

const generateCastlingString = (
  castlingRights: CastlingRights
): string => {
  let result = "";

  /*
    WHITE
  */

  if (castlingRights.whiteKingSide) {
    result += "K";
  }

  if (castlingRights.whiteQueenSide) {
    result += "Q";
  }

  /*
    BLACK
  */

  if (castlingRights.blackKingSide) {
    result += "k";
  }

  if (castlingRights.blackQueenSide) {
    result += "q";
  }

  /*
    NO RIGHTS
  */

  return result || "-";
};

/*
  =========================
  GENERATE FEN
  =========================
*/

export const generateFEN = ({
  board,
  currentTurn,
  castlingRights,
  enPassantTarget,
  halfMoveClock,
  fullMoveNumber,
}: {
  board: SquareData[][];

  currentTurn: PieceColor;

  castlingRights: CastlingRights;

  enPassantTarget: Position | null;

  halfMoveClock: number;

  fullMoveNumber: number;
}): string => {
  /*
    =========================
    BOARD SECTION
    =========================
  */

  const fenRows: string[] = [];

  for (
    let row = 0;
    row < 8;
    row++
  ) {
    let fenRow = "";

    let emptyCount = 0;

    for (
      let col = 0;
      col < 8;
      col++
    ) {
      const piece =
        board[row][col].piece;

      /*
        EMPTY SQUARE
      */

      if (!piece) {
        emptyCount++;

        continue;
      }

      /*
        ADD EMPTY COUNT
      */

      if (emptyCount > 0) {
        fenRow += emptyCount;

        emptyCount = 0;
      }

      /*
        ADD PIECE SYMBOL
      */

      fenRow += pieceToFen(
        piece.type,
        piece.color
      );
    }

    /*
      REMAINING EMPTY SQUARES
    */

    if (emptyCount > 0) {
      fenRow += emptyCount;
    }

    fenRows.push(fenRow);
  }

  /*
    =========================
    BOARD STRING
    =========================
  */

  const boardString =
    fenRows.join("/");

  /*
    =========================
    ACTIVE COLOR
    =========================
  */

  const activeColor =
    currentTurn === "white"
      ? "w"
      : "b";

  /*
    =========================
    CASTLING RIGHTS
    =========================
  */

  const castlingString =
    generateCastlingString(
      castlingRights
    );

  /*
    =========================
    EN PASSANT
    =========================
  */

  const enPassantString =
    enPassantTarget
      ? positionToAlgebraic(
          enPassantTarget
        )
      : "-";

  /*
    =========================
    FINAL FEN
    =========================
  */

  return [
    boardString,

    activeColor,

    castlingString,

    enPassantString,

    halfMoveClock,

    fullMoveNumber,
  ].join(" ");
};