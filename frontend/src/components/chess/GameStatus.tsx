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

const GameStatus = ({
  currentTurn,
  gameStatus,
}: GameStatusProps) => {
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

  return (
    <div className="bg-[#2b2b2b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-white">
        Game Status
      </h2>

      <div className="flex items-center justify-between bg-[#3a3a3a] rounded-xl px-4 py-3">
        <span className="text-gray-400 font-medium">
          Current Turn
        </span>

        <span className="font-bold capitalize text-white">
          {currentTurn}
        </span>
      </div>

      <div className="flex items-center justify-between bg-[#3a3a3a] rounded-xl px-4 py-3">
        <span className="text-gray-400 font-medium">
          Status
        </span>

        <span className="font-bold text-green-400">
          {getStatusText()}
        </span>
      </div>
    </div>
  );
};

export default GameStatus;