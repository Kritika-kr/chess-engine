import {
  SquareData,
  Position,
  PieceColor,
} from "@/types/chess";

import { simulateMove } from "./simulateMove";
import { isKingInCheck } from "./checkDetection";

export const isMoveSafe = (
  board: SquareData[][],
  from: Position,
  to: Position,
  color: PieceColor
): boolean => {
  const simulatedBoard = simulateMove(
  board,
  {
    from,
    to,
  }
);

  return !isKingInCheck(
    simulatedBoard,
    color
  );
};