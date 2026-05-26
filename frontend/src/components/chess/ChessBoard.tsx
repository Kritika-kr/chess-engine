// src/components/chess/ChessBoard.tsx

"use client";

import EnginePanel from "./EnginePanel";

import { useChess } from "@/hooks/useChess";

import { ENGINE_DEPTH } from "@/constants/engine";

import { getPieceSymbol } from "@/utils/pieceSymbols";

const ChessBoard = () => {
  const {
    board,

    selectedSquare,

    possibleMoves,

    currentTurn,

    gameStatus,

    moveHistory,

    capturedWhite,

    capturedBlack,

    aiThinking,

    difficulty,

    setDifficulty,
    resetGame,

    engineEval,

    bestMove,

    currentFEN,
    undoMove,

    handleSquareClick,
  } = useChess();
  

  return (
    <div
      className="
        h-screen
overflow-hidden
        bg-[#111111]
        text-white
        flex
        flex-col
        lg:flex-row
        gap-6
        p-6
      "
    >
      {/* LEFT PANEL */}

      <div
        className="
          flex
          flex-col
          gap-4
          w-full
          lg:w-[350px]
          overflow-y-auto
          scroll-smooth
        "
      >
        {/* GAME INFO */}

        <div
          className="
            bg-[#1f1f1f]
            rounded-2xl
            p-5
            border border-[#333]
            shadow-xl
          "
        >
          <h2
            className="
              text-xl
              font-bold
              mb-5
            "
          >
            Game Info
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-gray-400">
                Turn
              </p>

              <p
                className="
                  font-semibold
                  capitalize
                  text-lg
                "
              >
                {currentTurn}
              </p>
            </div>

            <div>
              <p className="text-gray-400">
                Status
              </p>

              <p
                className="
                  font-semibold
                  capitalize
                  text-lg
                "
              >
                {gameStatus}
              </p>
            </div>
          </div>
        </div>

        {/* DIFFICULTY */}

        <div
          className="
            bg-[#1f1f1f]
            rounded-2xl
            p-5
            border border-[#333]
            shadow-xl
          "
        >
          <h2
            className="
              text-xl
              font-bold
              mb-5
            "
          >
            Difficulty
          </h2>

          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(
                e.target.value as
                  | "easy"
                  | "medium"
                  | "hard"
              )
            }
            className="
              w-full
              bg-[#2c2c2c]
              border border-[#444]
              rounded-xl
              p-3
              text-white
              outline-none
            "
          >
            <option value="easy">
              Easy
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="hard">
              Hard
            </option>
          </select>
        </div>
        <div
  className="
    flex
    gap-3
  "
>
  <button
    onClick={undoMove}
    className="
      flex-1
      bg-[#1f1f1f]
      border border-[#333]
      rounded-xl
      p-3
      font-semibold
      hover:bg-[#2a2a2a]
      transition-all
    "
  >
    Undo
  </button>
</div>

<button
  onClick={resetGame}
  className="
    w-full
    bg-red-600
    hover:bg-red-700
    transition-colors
    rounded-xl
    py-4
    font-bold
    text-white
  "
>
  Restart
</button>

        {/* CAPTURED WHITE */}
<div
  className="
    bg-[#1f1f1f]
    rounded-2xl
    p-5
    border border-[#333]
    shadow-xl
  "
>
  <h2
    className="
      text-xl
      font-bold
      mb-4
    "
  >
    Captured White
  </h2>

<div
  className="
    h-[180px]
    overflow-y-auto
    scrollbar-thin
    scrollbar-thumb-[#444]
    scrollbar-track-transparent
    grid
    grid-cols-2
    gap-3
    pr-2
  "
>
    {capturedWhite.map(
      (piece, index) => (
        <div
          key={index}
          className="
            bg-[#2d2d2d]
            rounded-xl
            p-3
            flex
            items-center
            justify-center
            text-4xl
            min-h-[88px]
          "
        >
          {getPieceSymbol(piece)}
        </div>
      )
    )}
  </div>
</div>

        {/* CAPTURED BLACK */}


<div
  className="
    bg-[#1f1f1f]
    rounded-2xl
    p-5
    border border-[#333]
    shadow-xl
  "
>
  <h2
    className="
      text-xl
      font-bold
      mb-4
    "
  >
    Captured Black
  </h2>

  <div
  className="
    h-[180px]
    overflow-y-auto
    scrollbar-thin
    scrollbar-thumb-[#444]
    scrollbar-track-transparent
    grid
    grid-cols-2
    gap-3
    pr-2
  "
>
    {capturedBlack.map(
      (piece, index) => (
        <div
          key={index}
          className="
            bg-[#2d2d2d]
            rounded-xl
            p-3
            flex
            items-center
            justify-center
            text-4xl
            min-h-[88px]
          "
        >
          {getPieceSymbol(piece)}
        </div>
      )
    )}
  </div>

</div>
      </div>

      {/* CENTER BOARD */}

      <div
        className="
          flex
          justify-center
          items-center
          w-full
        "
      >
        <div
          className="
            grid
            grid-cols-8
            border-[6px]
            border-[#3a3a3a]
            rounded-2xl
            overflow-hidden
            shadow-2xl
          "
        >
          {board.map((row, rowIndex) =>
            row.map(
              (square, colIndex) => {
                const isDark =
                  (rowIndex +
                    colIndex) %
                    2 ===
                  1;

                const isSelected =
                  selectedSquare?.row ===
                    rowIndex &&
                  selectedSquare?.col ===
                    colIndex;

                const isPossibleMove =
                  possibleMoves.some(
                    (move) =>
                      move.row ===
                        rowIndex &&
                      move.col ===
                        colIndex
                  );

                return (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() =>
                      handleSquareClick(
                        {
                          row:
                            rowIndex,
                          col:
                            colIndex,
                        }
                      )
                    }
                    className={`
                      w-[11vw]
h-[11vw]
max-w-[95px]
max-h-[95px]
min-w-[45px]
min-h-[45px]
                      flex
                      items-center
                      justify-center
                      cursor-pointer
                      transition-all
                      duration-150
                      relative
                      select-none

                      ${
                        isDark
                          ? "bg-[#6f8f5b]"
                          : "bg-[#f0f0d8]"
                      }

                      ${
                        isSelected
                          ? "ring-4 ring-yellow-400 z-10"
                          : ""
                      }
                    `}
                  >
                    {/* MOVE DOT */}

                    {isPossibleMove && (
                      <div
                        className="
                          absolute
                          w-5
                          h-5
                          rounded-full
                          bg-black/30
                        "
                      />
                    )}

                    {/* PIECES */}

                    <span
  className={`
    text-5xl
    md:text-6xl
    transition-all
    duration-150

    ${
      square.piece?.color ===
      "white"
        ? "text-[#f5f5ff] drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]"
        : "text-[#111111] drop-shadow-[0_2px_2px_rgba(255,255,255,0.15)]"
    }
  `}
>
  {square.piece
    ? getPieceSymbol(
        square.piece
      )
    : ""}
</span>
                  </div>
                );
              }
            )
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}

      <div
        className="
          flex
flex-col
gap-4
w-full
lg:w-[300px]
h-full
overflow-y-auto
scroll-smooth
        "
      >
        {/* ENGINE PANEL */}

        <EnginePanel
          evaluation={engineEval}
          bestMove={bestMove}
          depth={
            ENGINE_DEPTH[
              difficulty
            ]
          }
          thinking={aiThinking}
        />

        {/* FEN PANEL */}

        <div
          className="
            bg-[#1f1f1f]
            rounded-2xl
            p-5
            border border-[#333]
            shadow-xl
          "
        >
          <h2
            className="
              text-xl
              font-bold
              mb-4
            "
          >
            FEN
          </h2>

          <p
            className="
              text-sm
              text-gray-300
              break-all
              leading-relaxed
            "
          >
            {currentFEN}
          </p>
        </div>

        {/* MOVE HISTORY */}

        <div
          className="
            bg-[#1f1f1f]
            rounded-2xl
            p-5
            border border-[#333]
            shadow-xl
            flex-1
overflow-y-auto
min-h-[320px]
          "
        >
          <h2
            className="
              text-xl
              font-bold
              mb-4
            "
          >
            Move History
          </h2>

          <div className="space-y-2">
            {moveHistory.map(
              (move, index) => (
                <div
                  key={index}
                  className="
                    bg-[#2a2a2a]
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                  "
                >
                  {index + 1}.{" "}
                  {move.notation}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChessBoard;