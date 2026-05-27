// src/components/chess/ChessBoard.tsx

"use client";

import { useChess } from "@/hooks/useChess";
import { getPieceSymbol } from "@/utils/pieceSymbols";
import PromotionModal from "./PromotionModal";

const panelClass =
  "rounded-lg border border-[#2b3130] bg-[#151817] shadow-[0_14px_40px_rgba(0,0,0,0.24)]";

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.12em] text-[#8f9894]";

const buttonClass =
  "rounded-lg border border-[#303735] bg-[#202522] px-3 py-2 text-sm font-semibold text-[#f4f1e8] transition hover:border-[#4b5752] hover:bg-[#272d2a] focus:outline-none focus:ring-2 focus:ring-[#d5b46a]/50";

const selectClass =
  "w-full rounded-lg border border-[#303735] bg-[#202522] px-3 py-2 text-sm font-medium text-[#f4f1e8] outline-none transition focus:border-[#d5b46a] focus:ring-2 focus:ring-[#d5b46a]/25";

const engineHelp = {
  Nodes: {
    meaning:
      "Nodes are positions the engine visits while searching for a move.",
    internal:
      "This app counts searched root move branches from the current position.",
    value:
      "More nodes usually means the engine inspected more candidate lines before choosing.",
  },
  Evaluation: {
    meaning:
      "Evaluation estimates which side is better. Positive favors Black in this engine; negative favors White.",
    internal:
      "The score comes from material plus small center and activity bonuses, then the UI shows it in pawn units.",
    value:
      "It helps explain whether the engine thinks the position is equal, winning, or losing.",
  },
  Depth: {
    meaning:
      "Depth is how many half-moves ahead the engine searches.",
    internal:
      "The selected strength passes a depth number into minimax/alpha-beta search.",
    value:
      "Higher depth sees farther but costs more time and can make the UI wait longer.",
  },
  FEN: {
    meaning:
      "FEN is a compact text snapshot of the entire chess position.",
    internal:
      "It is generated from board pieces, side to move, castling rights, en passant target, and move clocks.",
    value:
      "It lets you debug, share, or reconstruct the exact position.",
  },
  "Best Move": {
    meaning:
      "Best Move is the engine's selected move for the side it controls.",
    internal:
      "The engine generates legal moves, scores each search result, and stores the highest or lowest scoring move based on side.",
    value:
      "It shows what the engine plans to play and helps explain its choice.",
  },
} as const;

const EngineTerm = ({
  term,
}: {
  term: keyof typeof engineHelp;
}) => {
  const help = engineHelp[term];

  return (
    <span className="group relative inline-flex items-center gap-1">
      <span>{term}</span>
      <span className="grid size-4 place-items-center rounded-full border border-[#3a433f] text-[10px] text-[#aeb8b3]">
        ?
      </span>
      <span className="pointer-events-none absolute left-0 top-6 z-50 hidden w-72 rounded-lg border border-[#303735] bg-[#101312] p-3 text-left text-xs normal-case leading-relaxed tracking-normal text-[#d9dfdc] shadow-[0_18px_45px_rgba(0,0,0,0.45)] group-hover:block">
        <strong className="block text-[#f4f1e8]">
          {term}
        </strong>
        <span className="mt-1 block">
          {help.meaning}
        </span>
        <span className="mt-2 block text-[#aeb8b3]">
          {help.internal}
        </span>
        <span className="mt-2 block text-[#d5b46a]">
          {help.value}
        </span>
      </span>
    </span>
  );
};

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
    engineDepth,
    setEngineDepth,
    aiColor,
    setAiColor,
    engineThinking,
    engineEvaluation,
    searchedNodes,
    engineEnabled,
    setEngineEnabled,
    bestMoveText,
    isBoardFlipped,
    toggleBoardFlipped,
    currentFEN,
    promotionColor,
    isGameStarted,
    undoMove,
    resetGame,
    handlePromotion,
    handleSquareClick,
  } = useChess();

  const statusTone =
    gameStatus === "checkmate"
      ? "text-[#ff8a7a]"
      : gameStatus === "check"
        ? "text-[#f2c96b]"
        : gameStatus === "stalemate"
          ? "text-[#b9c0bc]"
          : "text-[#6ed49a]";

  const evaluationText =
    (engineEvaluation / 100).toFixed(2);

  const disabledControlClass =
    "disabled:cursor-not-allowed disabled:border-[#252b29] disabled:bg-[#171b19] disabled:text-[#6d7671] disabled:opacity-70 disabled:hover:border-[#252b29] disabled:hover:bg-[#171b19]";

  const files = isBoardFlipped
    ? ["h", "g", "f", "e", "d", "c", "b", "a"]
    : ["a", "b", "c", "d", "e", "f", "g", "h"];

  const ranks = isBoardFlipped
    ? ["1", "2", "3", "4", "5", "6", "7", "8"]
    : ["8", "7", "6", "5", "4", "3", "2", "1"];

  const renderCapturedPieces = (
    title: string,
    pieces: typeof capturedWhite
  ) => (
    <section className={`${panelClass} p-4`}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#f4f1e8]">
          {title}
        </h2>
        <span className={labelClass}>
          {pieces.length}
        </span>
      </div>

      <div className="min-h-10 rounded-lg border border-[#252b29] bg-[#101312] p-2">
        {pieces.length === 0 ? (
          <p className="text-sm text-[#717a76]">
            None
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {pieces.map((piece, index) => (
              <span
                key={`${piece.color}-${piece.type}-${index}`}
                className="grid size-8 place-items-center rounded-md bg-[#202522] text-xl leading-none text-[#f4f1e8]"
              >
                {getPieceSymbol(piece)}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );

  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#0d100f] text-[#f4f1e8] lg:h-dvh lg:overflow-hidden">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col gap-4 px-4 py-4 lg:grid lg:h-dvh lg:min-h-0 lg:grid-cols-[260px_minmax(0,1fr)_320px] lg:gap-5 lg:px-5">
        <aside className="flex min-h-0 flex-col gap-3 lg:h-full lg:overflow-y-auto lg:pr-1">
          <section className={`${panelClass} p-4`}>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className={labelClass}>
                  Browser Chess
                </p>
                <h1 className="mt-1 text-xl font-semibold text-[#f4f1e8]">
                  Match Control
                </h1>
              </div>
              <span
                className={`rounded-md px-2 py-1 text-xs font-semibold ${statusTone} bg-[#101312]`}
              >
                {gameStatus}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#252b29] bg-[#101312] p-3">
                <p className={labelClass}>
                  Turn
                </p>
                <p className="mt-1 text-lg font-semibold capitalize">
                  {currentTurn}
                </p>
              </div>
              <div className="rounded-lg border border-[#252b29] bg-[#101312] p-3">
                <p className={labelClass}>
                  Moves
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {moveHistory.length}
                </p>
              </div>
            </div>
          </section>

          <section className={`${panelClass} p-4`}>
            <h2 className="mb-3 text-sm font-semibold">
              Engine
            </h2>

            <div className="space-y-3">
              <button
                onClick={() =>
                  setEngineEnabled(!engineEnabled)
                }
                disabled={isGameStarted}
                className={`${buttonClass} ${disabledControlClass} w-full`}
              >
                {engineEnabled
                  ? "Disable Engine"
                  : "Enable Engine"}
              </button>

              <label className="block space-y-1.5">
                <span className={labelClass}>
                  AI Side
                </span>
                <select
                  value={aiColor}
                  disabled={isGameStarted}
                  onChange={(e) =>
                    setAiColor(
                      e.target.value as
                        | "white"
                        | "black"
                    )
                  }
                  className={`${selectClass} ${disabledControlClass}`}
                >
                  <option value="black">
                    Black
                  </option>
                  <option value="white">
                    White
                  </option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className={labelClass}>
                  Strength
                </span>
                <select
                  value={engineDepth}
                  disabled={isGameStarted}
                  onChange={(e) =>
                    setEngineDepth(
                      Number(e.target.value)
                    )
                  }
                  className={`${selectClass} ${disabledControlClass}`}
                >
                  <option value={1}>
                    Easy
                  </option>
                  <option value={2}>
                    Medium
                  </option>
                  <option value={3}>
                    Hard
                  </option>
                  <option value={4}>
                    Expert
                  </option>
                </select>
              </label>
            </div>
          </section>

          <section className={`${panelClass} p-4`}>
            <h2 className="mb-3 text-sm font-semibold">
              Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={undoMove}
                className={buttonClass}
              >
                Undo
              </button>
              <button
                onClick={toggleBoardFlipped}
                disabled={isGameStarted}
                className={`${buttonClass} ${disabledControlClass}`}
              >
                Flip
              </button>
              <button
                onClick={resetGame}
                className={`${buttonClass} col-span-2`}
              >
                Reset Game
              </button>
            </div>
          </section>

          {renderCapturedPieces(
            "Captured White",
            capturedWhite
          )}
          {renderCapturedPieces(
            "Captured Black",
            capturedBlack
          )}
        </aside>

        <section className="flex min-h-0 flex-col items-center justify-center overflow-visible py-1 lg:h-full lg:overflow-hidden">
          <div className="mb-3 flex w-full max-w-[min(100%,calc(100dvh-8rem),720px)] shrink-0 items-center justify-between rounded-lg border border-[#252b29] bg-[#151817] px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.22)]">
            <div>
              <p className={labelClass}>
                Position
              </p>
              <p className="text-sm font-semibold capitalize">
                {currentTurn} to move
              </p>
            </div>
            <div className="text-right">
              <p className={labelClass}>
                Engine
              </p>
              <p
                className={`text-sm font-semibold ${
                  engineThinking
                    ? "text-[#f2c96b]"
                    : "text-[#6ed49a]"
                }`}
              >
                {engineThinking ? "Thinking" : "Ready"}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[min(100%,calc(100dvh-8rem),720px)] shrink rounded-lg border border-[#303735] bg-[#262c29] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.38)]">
            <div className="relative aspect-square w-full">
              <div className="absolute inset-x-[4.5%] bottom-1 z-20 grid grid-cols-8">
                {files.map((file) => (
                  <span
                    key={file}
                    className="text-center text-[10px] font-bold uppercase text-[#101312]/70"
                  >
                    {file}
                  </span>
                ))}
              </div>

              <div className="absolute inset-y-[4.5%] left-1 z-20 grid grid-rows-8">
                {ranks.map((rank) => (
                  <span
                    key={rank}
                    className="flex items-center text-[10px] font-bold text-[#101312]/70"
                  >
                    {rank}
                  </span>
                ))}
              </div>

              <div className="grid h-full w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-md">
                {board.map((row, visualRow) =>
                  row.map((_, visualCol) => {
                    const rowIndex = isBoardFlipped
                      ? 7 - visualRow
                      : visualRow;

                    const colIndex = isBoardFlipped
                      ? 7 - visualCol
                      : visualCol;

                    const actualSquare =
                      board[rowIndex][colIndex];

                    const isDark =
                      (rowIndex + colIndex) % 2 ===
                      1;

                    const isSelected =
                      selectedSquare?.row ===
                        rowIndex &&
                      selectedSquare?.col ===
                        colIndex;

                    const isPossibleMove =
                      possibleMoves.some(
                        (move) =>
                          move.row === rowIndex &&
                          move.col === colIndex
                      );

                    return (
                      <button
                        key={`${rowIndex}-${colIndex}`}
                        onClick={() =>
                          handleSquareClick({
                            row: rowIndex,
                            col: colIndex,
                          })
                        }
                        className={`
                          relative grid h-full w-full min-w-0 place-items-center overflow-hidden
                          transition duration-150
                          ${
                            isDark
                              ? "bg-[#789064]"
                              : "bg-[#e3ddc6]"
                          }
                          ${
                            isSelected
                              ? "z-10 ring-4 ring-inset ring-[#d5b46a]"
                              : ""
                          }
                        `}
                      >
                        {isPossibleMove && (
                          <span className="absolute size-[22%] rounded-full bg-[#101312]/35" />
                        )}

                        <span
                          className={`
                            pointer-events-none text-[clamp(1.75rem,6.2vmin,4.25rem)] leading-none
                            ${
                              actualSquare.piece
                                ?.color === "white"
                                ? "text-[#f7f3e8] drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)]"
                                : "text-[#151817] drop-shadow-[0_1px_1px_rgba(255,255,255,0.22)]"
                            }
                          `}
                        >
                          {actualSquare.piece
                            ? getPieceSymbol(
                                actualSquare.piece
                              )
                            : ""}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </section>

        <aside className="flex min-h-0 flex-col gap-3 lg:h-full lg:overflow-y-auto lg:pr-1">
          <section className={`${panelClass} p-4`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Analysis
              </h2>
              <span
                className={`rounded-md px-2 py-1 text-xs font-semibold ${
                  engineThinking
                    ? "bg-[#2b2416] text-[#f2c96b]"
                    : "bg-[#102018] text-[#6ed49a]"
                }`}
              >
                {engineThinking ? "Thinking" : "Ready"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-[#252b29] bg-[#101312] p-3">
                <p className={labelClass}>
                  <EngineTerm term="Evaluation" />
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {evaluationText}
                </p>
              </div>
              <div className="rounded-lg border border-[#252b29] bg-[#101312] p-3">
                <p className={labelClass}>
                  <EngineTerm term="Depth" />
                </p>
                <p className="mt-1 text-lg font-semibold">
                  {engineDepth}
                </p>
              </div>
              <div className="col-span-2 rounded-lg border border-[#252b29] bg-[#101312] p-3">
                <p className={labelClass}>
                  <EngineTerm term="Best Move" />
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {bestMoveText ||
                    (engineThinking
                      ? "Searching..."
                      : "-")}
                </p>
              </div>
              <div className="col-span-2 rounded-lg border border-[#252b29] bg-[#101312] p-3">
                <p className={labelClass}>
                  <EngineTerm term="Nodes" />
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {searchedNodes.toLocaleString()}
                </p>
              </div>
            </div>
          </section>

          <section className={`${panelClass} p-4`}>
            <h2 className="mb-3 text-sm font-semibold">
              <EngineTerm term="FEN" />
            </h2>
            <p className="max-h-28 overflow-auto rounded-lg border border-[#252b29] bg-[#101312] p-3 font-mono text-xs leading-relaxed text-[#c8d0cc]">
              {currentFEN || "-"}
            </p>
          </section>

          <section className={`${panelClass} flex min-h-[260px] flex-1 flex-col p-4`}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Move History
              </h2>
              <span className={labelClass}>
                {moveHistory.length}
              </span>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto pr-1">
              {moveHistory.length === 0 ? (
                <p className="rounded-lg border border-[#252b29] bg-[#101312] p-3 text-sm text-[#717a76]">
                  No moves yet.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {moveHistory.map((move, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-[42px_1fr] items-center gap-3 rounded-lg border border-[#252b29] bg-[#101312] px-3 py-2 text-sm"
                    >
                      <span className="text-xs font-semibold text-[#8f9894]">
                        {index + 1}
                      </span>
                      <span className="font-medium text-[#f4f1e8]">
                        {move.notation}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>

      {promotionColor && (
        <PromotionModal
          color={promotionColor}
          onSelect={handlePromotion}
        />
      )}
    </main>
  );
};

export default ChessBoard;
