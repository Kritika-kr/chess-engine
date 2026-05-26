import { SquareData } from "@/types/chess";

const pieceMap: Record<string, string> = {
  pawn: "p",
  rook: "r",
  knight: "n",
  bishop: "b",
  queen: "q",
  king: "k",
};

export const boardToFEN = (
  board: SquareData[][],
  turn: "white" | "black"
) => {
  let fen = "";

  for (let row = 0; row < 8; row++) {
    let emptyCount = 0;

    for (let col = 0; col < 8; col++) {
      const square = board[row][col];

      if (!square.piece) {
        emptyCount++;
        continue;
      }

      if (emptyCount > 0) {
        fen += emptyCount;
        emptyCount = 0;
      }

      const symbol =
        pieceMap[square.piece.type];

      fen +=
        square.piece.color === "white"
          ? symbol.toUpperCase()
          : symbol;
    }

    if (emptyCount > 0) {
      fen += emptyCount;
    }

    if (row !== 7) {
      fen += "/";
    }
  }

  fen += turn === "white"
    ? " w "
    : " b ";

  fen += "KQkq - 0 1";

  return fen;
};