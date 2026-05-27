"use client";

import { ChessPiece } from "@/types/chess";
import { getPieceSymbol } from "@/utils/pieceSymbols";

interface PieceProps {
  piece: ChessPiece;
}

export default function Piece({
  piece,
}: PieceProps) {
  return (
    <div
      className="
        flex
        h-full
        w-full
        items-center
        justify-center
        pointer-events-none
        select-none
      "
    >
      <span
        aria-label={`${piece.color} ${piece.type}`}
        className="
          text-[85%]
          leading-none
          transition-transform
          duration-150
        "
      >
        {getPieceSymbol(piece)}
      </span>
    </div>
  );
}
