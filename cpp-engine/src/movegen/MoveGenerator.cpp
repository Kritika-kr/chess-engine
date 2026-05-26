#include "MoveGenerator.h"

#include <iostream>
#include <cmath>

static bool isWhite(Piece p) {
    return p >= WP && p <= WK;
}

static bool isBlack(Piece p) {
    return p >= BP && p <= BK;
}

static bool isFriendlyPiece(Piece a, Piece b) {

    if (a == EMPTY || b == EMPTY) {
        return false;
    }

    return
        (isWhite(a) && isWhite(b)) ||
        (isBlack(a) && isBlack(b));
}

static bool isEnemyPiece(Piece a, Piece b) {

    if (a == EMPTY || b == EMPTY) {
        return false;
    }

    return
        (isWhite(a) && isBlack(b)) ||
        (isBlack(a) && isWhite(b));
}

std::vector<Move> MoveGenerator::generateMoves(
    const Board& board
) {

    std::vector<Move> moves;

    for (int square = 0; square < 64; square++) {

        Piece piece = board.getPiece(square);

        if (piece == EMPTY) {
            continue;
        }

        if (
            board.sideToMove == WHITE &&
            !isWhite(piece)
        ) {
            continue;
        }

        if (
            board.sideToMove == BLACK &&
            !isBlack(piece)
        ) {
            continue;
        }

        switch (piece) {

            case WP:
            case BP:
                generatePawnMoves(
                    board,
                    square,
                    moves
                );
                break;

            case WN:
            case BN:
                generateKnightMoves(
                    board,
                    square,
                    moves
                );
                break;

            case WB:
            case BB:
                generateBishopMoves(
                    board,
                    square,
                    moves
                );
                break;

            case WR:
            case BR:
                generateRookMoves(
                    board,
                    square,
                    moves
                );
                break;

            case WQ:
            case BQ:
                generateQueenMoves(
                    board,
                    square,
                    moves
                );
                break;

            case WK:
            case BK:
                generateKingMoves(
                    board,
                    square,
                    moves
                );
                break;

            default:
                break;
        }
    }

    std::cout
        << "GENERATED MOVES: "
        << moves.size()
        << std::endl;

    return moves;
}

void MoveGenerator::generatePawnMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves
) {

    Piece piece = board.getPiece(square);

    int row = square / 8;
    int col = square % 8;

    int direction =
        (piece == WP)
            ? -1
            : 1;

    int startRow =
        (piece == WP)
            ? 6
            : 1;

    int promotionRow =
        (piece == WP)
            ? 0
            : 7;

    int oneStep = square + (direction * 8);

    if (
        oneStep >= 0 &&
        oneStep < 64 &&
        board.getPiece(oneStep) == EMPTY
    ) {

        Move move(square, oneStep);

        int targetRow = oneStep / 8;

        if (targetRow == promotionRow) {
            move.isPromotion = true;
            move.promotionPiece = 'q';
        }

        moves.push_back(move);

        if (row == startRow) {

            int twoStep =
                square + (direction * 16);

            if (
                twoStep >= 0 &&
                twoStep < 64 &&
                board.getPiece(twoStep) == EMPTY
            ) {
                moves.push_back(
                    Move(square, twoStep)
                );
            }
        }
    }

    int captureOffsets[2] = {
        direction * 8 - 1,
        direction * 8 + 1
    };

    for (int offset : captureOffsets) {

        int target = square + offset;

        if (target < 0 || target >= 64) {
            continue;
        }

        int targetCol = target % 8;

        if (std::abs(targetCol - col) != 1) {
            continue;
        }

        Piece targetPiece =
            board.getPiece(target);

        if (
            targetPiece != EMPTY &&
            isEnemyPiece(piece, targetPiece)
        ) {

            Move move(square, target);

            move.isCapture = true;

            int targetRow = target / 8;

            if (targetRow == promotionRow) {
                move.isPromotion = true;
                move.promotionPiece = 'q';
            }

            moves.push_back(move);
        }
    }
}

