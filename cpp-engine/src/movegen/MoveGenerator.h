#pragma once

#include <vector>

#include "../board/Board.h"
#include "../board/Move.h"

class MoveGenerator {

public:

    static std::vector<Move> generateMoves(
        const Board& board
    );

private:

    static void generatePawnMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves
    );

    static void generateKnightMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves
    );

    static void generateBishopMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves
    );

    static void generateRookMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves
    );

    static void generateQueenMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves
    );

    static void generateKingMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves
    );

    static void generateSlidingMoves(
        const Board& board,
        int square,
        std::vector<Move>& moves,
        const std::vector<int>& directions
    );
};