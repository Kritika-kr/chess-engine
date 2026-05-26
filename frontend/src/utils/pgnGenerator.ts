import { MoveRecord } from "@/types/game";

/*
  =========================
  GENERATE PGN
  =========================
*/

export const generatePGN = (
  moveHistory: MoveRecord[]
): string => {
  /*
    =========================
    EMPTY GAME
    =========================
  */

  if (moveHistory.length === 0) {
    return "";
  }

  const pgnMoves: string[] = [];

  /*
    =========================
    BUILD MOVE PAIRS
    =========================
  */

  for (
    let i = 0;
    i < moveHistory.length;
    i += 2
  ) {
    /*
      =========================
      MOVE NUMBER
      =========================
    */

    const moveNumber =
      Math.floor(i / 2) + 1;

    /*
      =========================
      WHITE MOVE
      =========================
    */

    const whiteMove =
      moveHistory[i];

    /*
      =========================
      BLACK MOVE
      =========================
    */

    const blackMove =
      moveHistory[i + 1];

    /*
      =========================
      BUILD PGN LINE
      =========================
    */

    let moveText =
      `${moveNumber}. `;

    /*
      WHITE
    */

    moveText +=
      whiteMove.notation || "";

    /*
      BLACK
    */

    if (blackMove) {
      moveText += ` ${
        blackMove.notation || ""
      }`;
    }

    pgnMoves.push(moveText);
  }

  /*
    =========================
    FINAL PGN
    =========================
  */

  return pgnMoves.join("\n");
};