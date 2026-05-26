// src/hooks/useChess.ts

"use client";

import {
  useState,
  useEffect,
} from "react";
import { boardToFEN } from "@/utils/chess/fen";

import { nativeEngine } from "@/utils/engine/nativeEngine";

import {
  SquareData,
  Position,
  PieceColor,
  ChessPiece,
  GameStatus,
} from "@/types/chess";

import {
  MoveRecord,
  CastlingRights,
} from "@/types/game";
import { playMoveSound }
from "@/utils/playMoveSound";

import { initialBoard } from "@/data/initialBoard";

import { cloneBoard } from "@/utils/chessHelpers";

import { generateLegalMoves } from "@/utils/legalMoveGenerator";

import { createMoveRecord } from "@/utils/moveHistory";

import { addCapturedPiece } from "@/utils/captureHelpers";

import { evaluateGameStatus } from "@/utils/gameStatus";

import {
  performCastle,
  updateCastlingRights,
} from "@/utils/castling";

import {
  getEnPassantTarget,
  performEnPassant,
} from "@/utils/enPassant";

import {
  isPromotionSquare,
  promotePawn,
  PromotionPiece,
} from "@/utils/promotion";

import { generateFEN } from "@/utils/fenGenerator";

import { generateMoveNotation } from "@/utils/moveNotation";

import { findBestMove }
from "@/utils/ai/findBestMove";

import { ENGINE_DEPTH }
from "@/constants/engine";

