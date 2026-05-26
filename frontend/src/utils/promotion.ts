import {
  Position,
  SquareData,
  ChessPiece,
} from "@/types/chess";

/*
  =========================
  PROMOTION TYPES
  =========================
*/

export type PromotionPiece =
  | "queen"
  | "rook"
  | "bishop"
  | "knight";

/*
  =========================
  CHECK PROMOTION SQUARE
  =========================
*/

export const isPromotionSquare = (
  position: Position,
  color: "white" | "black"
): boolean => {
  /*
    WHITE PROMOTION
  */

  if (
    color === "white" &&
    position.row === 0
  ) {
    return true;
  }

  /*
    BLACK PROMOTION
  */

  if (
    color === "black" &&
    position.row === 7
  ) {
    return true;
  }

  return false;
};

/*
  =========================
  PROMOTE PAWN
  =========================
*/

export const promotePawn = (
  board: SquareData[][],
  position: Position,
  promoteTo: PromotionPiece
) => {
  const pawn =
    board[position.row][position.col]
      .piece;

  /*
    =========================
    SAFETY CHECK
    =========================
  */

  if (!pawn) {
    return;
  }

  /*
    =========================
    ONLY PAWNS
    =========================
  */

  if (pawn.type !== "pawn") {
    return;
  }

  /*
    =========================
    CREATE NEW PIECE
    =========================
  */

  const promotedPiece: ChessPiece = {
    type: promoteTo,
    color: pawn.color,
  };

  /*
    =========================
    REPLACE PAWN
    =========================
  */

  board[position.row][position.col].piece =
    promotedPiece;
};

/*
  =========================
  AVAILABLE PROMOTIONS
  =========================
*/

export const getPromotionOptions =
  (): PromotionPiece[] => {
    return [
      "queen",
      "rook",
      "bishop",
      "knight",
    ];
  };