// src/hooks/useChess.ts

"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import {
  SquareData,
  Position,
  PieceColor,
  ChessPiece,
  GameStatus,
} from "@/types/chess";
import { playMoveSound }
from "@/utils/playMoveSound";

import { findBestMove }
from "@/utils/ai/findBestMove";

import {
  MoveRecord,
  CastlingRights,
} from "@/types/game";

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

import {
  generateMoveNotation,
  positionToNotation,
} from "@/utils/moveNotation";

const getInitialFEN = () =>
  generateFEN({
    board: cloneBoard(initialBoard),
    currentTurn: "white",
    castlingRights: {
      whiteKingSide: true,
      whiteQueenSide: true,
      blackKingSide: true,
      blackQueenSide: true,
    },
    enPassantTarget: null,
    halfMoveClock: 0,
    fullMoveNumber: 1,
  });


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

  /*
    =========================
    GAME STATUS
    =========================
  */
const [isBoardFlipped, setIsBoardFlipped] =
  useState(false);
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
  ENGINE
*/

const [engineEnabled,
  setEngineEnabled] =
  useState(true);

const [engineThinking,
  setEngineThinking] =
  useState(false);

const [engineDepth,
  setEngineDepth] =
  useState(2);

const [engineEvaluation,
  setEngineEvaluation] =
  useState(0);

const [bestMoveText,
  setBestMoveText] =
  useState("");

const [searchedNodes,
  setSearchedNodes] =
  useState(0);

/*
  AI SIDE
*/

const [aiColor,
  setAiColor] =
  useState<"white" | "black">(
    "black"
  );

const [autoEngineSuppressed,
  setAutoEngineSuppressed] =
  useState(false);

