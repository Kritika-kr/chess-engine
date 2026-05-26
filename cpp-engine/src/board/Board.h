#pragma once

#include <string>
#include "Piece.h"

class Board {
public:

    Piece squares[64];

    Color sideToMove;

    bool whiteKingsideCastle;
    bool whiteQueensideCastle;
    bool blackKingsideCastle;
    bool blackQueensideCastle;

    int enPassantSquare;

    Board();

    void loadFEN(const std::string& fen);

    Piece getPiece(int square) const;
};