#include "Search.h"

#include "../board/Board.h"
#include "../movegen/MoveGenerator.h"
#include "../evaluation/Evaluation.h"

#include <iostream>

std::string Search::findBestMove(
    const std::string& fen
) {

    Board board;

    board.loadFEN(fen);

    auto moves =
        MoveGenerator::generateMoves(board);

    if (moves.empty()) {
        return "0000";
    }

    Move bestMove = moves[0];

    int bestScore =
        Evaluation::evaluate(board);

    std::cout
        << "POSITION SCORE: "
        << bestScore
        << std::endl;

    std::cout
        << "BEST MOVE: "
        << bestMove.toUCI()
        << std::endl;

    return "a1a2";
}