void MoveGenerator::generateKnightMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves
) {

    static const int offsets[8] = {
        -17, -15, -10, -6,
         6,  10,  15, 17
    };

    Piece piece = board.getPiece(square);

    int row = square / 8;
    int col = square % 8;

    for (int offset : offsets) {

        int target = square + offset;

        if (target < 0 || target >= 64) {
            continue;
        }

        int targetRow = target / 8;
        int targetCol = target % 8;

        int rowDiff =
            std::abs(row - targetRow);

        int colDiff =
            std::abs(col - targetCol);

        if (
            !(
                (rowDiff == 2 && colDiff == 1) ||
                (rowDiff == 1 && colDiff == 2)
            )
        ) {
            continue;
        }

        Piece targetPiece =
            board.getPiece(target);

        if (
            targetPiece != EMPTY &&
            isFriendlyPiece(piece, targetPiece)
        ) {
            continue;
        }

        Move move(square, target);

        if (
            targetPiece != EMPTY &&
            isEnemyPiece(piece, targetPiece)
        ) {
            move.isCapture = true;
        }

        moves.push_back(move);
    }
}

void MoveGenerator::generateSlidingMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves,
    const std::vector<int>& directions
) {

    Piece piece = board.getPiece(square);

    for (int direction : directions) {

        int current = square;

        while (true) {

            int row = current / 8;
            int col = current % 8;

            int target = current + direction;

            if (target < 0 || target >= 64) {
                break;
            }

            int targetRow = target / 8;
            int targetCol = target % 8;

            if (
                std::abs(targetCol - col) > 1 &&
                (
                    direction == -9 ||
                    direction == -7 ||
                    direction == 7 ||
                    direction == 9 ||
                    direction == -1 ||
                    direction == 1
                )
            ) {
                break;
            }

            Piece targetPiece =
                board.getPiece(target);

            if (
                targetPiece != EMPTY &&
                isFriendlyPiece(piece, targetPiece)
            ) {
                break;
            }

            Move move(square, target);

            if (
                targetPiece != EMPTY &&
                isEnemyPiece(piece, targetPiece)
            ) {
                move.isCapture = true;
                moves.push_back(move);
                break;
            }

            moves.push_back(move);

            current = target;
        }
    }
}

void MoveGenerator::generateBishopMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves
) {

    std::vector<int> directions = {
        -9, -7, 7, 9
    };

    generateSlidingMoves(
        board,
        square,
        moves,
        directions
    );
}

void MoveGenerator::generateRookMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves
) {

    std::vector<int> directions = {
        -8, 8, -1, 1
    };

    generateSlidingMoves(
        board,
        square,
        moves,
        directions
    );
}

void MoveGenerator::generateQueenMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves
) {

    std::vector<int> directions = {
        -8, 8,
        -1, 1,
        -9, -7,
         7, 9
    };

    generateSlidingMoves(
        board,
        square,
        moves,
        directions
    );
}

void MoveGenerator::generateKingMoves(
    const Board& board,
    int square,
    std::vector<Move>& moves
) {

    static const int offsets[8] = {
        -9, -8, -7,
        -1,  1,
         7,  8,  9
    };

    Piece piece = board.getPiece(square);

    int row = square / 8;
    int col = square % 8;

    for (int offset : offsets) {

        int target = square + offset;

        if (target < 0 || target >= 64) {
            continue;
        }

        int targetRow = target / 8;
        int targetCol = target % 8;

        if (
            std::abs(targetRow - row) > 1 ||
            std::abs(targetCol - col) > 1
        ) {
            continue;
        }

        Piece targetPiece =
            board.getPiece(target);

        if (
            targetPiece != EMPTY &&
            isFriendlyPiece(piece, targetPiece)
        ) {
            continue;
        }

        Move move(square, target);

        if (
            targetPiece != EMPTY &&
            isEnemyPiece(piece, targetPiece)
        ) {
            move.isCapture = true;
        }

        moves.push_back(move);
    }
}