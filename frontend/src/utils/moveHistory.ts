import {
  Position,
  ChessPiece,
  SquareData,
} from "@/types/chess";

import {
  MoveRecord,
  CastlingRights,
} from "@/types/game";

/*
  =========================
  CREATE MOVE RECORD PARAMS
  =========================
*/

interface CreateMoveRecordParams {
  moveNumber: number;

  from: Position;

  to: Position;

  movedPiece: ChessPiece;

  capturedPiece?: ChessPiece | null;

  boardBefore: SquareData[][];

  boardAfter: SquareData[][];

  castlingRightsBefore: CastlingRights;

  enPassantBefore:
    | Position
    | null;

  halfMoveClockBefore?: number;

  fullMoveNumberBefore?: number;

  wasCastle?: boolean;

  wasEnPassant?: boolean;

  wasPromotion?: boolean;

  notation?: string;
}

/*
  =========================
  CREATE MOVE RECORD
  =========================
*/

export const createMoveRecord = ({
  moveNumber,

  from,

  to,

  movedPiece,

  capturedPiece = null,

  boardBefore,

  boardAfter,

  castlingRightsBefore,

  enPassantBefore,

  halfMoveClockBefore,

  fullMoveNumberBefore,

  wasCastle = false,

  wasEnPassant = false,

  wasPromotion = false,

  notation = "",
}: CreateMoveRecordParams): MoveRecord => {
  return {
    moveNumber,

    from,

    to,

    movedPiece,

    capturedPiece,

    boardBefore,

    boardAfter,

    castlingRightsBefore,

    enPassantBefore,

    halfMoveClockBefore,

    fullMoveNumberBefore,

    wasCastle,

    wasEnPassant,

    wasPromotion,

    notation,
  };
};