const engineJobIdRef =
  useRef(0);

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
    useState<string>(getInitialFEN);

  const isGameStarted =
    moveHistory.length > 0;

  const isAiTurn =
    engineEnabled &&
    currentTurn === aiColor;

  const cancelPendingEngineJob =
    useCallback(() => {
      engineJobIdRef.current += 1;
      setEngineThinking(false);
    }, []);

  const clearEngineAnalysis =
    useCallback(() => {
      setEngineEvaluation(0);
      setBestMoveText("");
      setSearchedNodes(0);
    }, []);

  const formatEngineMove = useCallback((
    move: {
      from: Position;
      to: Position;
      notation?: string;
    }
  ) => {
    return (
      move.notation ??
      `${positionToNotation(
        move.from
      )}-${positionToNotation(move.to)}`
    );
  }, []);

  const setEngineEnabledCommand =
    useCallback(
      (enabled: boolean) => {
        if (isGameStarted) {
          return;
        }

        cancelPendingEngineJob();
        clearEngineAnalysis();
        setAutoEngineSuppressed(false);
        setEngineEnabled(enabled);
      },
      [
        cancelPendingEngineJob,
        clearEngineAnalysis,
        isGameStarted,
      ]
    );

  const setEngineDepthCommand =
    useCallback(
      (depth: number) => {
        if (isGameStarted) {
          return;
        }

        cancelPendingEngineJob();
        clearEngineAnalysis();
        setAutoEngineSuppressed(false);
        setEngineDepth(depth);
      },
      [
        cancelPendingEngineJob,
        clearEngineAnalysis,
        isGameStarted,
      ]
    );

  const setAiColorCommand =
    useCallback(
      (color: "white" | "black") => {
        if (isGameStarted) {
          return;
        }

        cancelPendingEngineJob();
        clearEngineAnalysis();
        setAutoEngineSuppressed(false);
        setAiColor(color);
      },
      [
        cancelPendingEngineJob,
        clearEngineAnalysis,
        isGameStarted,
      ]
    );

  const toggleBoardFlipped =
    useCallback(() => {
      if (isGameStarted) {
        return;
      }

      setIsBoardFlipped(
        (flipped) => !flipped
      );
    }, [isGameStarted]);

  /*
    =========================
    AI ENGINE
    =========================
  */


  /*
    =========================
    CLEAR SELECTION
    =========================
  */

  const clearSelection = useCallback(() => {
    setSelectedSquare(null);

    setPossibleMoves([]);
  }, []);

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

    const nextGameStatus =
      evaluateGameStatus(
        newBoard,
        currentTurn,
        castlingRights,
        enPassantTarget
      );

    const fen = generateFEN({
      board: newBoard,
      currentTurn,
      castlingRights,
      enPassantTarget,
      halfMoveClock,
      fullMoveNumber,
    });

    const promotionSymbol: Record<
      PromotionPiece,
      string
    > = {
      queen: "Q",
      rook: "R",
      bishop: "B",
      knight: "N",
    };

    setMoveHistory((prev) => {
      const lastMove =
        prev[prev.length - 1];

      if (!lastMove) {
        return prev;
      }

      const nextHistory =
        prev.slice(0, -1);

      return [
        ...nextHistory,
        {
          ...lastMove,
          boardAfter:
            cloneBoard(newBoard),
          notation:
            lastMove.notation?.replace(
              /=Q/,
              `=${promotionSymbol[promoteTo]}`
            ) ?? "",
        },
      ];
    });

    setLastMove((prev) =>
      prev
        ? {
            ...prev,
            boardAfter:
              cloneBoard(newBoard),
            notation:
              prev.notation?.replace(
                /=Q/,
                `=${promotionSymbol[promoteTo]}`
              ) ?? "",
          }
        : prev
    );

    setGameStatus(nextGameStatus);

    setCurrentFEN(fen);

    setBoard(newBoard);

    setPromotionSquare(null);

    setPromotionColor(null);
  };

  /*
    =========================
    EXECUTE MOVE
    =========================
  */

  const executeMove = useCallback((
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

    let capturedPiece =
      newBoard[to.row][to.col].piece;

    const isEnPassantCapture =
      movingPiece.type === "pawn" &&
      enPassantTarget &&
      to.row === enPassantTarget.row &&
      to.col === enPassantTarget.col &&
      !capturedPiece &&
      from.col !== to.col;

    if (isEnPassantCapture) {
      const capturedPawnRow =
        movingPiece.color === "white"
          ? to.row + 1
          : to.row - 1;

      capturedPiece =
        newBoard[capturedPawnRow][
          to.col
        ].piece;
    }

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
        aiColor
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
        from,
        capturedPiece,
        to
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

/*else if (
  nextGameStatus ===
  "check"
) {
  playMoveSound("checkmate");
}
  */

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

        halfMoveClockBefore:
          halfMoveClock,

        fullMoveNumberBefore:
          fullMoveNumber,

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

    clearSelection();
  }, [
    aiColor,
    board,
    capturedBlack,
    capturedWhite,
    castlingRights,
    clearSelection,
    currentTurn,
    enPassantTarget,
    fullMoveNumber,
    halfMoveClock,
    moveHistory.length,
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
     engineThinking ||
     promotionColor ||
     isAiTurn
   ) return;

    if (
      gameStatus === "checkmate" ||
      gameStatus === "stalemate"
    ) {
      return;
    }

    /*
      AI LOCK
    */

    if (engineThinking) {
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
      )
       {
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

    setAutoEngineSuppressed(false);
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

    cancelPendingEngineJob();

    /*
      HUMAN VS AI:
      UNDO BOTH MOVES
    */

    const movesToUndo =
      engineEnabled ? 2 : 1;

    const targetIndex = Math.max(
      moveHistory.length -
      movesToUndo,
      0
    );

    const targetMove =
      moveHistory[targetIndex];

    setAutoEngineSuppressed(
      targetIndex === 0
    );

    clearEngineAnalysis();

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

    setHalfMoveClock(
      targetMove.halfMoveClockBefore ??
        0
    );

    setFullMoveNumber(
      targetMove.fullMoveNumberBefore ??
        1
    );

    setMoveHistory((prev) =>
      prev.slice(0, targetIndex)
    );

    const remainingHistory =
      moveHistory.slice(0, targetIndex);

    const nextCapturedWhite:
      ChessPiece[] = [];

    const nextCapturedBlack:
      ChessPiece[] = [];

    for (const move of remainingHistory) {
      if (!move.capturedPiece) {
        continue;
      }

      if (
        move.capturedPiece.color ===
        "white"
      ) {
        nextCapturedWhite.push(
          move.capturedPiece
        );
      } else {
        nextCapturedBlack.push(
          move.capturedPiece
        );
      }
    }

    setCapturedWhite(
      nextCapturedWhite
    );

    setCapturedBlack(
      nextCapturedBlack
    );

    setLastMove(
      targetIndex > 0
        ? moveHistory[
            targetIndex - 1
          ]
        : null
    );

    const restoredBoard =
      cloneBoard(
        targetMove.boardBefore
      );

    const restoredTurn =
      targetIndex % 2 === 0
        ? "white"
        : "black";

    const restoredStatus =
      evaluateGameStatus(
        restoredBoard,
        restoredTurn,
        targetMove.castlingRightsBefore,
        targetMove.enPassantBefore
      );

    setGameStatus(restoredStatus);

    setCurrentFEN(
      generateFEN({
        board: restoredBoard,
        currentTurn:
          restoredTurn,
        castlingRights:
          targetMove.castlingRightsBefore,
        enPassantTarget:
          targetMove.enPassantBefore,
        halfMoveClock:
          targetMove.halfMoveClockBefore ??
          0,
        fullMoveNumber:
          targetMove.fullMoveNumberBefore ??
          1,
      })
    );

    clearSelection();
  };

  const resetGame = () => {
    cancelPendingEngineJob();

    const startingBoard =
      cloneBoard(initialBoard);

    setBoard(startingBoard);
    setSelectedSquare(null);
    setPossibleMoves([]);
    setCurrentTurn("white");
    setGameStatus("ongoing");
    setMoveHistory([]);
    setLastMove(null);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setCastlingRights({
      whiteKingSide: true,
      whiteQueenSide: true,
      blackKingSide: true,
      blackQueenSide: true,
    });
    setEnPassantTarget(null);
    setPromotionSquare(null);
    setPromotionColor(null);
    setCheckedKingPosition(null);
    setHalfMoveClock(0);
    setFullMoveNumber(1);
    setCurrentFEN(getInitialFEN());
    setAutoEngineSuppressed(true);
    clearEngineAnalysis();
  };

  /*
    =========================
    RETURN API
    =========================
  */
/*
  =========================
  AUTO ENGINE MOVE
  =========================
*/

useEffect(() => {

  if (
    !engineEnabled ||
    engineThinking ||
    autoEngineSuppressed ||
    promotionColor ||
    currentTurn !== aiColor ||
    gameStatus === "checkmate" ||
    gameStatus === "stalemate"
  ) {
    return;
  }

  /*
    AI TURN
  */

  const engineJobId =
    engineJobIdRef.current + 1;

  engineJobIdRef.current =
    engineJobId;

  const timer = setTimeout(() => {
    if (
      engineJobId !==
      engineJobIdRef.current ||
      !engineEnabled ||
      autoEngineSuppressed ||
      promotionColor ||
      currentTurn !== aiColor ||
      (
        [
          "checkmate",
          "stalemate",
        ] as GameStatus[]
      ).includes(gameStatus)
    ) {
      return;
    }

    setEngineThinking(true);

    const result =
      findBestMove(
        board,

        aiColor,

        engineDepth,

        castlingRights,

        enPassantTarget
      );

    if (
      engineJobId !==
      engineJobIdRef.current
    ) {
      setEngineThinking(false);
      return;
    }

    if (result.move) {
      executeMove(
        result.move.from,
        result.move.to
      );

      setEngineEvaluation(
        result.evaluation
      );

      setBestMoveText(
        formatEngineMove(
          result.move
        )
      );

      setSearchedNodes(
        result.nodes
      );
    } else {
      clearEngineAnalysis();
    }

    setEngineThinking(false);
  }, 400);

  return () => {
    clearTimeout(timer);

    if (
      engineJobIdRef.current ===
      engineJobId
    ) {
      engineJobIdRef.current += 1;
    }
  };

}, [
  currentTurn,
  aiColor,
  engineEnabled,
  engineThinking,
  autoEngineSuppressed,
  engineDepth,
  gameStatus,
  promotionColor,
  board,
  castlingRights,
  enPassantTarget,
  executeMove,
  formatEngineMove,
  clearEngineAnalysis,
]);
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

    isGameStarted,

    isAiTurn,

    setEngineEnabled:
      setEngineEnabledCommand,

    resetGame,

    engineDepth,
handleSquareClick,
    setEngineDepth:
      setEngineDepthCommand,

    bestMoveText,

    handlePromotion,
    isBoardFlipped,
toggleBoardFlipped,
engineThinking,

engineEvaluation,
aiColor,
setAiColor:
  setAiColorCommand,



searchedNodes,

engineEnabled,

    undoMove,
  };
};
