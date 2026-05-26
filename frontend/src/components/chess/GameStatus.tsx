"use client";

import { PieceColor } from "@/types/chess";

interface GameStatusProps {
  currentTurn: PieceColor;

  gameStatus:
    | "ongoing"
    | "check"
    | "checkmate"
    | "stalemate";
}

export default function GameStatus({
  currentTurn,
  gameStatus,
}: GameStatusProps) {
  /*
    =========================
    STATUS TEXT
    =========================
  */

  const getStatusText = () => {
    switch (gameStatus) {
      case "check":
        return "Check";

      case "checkmate":
        return "Checkmate";

      case "stalemate":
        return "Stalemate";

      default:
        return "Game In Progress";
    }
  };

  /*
    =========================
    STATUS COLOR
    =========================
  */

  const getStatusColor = () => {
    switch (gameStatus) {
      case "check":
        return "text-yellow-400";

      case "checkmate":
        return "text-red-500";

      case "stalemate":
        return "text-gray-400";

      default:
        return "text-green-400";
    }
  };

  /*
    =========================
    TURN COLOR
    =========================
  */

  const turnColor =
    currentTurn === "white"
      ? "text-white"
      : "text-gray-300";

  return (
    <div
      className="
        bg-[#2b2b2b]
        rounded-2xl
        p-5
        shadow-xl
        flex
        flex-col
        gap-4
      "
    >
      {/* TITLE */}

      <h2
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        Game Status
      </h2>

      {/* CURRENT TURN */}

      <div
        className="
          flex
          items-center
          justify-between
          bg-[#3a3a3a]
          rounded-xl
          px-4
          py-3
        "
      >
        <span
          className="
            text-gray-400
            font-medium
          "
        >
          Current Turn
        </span>

        <span
          className={`
            font-bold
            capitalize
            ${turnColor}
          `}
        >
          {currentTurn}
        </span>
      </div>

      {/* GAME STATUS */}

      <div
        className="
          flex
          items-center
          justify-between
          bg-[#3a3a3a]
          rounded-xl
          px-4
          py-3
        "
      >
        <span
          className="
            text-gray-400
            font-medium
          "
        >
          Status
        </span>

        <span
          className={`
            font-bold
            ${getStatusColor()}
          `}
        >
          {getStatusText()}
        </span>
      </div>

      {/* CHECKMATE MESSAGE */}

      {gameStatus ===
        "checkmate" && (
        <div
          className="
            bg-red-500/20
            border
            border-red-500
            rounded-xl
            p-3
            text-red-400
            font-semibold
            text-center
          "
        >
          Match Over
        </div>
      )}

      {/* STALEMATE MESSAGE */}

      {gameStatus ===
        "stalemate" && (
        <div
          className="
            bg-gray-500/20
            border
            border-gray-500
            rounded-xl
            p-3
            text-gray-300
            font-semibold
            text-center
          "
        >
          Draw By Stalemate
        </div>
      )}
    </div>
  );
}