export const useChess = () => {
  /*
    =========================
    BOARD STATE
    =========================
  */

  const [board, setBoard] =
    useState<SquareData[][]>(
      cloneBoard(initialBoard)
    );

  /*
    =========================
    SELECTED SQUARE
    =========================
  */

  const [selectedSquare, setSelectedSquare] =
    useState<Position | null>(null);

  /*
    =========================
    POSSIBLE MOVES
    =========================
  */

  const [possibleMoves, setPossibleMoves] =
    useState<Position[]>([]);

  /*
    =========================
    TURN
    =========================
  */

  const [currentTurn, setCurrentTurn] =
    useState<PieceColor>("white");

     useEffect(() => {
  nativeEngine?.setBestMoveCallback(
    (move) => {
      setBestMove(move);
    }
  );
}, []);


  /*
    =========================
    GAME STATUS
    =========================
  */

  const [gameStatus, setGameStatus] =
    useState<GameStatus>("ongoing");

  /*
    =========================
    MOVE HISTORY
    =========================
  */

  const [moveHistory, setMoveHistory] =
    useState<MoveRecord[]>([]);

  /*
    =========================
    LAST MOVE
    =========================
  */

  const [lastMove, setLastMove] =
    useState<MoveRecord | null>(null);

  /*
    =========================
    CAPTURED PIECES
    =========================
  */

  const [capturedWhite, setCapturedWhite] =
    useState<ChessPiece[]>([]);

  const [capturedBlack, setCapturedBlack] =
    useState<ChessPiece[]>([]);

  /*
    =========================
    CASTLING RIGHTS
    =========================
  */

  const [castlingRights, setCastlingRights] =
    useState<CastlingRights>({
      whiteKingSide: true,
      whiteQueenSide: true,
      blackKingSide: true,
      blackQueenSide: true,
    });

  /*
    =========================
    EN PASSANT TARGET
    =========================
  */

  const [enPassantTarget, setEnPassantTarget] =
    useState<Position | null>(null);

  /*
    =========================
    PROMOTION
    =========================
  */

  const [promotionSquare, setPromotionSquare] =
    useState<Position | null>(null);

  const [promotionColor, setPromotionColor] =
    useState<PieceColor | null>(null);

  /*
    =========================
    CHECK HIGHLIGHT
    =========================
  */

  const [
    checkedKingPosition,
    setCheckedKingPosition,
  ] = useState<Position | null>(null);

  /*
    =========================
    MOVE COUNTERS
    =========================
  */

  const [halfMoveClock, setHalfMoveClock] =
    useState<number>(0);

  const [fullMoveNumber, setFullMoveNumber] =
    useState<number>(1);

  /*
    =========================
    FEN
    =========================
  */

  const [currentFEN, setCurrentFEN] =
    useState<string>("");

  /*
    =========================
    AI ENGINE
    =========================
  */

  const [aiEnabled, setAiEnabled] =
    useState(true);

  const [aiThinking, setAiThinking] =
    useState(false);
    const [bestMove, setBestMove] =
  useState("--");

  const [difficulty, setDifficulty] =
    useState<
      "easy" | "medium" | "hard"
    >("medium");

  const [engineEval, setEngineEval] =
    useState(0);

  const [bestMoveText, setBestMoveText] =
    useState("");

  /*
    =========================
    CLEAR SELECTION
    =========================
  */

  const clearSelection = () => {
    setSelectedSquare(null);

    setPossibleMoves([]);
  };

  /*
    =========================
    SELECT PIECE
    =========================
  */

  const selectPiece = (
    
    
    position: Position
  ) => {
    const clickedSquare =
      board[position.row][position.col];

    if (!clickedSquare.piece) {
      return;
    }

    if (
      clickedSquare.piece.color !==
      currentTurn
    ) {
      return;
    }
    playMoveSound("select");

    const legalMoves =
      generateLegalMoves(
        board,
        position,
        currentTurn,
        castlingRights,
        enPassantTarget
      );

    setSelectedSquare(position);

    setPossibleMoves(legalMoves);
    
  };

  /*
    =========================
    HANDLE PROMOTION
    =========================
  */

  const handlePromotion = (
    promoteTo: PromotionPiece
  ) => {
    if (!promotionSquare) {
      return;
    }

    const newBoard =
      cloneBoard(board);

    promotePawn(
      newBoard,
      promotionSquare,
      promoteTo
    );

    setBoard(newBoard);

    setPromotionSquare(null);

    setPromotionColor(null);
  };

  /*
    =========================
    EXECUTE MOVE
    =========================
  */

  const executeMove = (
    from: Position,
    to: Position
  ) => {
    const newBoard = cloneBoard(board);

    const movingPiece =
      newBoard[from.row][from.col]
        .piece;

    if (!movingPiece) {
      return;
    }

    const capturedPiece =
      newBoard[to.row][to.col].piece;

    const previousBoard =
      cloneBoard(board);

    const previousCastlingRights = {
      ...castlingRights,
      
    };

    const previousEnPassant =
      enPassantTarget;

    let wasCastle = false;

    let wasEnPassant = false;

    let wasPromotion = false;
    
    

    /*
      CASTLING
    */

    const isCastleMove =
      movingPiece.type === "king" &&
      Math.abs(to.col - from.col) === 2;

    if (isCastleMove) {
      wasCastle = true;

      performCastle(
        newBoard,
        from,
        to
      );
    } else {
      newBoard[to.row][to.col].piece =
        movingPiece;

      newBoard[from.row][from.col].piece =
        null;
    }

    /*
      EN PASSANT
    */

    const enPassantResult =
      performEnPassant(
        newBoard,
        from,
        to,
        movingPiece,
        enPassantTarget
      );

    if (enPassantResult.wasEnPassant) {
      wasEnPassant = true;
    }

    /*
      PROMOTION
    */

    if (
      movingPiece.type === "pawn" &&
      isPromotionSquare(
        to,
        movingPiece.color
      )
    ) {
      wasPromotion = true;

      /*
        AI AUTO PROMOTES TO QUEEN
      */

      if (
        movingPiece.color ===
        "black"
      ) {
        promotePawn(
          newBoard,
          to,
          "queen"
        );
      } else {
        setPromotionSquare(to);

        setPromotionColor(
          movingPiece.color
        );
      }
    }

    /*
      CASTLING RIGHTS
    */

    const updatedCastlingRights =
      updateCastlingRights(
        castlingRights,
        movingPiece,
        from
      );

    setCastlingRights(
      updatedCastlingRights
    );

    /*
      EN PASSANT TARGET
    */

    const newEnPassantTarget =
      getEnPassantTarget(
        movingPiece,
        from,
        to
      );

    setEnPassantTarget(
      newEnPassantTarget
    );

    /*
      CAPTURE TRACKING
    */

    const updatedCaptures =
      addCapturedPiece(
        capturedPiece,
        capturedWhite,
        capturedBlack
      );

    setCapturedWhite(
      updatedCaptures.capturedWhite
    );

    setCapturedBlack(
      updatedCaptures.capturedBlack
    );

    /*
      NEXT TURN
    */

    const nextTurn: PieceColor =
      currentTurn === "white"
        ? "black"
        : "white";

    /*
      GAME STATUS
    */

    const nextGameStatus =
      evaluateGameStatus(
        newBoard,
        nextTurn,
        updatedCastlingRights,
        newEnPassantTarget
      );

    setGameStatus(nextGameStatus);
    if (
  nextGameStatus ===
  "checkmate"
) {
  playMoveSound(
    "checkmate"
  );
}

else if (
  nextGameStatus ===
  "check"
) {
  playMoveSound("check");
}

else if (capturedPiece) {
  playMoveSound(
    "capture"
  );
}

else {
  playMoveSound("move");
}

    /*
      CHECK HIGHLIGHT
    */

    if (nextGameStatus === "check") {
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
          const piece =
            newBoard[row][col]
              .piece;

          if (
            piece &&
            piece.type === "king" &&
            piece.color === nextTurn
          ) {
            setCheckedKingPosition({
              row,
              col,
            });
          }
        }
      }
    } else {
      setCheckedKingPosition(null);
    }

    /*
      NOTATION
    */

    const notation =
      generateMoveNotation({
        board,
        from,
        to,
        piece: movingPiece,
        capturedPiece,
        wasCastle,
        wasEnPassant,
        wasPromotion,
        gameStatus:
          nextGameStatus,
      });

    /*
      MOVE RECORD
    */

    const moveRecord =
      createMoveRecord({
        moveNumber:
          moveHistory.length + 1,

        from,

        to,

        movedPiece:
          movingPiece,

        capturedPiece,

        boardBefore:
          previousBoard,

        boardAfter:
          cloneBoard(newBoard),

        castlingRightsBefore:
          previousCastlingRights,

        enPassantBefore:
          previousEnPassant,

        wasCastle,

        wasEnPassant,

        wasPromotion,

        notation,
      });

    /*
      UPDATE HISTORY
    */

    setMoveHistory((prev) => [
      ...prev,
      moveRecord,
    ]);

    setLastMove(moveRecord);

    /*
      HALF MOVE
    */

    const isPawnMove =
      movingPiece.type === "pawn";

    const isCapture =
      capturedPiece !== null;

    const updatedHalfMove =
      isPawnMove || isCapture
        ? 0
        : halfMoveClock + 1;

    setHalfMoveClock(
      updatedHalfMove
    );

    /*
      FULL MOVE
    */

    const updatedFullMove =
      currentTurn === "black"
        ? fullMoveNumber + 1
        : fullMoveNumber;

    setFullMoveNumber(
      updatedFullMove
    );

    /*
      FEN
    */

    const fen = generateFEN({
      board: newBoard,
      currentTurn: nextTurn,
      castlingRights:
        updatedCastlingRights,
      enPassantTarget:
        newEnPassantTarget,
      halfMoveClock:
        updatedHalfMove,
      fullMoveNumber:
        updatedFullMove,
    });

    setCurrentFEN(fen);

    /*
      IMPORTANT:
      UPDATE TURN FIRST
    */

    setCurrentTurn(nextTurn);

