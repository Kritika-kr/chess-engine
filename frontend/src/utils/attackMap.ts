import {
  SquareData,
  Position,
  PieceColor,
} from "@/types/chess";

import { isWithinBoard } from "./chessHelpers";

/*
  =========================
  GENERATE ATTACK MAP
  =========================
*/

export const generateAttackMap = (
  board: SquareData[][],
  attackingColor: PieceColor
): Position[] => {
  const attackedSquares: Position[] =
    [];

  /*
    =========================
    LOOP THROUGH BOARD
    =========================
  */

  for (
    let row = 0;
    row < 8;
    row++
  ) {
    for (
      let col = 0;
      col < 8;
      col++
    ) {
      const square =
        board[row][col];

      /*
        =========================
        EMPTY SQUARE
        =========================
      */

      if (!square.piece) {
        continue;
      }

      /*
        =========================
        WRONG COLOR
        =========================
      */

      if (
        square.piece.color !==
        attackingColor
      ) {
        continue;
      }

      const piece = square.piece;

      if (piece.type === "pawn") {
        const direction =
          piece.color === "white" ? -1 : 1;

        for (const targetCol of [
          col - 1,
          col + 1,
        ]) {
          const targetRow =
            row + direction;

          if (
            isWithinBoard(
              targetRow,
              targetCol
            )
          ) {
            attackedSquares.push({
              row: targetRow,
              col: targetCol,
            });
          }
        }

        continue;
      }

      const directions =
        piece.type === "knight"
          ? [
              [-2, -1],
              [-2, 1],
              [-1, -2],
              [-1, 2],
              [1, -2],
              [1, 2],
              [2, -1],
              [2, 1],
            ]
          : piece.type === "king"
            ? [
                [-1, -1],
                [-1, 0],
                [-1, 1],
                [0, -1],
                [0, 1],
                [1, -1],
                [1, 0],
                [1, 1],
              ]
            : piece.type === "bishop"
              ? [
                  [-1, -1],
                  [-1, 1],
                  [1, -1],
                  [1, 1],
                ]
              : piece.type === "rook"
                ? [
                    [-1, 0],
                    [1, 0],
                    [0, -1],
                    [0, 1],
                  ]
                : [
                    [-1, -1],
                    [-1, 0],
                    [-1, 1],
                    [0, -1],
                    [0, 1],
                    [1, -1],
                    [1, 0],
                    [1, 1],
                  ];

      for (const [
        rowDirection,
        colDirection,
      ] of directions) {
        let targetRow =
          row + rowDirection;
        let targetCol =
          col + colDirection;

        while (
          isWithinBoard(
            targetRow,
            targetCol
          )
        ) {
          attackedSquares.push({
            row: targetRow,
            col: targetCol,
          });

          if (
            piece.type === "knight" ||
            piece.type === "king" ||
            board[targetRow][targetCol].piece
          ) {
            break;
          }

          targetRow += rowDirection;
          targetCol += colDirection;
        }
      }
    }
  }

  return attackedSquares;
};

/*
  =========================
  IS SQUARE UNDER ATTACK
  =========================
*/

export const isSquareUnderAttack = (
  board: SquareData[][],
  targetSquare: Position,
  defendingColor: PieceColor
): boolean => {
  /*
    =========================
    ATTACKING COLOR
    =========================
  */

  const attackingColor =
    defendingColor === "white"
      ? "black"
      : "white";

  /*
    =========================
    ATTACK MAP
    =========================
  */

  const attackMap =
    generateAttackMap(
      board,
      attackingColor
    );

  /*
    =========================
    TARGET CHECK
    =========================
  */

  return attackMap.some(
    (square) =>
      square.row ===
        targetSquare.row &&
      square.col ===
        targetSquare.col
  );
};
