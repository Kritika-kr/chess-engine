import {
  Position,
  SquareData,
  ChessPiece,
} from "@/types/chess";

export const generatePawnMoves = (
  board: SquareData[][],
  row: number,
  col: number,
  piece: ChessPiece,
  enPassantTarget: Position | null
): Position[] => {
  const moves: Position[] = [];

  /*
    =========================
    MOVE DIRECTION
    =========================
  */

  const direction =
    piece.color === "white"
      ? -1
      : 1;

  /*
    =========================
    START ROW
    =========================
  */

  const startRow =
    piece.color === "white"
      ? 6
      : 1;

  /*
    =========================
    ONE STEP FORWARD
    =========================
  */

  const oneStepRow =
    row + direction;

  if (
    oneStepRow >= 0 &&
    oneStepRow < 8 &&
    !board[oneStepRow][col].piece
  ) {
    moves.push({
      row: oneStepRow,
      col,
    });

    /*
      =========================
      TWO STEP FORWARD
      =========================
    */

    const twoStepRow =
      row + direction * 2;

    if (
      row === startRow &&
      !board[twoStepRow][col].piece
    ) {
      moves.push({
        row: twoStepRow,
        col,
      });
    }
  }

  /*
    =========================
    DIAGONAL CAPTURES
    =========================
  */

  const captureCols = [
    col - 1,
    col + 1,
  ];

  captureCols.forEach(
    (targetCol) => {
      /*
        BOARD LIMITS
      */

      if (
        targetCol < 0 ||
        targetCol > 7
      ) {
        return;
      }

      const targetRow =
        row + direction;

      /*
        BOARD LIMITS
      */

      if (
        targetRow < 0 ||
        targetRow > 7
      ) {
        return;
      }

      const targetSquare =
        board[targetRow][targetCol];

      /*
        NORMAL CAPTURE
      */

      if (
        targetSquare.piece &&
        targetSquare.piece.color !==
          piece.color
      ) {
        moves.push({
          row: targetRow,
          col: targetCol,
        });
      }

      /*
        =========================
        EN PASSANT
        =========================
      */

      if (
        enPassantTarget &&
        targetRow ===
          enPassantTarget.row &&
        targetCol ===
          enPassantTarget.col
      ) {
        moves.push({
          row: targetRow,
          col: targetCol,
        });
      }
    }
  );

  return moves;
};