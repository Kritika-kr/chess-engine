"use client";

import { ChessPiece } from "@/types/chess";

interface PieceProps {
  piece: ChessPiece;
}

export default function Piece({
  piece,
}: PieceProps) {
  /*
    =========================
    PIECE CODE MAP
    =========================
  */

  const pieceCodeMap: Record<
    string,
    string
  > = {
    pawn: "p",

    rook: "r",

    knight: "n",

    bishop: "b",

    queen: "q",

    king: "k",
  };

  /*
    =========================
    COLOR PREFIX
    =========================
  */

  const colorPrefix =
    piece.color === "white"
      ? "w"
      : "b";

  /*
    =========================
    IMAGE PATH
    =========================
  */

  const pieceImage =
    `/pieces/${colorPrefix}${pieceCodeMap[piece.type]}.svg`;

  return (
    <div
      className="
        w-full
        h-full
        flex
        items-center
        justify-center
        pointer-events-none
        select-none
      "
    >
      <img
        src={pieceImage}
        alt={`${piece.color} ${piece.type}`}
        draggable={false}
        className="
          w-[85%]
          h-[85%]
          object-contain
          transition-transform
          duration-150
          hover:scale-105
        "
      />
    </div>
  );
}