setBoard(newBoard);

const currentFEN = boardToFEN(
  newBoard,
  nextTurn
);

console.log(
  "TS FEN:",
  currentFEN
);

nativeEngine?.loadFEN(
  currentFEN
);

nativeEngine?.exportFEN();

nativeEngine?.findBestMove();

clearSelection();
  };

  /*
    =========================
    AI MOVE
    =========================
  */
  useEffect(() => {
    if (!aiEnabled) {
      return;
    }

    if (currentTurn !== "black") {
      return;
    }

    if (
      gameStatus === "checkmate" ||
      gameStatus === "stalemate"
    ) {
      return;
    }

    if (aiThinking) {
      return;
    }

    setAiThinking(true);

    const timer = setTimeout(() => {
      const depth =
        ENGINE_DEPTH[difficulty];

      const result = findBestMove(
  board,

  "black",

  depth,

  castlingRights,

  enPassantTarget
);

      if (result.move) {
        executeMove(
          result.move.from,
          result.move.to
        );

        setEngineEval(
          result.score
        );

        setBestMoveText(
          result.move.notation ||
            ""
        );
      }

      setAiThinking(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [
    aiEnabled,
    currentTurn,
    difficulty,
    gameStatus,
  ]);

  /*
    =========================
    HANDLE CLICK
    =========================
  */

  const handleSquareClick = (
    position: Position
  ) => {
    /*
      GAME OVER
    */

    if (
      gameStatus === "checkmate" ||
      gameStatus === "stalemate"
    ) {
      return;
    }

    /*
      AI LOCK
    */

    if (aiThinking) {
      return;
    }

    const clickedSquare =
      board[position.row][position.col];

    /*
      FIRST SELECTION
    */

    if (!selectedSquare) {
      selectPiece(position);

      return;
    }

    /*
      SAME SQUARE
    */

    if (
      selectedSquare.row ===
        position.row &&
      selectedSquare.col ===
        position.col
    ) {
      clearSelection();

      return;
    }

    /*
      LEGAL MOVE
    */

    const isLegalMove =
      possibleMoves.some(
        (move) =>
          move.row ===
            position.row &&
          move.col ===
            position.col
      );

    /*
      ILLEGAL MOVE
    */

    if (!isLegalMove) {
      if (
        clickedSquare.piece &&
        clickedSquare.piece
          .color === currentTurn
      ) {
        selectPiece(position);

        return;
      }

      clearSelection();

      return;
    }

    /*
      EXECUTE
    */

    executeMove(
      selectedSquare,
      position
    );
  };

  const resetGame = () => {
  setBoard(initialBoard);

  setCurrentTurn("white");

  setMoveHistory([]);

  setCapturedWhite([]);

  setCapturedBlack([]);

  setSelectedSquare(null);

  setGameStatus("ongoing");

  setBestMove("--");

  setEngineEval(0);
};
  /*
    =========================
    UNDO
    =========================
  */

  const undoMove = () => {
    if (moveHistory.length === 0) {
      return;
    }

    /*
      HUMAN VS AI:
      UNDO BOTH MOVES
    */

    const movesToUndo =
      aiEnabled ? 2 : 1;

    const targetIndex =
      moveHistory.length -
      movesToUndo;

    if (targetIndex < 0) {
      return;
    }

    const targetMove =
      moveHistory[targetIndex];

    setBoard(
      cloneBoard(
        targetMove.boardBefore
      )
    );

    setCurrentTurn(
      targetIndex % 2 === 0
        ? "white"
        : "black"
    );

    setCastlingRights(
      targetMove.castlingRightsBefore
    );

    setEnPassantTarget(
      targetMove.enPassantBefore
    );

    setMoveHistory((prev) =>
      prev.slice(0, targetIndex)
    );

    setLastMove(
      targetIndex > 0
        ? moveHistory[
            targetIndex - 1
          ]
        : null
    );

    clearSelection();
  };

  /*
    =========================
    RETURN API
    =========================
  */

  return {
    board,

    selectedSquare,

    possibleMoves,

    currentTurn,

    gameStatus,

    moveHistory,

    capturedWhite,

    capturedBlack,

    lastMove,

    castlingRights,

    enPassantTarget,

    promotionSquare,

    promotionColor,

    checkedKingPosition,

    currentFEN,

    halfMoveClock,

    fullMoveNumber,
    
    resetGame,

    aiEnabled,

    setAiEnabled,

    aiThinking,

    difficulty,

    setDifficulty,

    engineEval,

    bestMoveText,
    bestMove,

    handleSquareClick,

    handlePromotion,

    undoMove,
  };
};