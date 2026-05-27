import {
  Position,
  SquareData,
  ChessPiece,
} from "../types/chess";

import { CastlingRights } from "../types/game";

import { isSquareUnderAttack } from "./attackMap";

/*
  =========================
  KINGSIDE CASTLE VALIDATION
  =========================
*/

export const canCastleKingSide = (
  board: SquareData[][],
  kingPosition: Position,
  color: "white" | "black",
  castlingRights: CastlingRights
): boolean => {
  /*
    =========================
    CASTLING RIGHTS CHECK
    =========================
  */

  if (color === "white") {
    if (!castlingRights.whiteKingSide) {
      return false;
    }
  } else {
    if (!castlingRights.blackKingSide) {
      return false;
    }
  }

  const row =
    color === "white" ? 7 : 0;

  if (
    kingPosition.row !== row ||
    kingPosition.col !== 4 ||
    board[row][4].piece?.type !==
      "king" ||
    board[row][4].piece?.color !==
      color ||
    board[row][7].piece?.type !==
      "rook" ||
    board[row][7].piece?.color !==
      color
  ) {
    return false;
  }

  /*
    =========================
    PATH CLEAR
    =========================
  */

  if (
    board[row][5].piece ||
    board[row][6].piece
  ) {
    return false;
  }

  /*
    =========================
    KING SAFETY
    =========================
  */

  if (
    isSquareUnderAttack(
      board,
      { row, col: 4 },
      color
    )
  ) {
    return false;
  }

  if (
    isSquareUnderAttack(
      board,
      { row, col: 5 },
      color
    )
  ) {
    return false;
  }

  if (
    isSquareUnderAttack(
      board,
      { row, col: 6 },
      color
    )
  ) {
    return false;
  }

  return true;
};

/*
  =========================
  QUEENSIDE CASTLE VALIDATION
  =========================
*/

export const canCastleQueenSide = (
  board: SquareData[][],
  kingPosition: Position,
  color: "white" | "black",
  castlingRights: CastlingRights
): boolean => {
  /*
    =========================
    CASTLING RIGHTS CHECK
    =========================
  */

  if (color === "white") {
    if (!castlingRights.whiteQueenSide) {
      return false;
    }
  } else {
    if (!castlingRights.blackQueenSide) {
      return false;
    }
  }

  const row =
    color === "white" ? 7 : 0;

  if (
    kingPosition.row !== row ||
    kingPosition.col !== 4 ||
    board[row][4].piece?.type !==
      "king" ||
    board[row][4].piece?.color !==
      color ||
    board[row][0].piece?.type !==
      "rook" ||
    board[row][0].piece?.color !==
      color
  ) {
    return false;
  }

  /*
    =========================
    PATH CLEAR
    =========================
  */

  if (
    board[row][1].piece ||
    board[row][2].piece ||
    board[row][3].piece
  ) {
    return false;
  }

  /*
    =========================
    KING SAFETY
    =========================
  */

  if (
    isSquareUnderAttack(
      board,
      { row, col: 4 },
      color
    )
  ) {
    return false;
  }

  if (
    isSquareUnderAttack(
      board,
      { row, col: 3 },
      color
    )
  ) {
    return false;
  }

  if (
    isSquareUnderAttack(
      board,
      { row, col: 2 },
      color
    )
  ) {
    return false;
  }

  return true;
};

/*
  =========================
  PERFORM CASTLE
  =========================
*/

export const performCastle = (
  board: SquareData[][],
  from: Position,
  to: Position
) => {
  const king =
    board[from.row][from.col].piece;

  if (!king) {
    return;
  }

  const isKingSide =
    to.col === 6;

  /*
    =========================
    MOVE KING
    =========================
  */

  board[to.row][to.col].piece =
    king;

  board[from.row][from.col].piece =
    null;

  /*
    =========================
    MOVE ROOK
    =========================
  */

  if (isKingSide) {
    const rook =
      board[from.row][7].piece;

    board[from.row][5].piece =
      rook;

    board[from.row][7].piece =
      null;
  } else {
    const rook =
      board[from.row][0].piece;

    board[from.row][3].piece =
      rook;

    board[from.row][0].piece =
      null;
  }
};

/*
  =========================
  UPDATE CASTLING RIGHTS
  =========================
*/

export const updateCastlingRights = (
  castlingRights: CastlingRights,
  piece: ChessPiece,
  from: Position,
  capturedPiece?: ChessPiece | null,
  to?: Position
): CastlingRights => {
  const updatedRights = {
    ...castlingRights,
  };

  /*
    =========================
    KING MOVED
    =========================
  */

  if (piece.type === "king") {
    if (piece.color === "white") {
      updatedRights.whiteKingSide =
        false;

      updatedRights.whiteQueenSide =
        false;
    } else {
      updatedRights.blackKingSide =
        false;

      updatedRights.blackQueenSide =
        false;
    }
  }

  /*
    =========================
    ROOK MOVED
    =========================
  */

  if (piece.type === "rook") {
    /*
      WHITE ROOKS
    */

    if (
      piece.color === "white"
    ) {
      if (
        from.row === 7 &&
        from.col === 0
      ) {
        updatedRights.whiteQueenSide =
          false;
      }

      if (
        from.row === 7 &&
        from.col === 7
      ) {
        updatedRights.whiteKingSide =
          false;
      }
    }

    /*
      BLACK ROOKS
    */

    if (
      piece.color === "black"
    ) {
      if (
        from.row === 0 &&
        from.col === 0
      ) {
        updatedRights.blackQueenSide =
          false;
      }

      if (
        from.row === 0 &&
        from.col === 7
      ) {
        updatedRights.blackKingSide =
          false;
      }
    }
  }

  if (
    capturedPiece?.type === "rook" &&
    to
  ) {
    if (
      capturedPiece.color === "white"
    ) {
      if (
        to.row === 7 &&
        to.col === 0
      ) {
        updatedRights.whiteQueenSide =
          false;
      }

      if (
        to.row === 7 &&
        to.col === 7
      ) {
        updatedRights.whiteKingSide =
          false;
      }
    }

    if (
      capturedPiece.color === "black"
    ) {
      if (
        to.row === 0 &&
        to.col === 0
      ) {
        updatedRights.blackQueenSide =
          false;
      }

      if (
        to.row === 0 &&
        to.col === 7
      ) {
        updatedRights.blackKingSide =
          false;
      }
    }
  }

  return updatedRights;
};
