#include "Board.h"

#include <sstream>
#include <iostream>

Board::Board() {
    for (int i = 0; i < 64; i++) {
        squares[i] = EMPTY;
    }

    enPassantSquare = -1;

    whiteKingsideCastle = false;
    whiteQueensideCastle = false;
    blackKingsideCastle = false;
    blackQueensideCastle = false;
}

Piece Board::getPiece(int square) const {
    return squares[square];
}

void Board::loadFEN(const std::string& fen) {

    for (int i = 0; i < 64; i++) {
        squares[i] = EMPTY;
    }

    std::stringstream ss(fen);

    std::string boardPart;
    std::string sidePart;
    std::string castlePart;
    std::string epPart;

    ss >> boardPart >> sidePart >> castlePart >> epPart;

    int square = 0;

    for (char c : boardPart) {

        if (c == '/') {
            continue;
        }

        if (isdigit(c)) {
            square += c - '0';
            continue;
        }

        switch (c) {
            case 'P': squares[square] = WP; break;
            case 'N': squares[square] = WN; break;
            case 'B': squares[square] = WB; break;
            case 'R': squares[square] = WR; break;
            case 'Q': squares[square] = WQ; break;
            case 'K': squares[square] = WK; break;

            case 'p': squares[square] = BP; break;
            case 'n': squares[square] = BN; break;
            case 'b': squares[square] = BB; break;
            case 'r': squares[square] = BR; break;
            case 'q': squares[square] = BQ; break;
            case 'k': squares[square] = BK; break;
        }

        square++;
    }

    sideToMove =
        (sidePart == "w")
            ? WHITE
            : BLACK;

    whiteKingsideCastle = castlePart.find('K') != std::string::npos;
    whiteQueensideCastle = castlePart.find('Q') != std::string::npos;
    blackKingsideCastle = castlePart.find('k') != std::string::npos;
    blackQueensideCastle = castlePart.find('q') != std::string::npos;

    std::cout << "FEN LOADED SUCCESSFULLY\n";
}