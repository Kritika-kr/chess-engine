#include "Evaluation.h"

int Evaluation::evaluate(const Board& board) {

    int score = 0;

    for (int i = 0; i < 64; i++) {

        Piece piece = board.squares[i];

        switch (piece) {

            case WP: score += 100; break;
            case WN: score += 320; break;
            case WB: score += 330; break;
            case WR: score += 500; break;
            case WQ: score += 900; break;

            case BP: score -= 100; break;
            case BN: score -= 320; break;
            case BB: score -= 330; break;
            case BR: score -= 500; break;
            case BQ: score -= 900; break;

            default:
                break;
        }
    }

    return score;
}