"use client";

import { ChessPiece } from "@/types/chess";

import Piece from "./Piece";

interface CapturedPiecesProps {
  title: string;

  pieces: ChessPiece[];
}

export default function CapturedPieces({
  title,
  pieces,
}: CapturedPiecesProps) {
  return (
    <div
      className="
        bg-[#2b2b2b]
        rounded-2xl
        p-4
        shadow-xl
      "
    >
      {/* TITLE */}

      <h2
        className="
          text-lg
          font-bold
          text-white
          mb-4
        "
      >
        {title}
      </h2>

      {/* EMPTY */}

      {pieces.length === 0 && (
        <p
          className="
            text-gray-400
            text-sm
          "
        >
          No captured pieces
        </p>
      )}

      {/* PIECES */}

      <div
        className="
          flex
          flex-wrap
          gap-2
        "
      >
        {pieces.map(
          (piece, index) => (
            <div
              key={`${piece.type}-${index}`}
              className="
                w-10
                h-10
                bg-[#3a3a3a]
                rounded-lg
                flex
                items-center
                justify-center
              "
            >
              <Piece piece={piece} />
            </div>
          )
        )}
      </div>
    </div>
  );
}