import { ChessPiece } from "../types/chess";

export const addCapturedPiece = (
  piece: ChessPiece | null,

  capturedWhite: ChessPiece[],

  capturedBlack: ChessPiece[]
) => {
  /*
    No capture
  */

  if (!piece) {
    return {
      capturedWhite,
      capturedBlack,
    };
  }

  /*
    White piece captured
  */

  if (piece.color === "white") {
    return {
      capturedWhite: [
        ...capturedWhite,
        piece,
      ],

      capturedBlack,
    };
  }

  /*
    Black piece captured
  */

  return {
    capturedWhite,

    capturedBlack: [
      ...capturedBlack,
      piece,
    ],
  };
};