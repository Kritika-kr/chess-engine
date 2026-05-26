import {
  Position,
  SquareData,
  PieceColor,
} from "@/types/chess";



/* =========================
   BOARD VALIDATION
========================= */

export const isWithinBoard = (
  row: number,
  col: number
): boolean => {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
};



/* =========================
   SQUARE HELPERS
========================= */

export const isEmptySquare = (
  board: SquareData[][],
  row: number,
  col: number
): boolean => {
  return board[row][col].piece === null;
};

export const isEnemyPiece = (
  board: SquareData[][],
  row: number,
  col: number,
  color: PieceColor
): boolean => {
  const piece = board[row][col].piece;

  if (!piece) return false;

  return piece.color !== color;
};

export const isFriendlyPiece = (
  board: SquareData[][],
  row: number,
  col: number,
  color: PieceColor
): boolean => {
  const piece = board[row][col].piece;

  if (!piece) return false;

  return piece.color === color;
};



/* =========================
   IMMUTABLE BOARD CLONING
========================= */

export const cloneBoard = (
  board: SquareData[][]
): SquareData[][] => {
  return board.map((row) =>
    row.map((square) => ({
      ...square,
      piece: square.piece
        ? { ...square.piece }
        : null,
    }))
  );
};



/* =========================
   KING HELPERS
========================= */

export const findKing = (
  board: SquareData[][],
  color: PieceColor
): Position | null => {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col].piece;

      if (
        piece &&
        piece.type === "king" &&
        piece.color === color
      ) {
        return { row, col };
      }
    }
  }

  return null;
};



/* =========================
   POSITION COMPARISON
========================= */

export const isSamePosition = (
  first: Position,
  second: Position
): boolean => {
  return (
    first.row === second.row &&
    first.col === second.col
  );
};



/* =========================
   MOVE HELPERS
========================= */

export const addMoveIfValid = (
  moves: Position[],
  board: SquareData[][],
  row: number,
  col: number,
  color: PieceColor
): boolean => {
  if (!isWithinBoard(row, col)) {
    return false;
  }

  const targetPiece = board[row][col].piece;

  // Empty square
  if (!targetPiece) {
    moves.push({ row, col });
    return true;
  }

  // Enemy capture
  if (targetPiece.color !== color) {
    moves.push({ row, col });
  }

  // Stop sliding after collision
  return false;
};



/* =========================
   COLOR HELPERS
========================= */

export const getOpponentColor = (
  color: PieceColor
): PieceColor => {
  return color === "white"
    ? "black"
    : "white";
};