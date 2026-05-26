#pragma once

#include <string>

struct Move {
    int from;
    int to;

    bool isCapture = false;
    bool isPromotion = false;
    bool isCastle = false;
    bool isEnPassant = false;

    char promotionPiece = 'q';

    Move(int f, int t)
        : from(f), to(t) {}

    std::string toUCI() const;
};