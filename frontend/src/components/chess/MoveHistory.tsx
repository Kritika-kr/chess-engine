"use client";

import { MoveRecord } from "@/types/game";

interface MoveHistoryProps {
  moves: MoveRecord[];
}

export default function MoveHistory({
  moves,
}: MoveHistoryProps) {
  /*
    =========================
    GROUP MOVES
    =========================
  */

  const movePairs = [];

  for (
    let i = 0;
    i < moves.length;
    i += 2
  ) {
    movePairs.push({
      moveNumber:
        Math.floor(i / 2) + 1,

      white: moves[i],

      black: moves[i + 1],
    });
  }

  return (
    <div
      className="
        bg-[#2b2b2b]
        rounded-2xl
        p-4
        h-full
        max-h-[800px]
        overflow-y-auto
        shadow-xl
      "
    >
      {/* HEADER */}

      <h2
        className="
          text-xl
          font-bold
          mb-4
          text-white
        "
      >
        Move History
      </h2>

      {/* EMPTY */}

      {moves.length === 0 && (
        <p
          className="
            text-gray-400
          "
        >
          No moves played yet.
        </p>
      )}

      {/* MOVES */}

      <div
        className="
          flex
          flex-col
          gap-2
        "
      >
        {movePairs.map(
          (pair) => (
            <div
              key={
                pair.moveNumber
              }
              className="
                grid
                grid-cols-[50px_1fr_1fr]
                items-center
                gap-3
                bg-[#3a3a3a]
                rounded-lg
                px-3
                py-2
              "
            >
              {/* MOVE NUMBER */}

              <div
                className="
                  text-gray-400
                  font-semibold
                "
              >
                {pair.moveNumber}.
              </div>

              {/* WHITE MOVE */}

              <div
                className="
                  text-white
                  font-medium
                "
              >
                {pair.white
                  ?.notation || ""}
              </div>

              {/* BLACK MOVE */}

              <div
                className="
                  text-white
                  font-medium
                "
              >
                {pair.black
                  ?.notation || ""}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}