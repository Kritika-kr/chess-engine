import {
  Position,
  ChessPiece,
  SquareData,
} from "@/types/chess";

import {
  MoveRecord,
  CastlingRights,
} from "@/types/game";

interface CreateMoveRecordParams {
  moveNumber: number;

  from: Position;

  to: Position;

  movedPiece: ChessPiece;

  capturedPiece?: ChessPiece | null;

  boardBefore: SquareData[][];

  boardAfter: SquareData[][];

  castlingRightsBefore: CastlingRights;

  enPassantBefore: Position | null;

  wasCastle?: boolean;

  wasEnPassant?: boolean;

  wasPromotion?: boolean;

  notation?: string;
}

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

    wasCastle,

    wasEnPassant,

    wasPromotion,

    notation,
  };
};