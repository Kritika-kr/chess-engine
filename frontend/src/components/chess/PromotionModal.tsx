"use client";

import { PromotionPiece } from "@/utils/promotion";

interface PromotionModalProps {
  color: "white" | "black";

  onSelect: (
    piece: PromotionPiece
  ) => void;
}

const promotionPieces: PromotionPiece[] =
  [
    "queen",
    "rook",
    "bishop",
    "knight",
  ];

export default function PromotionModal({
  color,
  onSelect,
}: PromotionModalProps) {
  /*
    =========================
    PIECE IMAGE PATH
    =========================
  */

  const getPieceImage = (
    piece: PromotionPiece
  ) => {
    return `/pieces/${color}-${piece}.png`;
  };

  return (
    <div
      className="
        fixed inset-0
        bg-black/70
        flex items-center
        justify-center
        z-50
      "
    >
      <div
        className="
          bg-[#2b2b2b]
          p-6
          rounded-2xl
          shadow-2xl
          flex gap-4
        "
      >
        {promotionPieces.map(
          (piece) => (
            <button
              key={piece}
              onClick={() =>
                onSelect(piece)
              }
              className="
                w-20 h-20
                bg-[#3a3a3a]
                hover:bg-[#505050]
                rounded-xl
                flex items-center
                justify-center
                transition-all
              "
            >
              <img
                src={getPieceImage(
                  piece
                )}
                alt={piece}
                className="
                  w-14 h-14
                "
              />
            </button>
          )
        )}
      </div>
    </div>
  );
}