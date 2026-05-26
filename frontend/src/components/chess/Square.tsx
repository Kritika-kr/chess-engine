"use client";

import { SquareData } from "@/types/chess";

import Piece from "./Piece";

interface SquareProps {
  square: SquareData;

  row: number;

  col: number;

  isSelected: boolean;

  isPossibleMove: boolean;

  isLastMoveFrom?: boolean;

  isLastMoveTo?: boolean;

  isCheckedKing?: boolean;

  onClick: () => void;
}

const Square = ({
  square,

  row,

  col,

  isSelected,

  isPossibleMove,

  isLastMoveFrom,

  isLastMoveTo,

  isCheckedKing,

  onClick,
}: SquareProps) => {
  /*
    =========================
    BASE COLORS
    =========================
  */

  const isDark =
    (row + col) % 2 === 1;

  let backgroundColor =
    isDark
      ? "bg-[#769656]"
      : "bg-[#eeeed2]";

  /*
    =========================
    SELECTED SQUARE
    =========================
  */

  if (isSelected) {
    backgroundColor =
      "bg-yellow-500";
  }

  /*
    =========================
    LAST MOVE
    =========================
  */

  if (
    isLastMoveFrom ||
    isLastMoveTo
  ) {
    backgroundColor =
      "bg-yellow-300";
  }

  /*
    =========================
    CHECKED KING
    =========================
  */

  if (isCheckedKing) {
    backgroundColor =
      "bg-red-500";
  }

  return (
    <button
      onClick={onClick}
      className={`
        relative
        w-[70px]
        h-[70px]
        sm:w-[80px]
        sm:h-[80px]
        md:w-[90px]
        md:h-[90px]
        lg:w-[96px]
        lg:h-[96px]
        flex
        items-center
        justify-center
        ${backgroundColor}
        transition-all
      `}
    >
      {/* PIECE */}

      {square.piece && (
        <Piece piece={square.piece} />
      )}

      {/* LEGAL MOVE DOT */}

      {isPossibleMove &&
        !square.piece && (
          <div
            className="
              absolute
              w-4
              h-4
              rounded-full
              bg-black/40
            "
          />
        )}

      {/* CAPTURE RING */}

      {isPossibleMove &&
        square.piece && (
          <div
            className="
              absolute
              inset-1
              border-4
              border-red-500
              rounded-full
            "
          />
        )}
    </button>
  );
};

export default Square;