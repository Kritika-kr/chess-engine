#include <emscripten/bind.h>

#include <string>
#include <iostream>

#include "engine/Search.h"

using namespace emscripten;

std::string getBestMove(std::string fen) {

    std::cout << "\n========================\n";
    std::cout << "NATIVE ENGINE REQUEST\n";
    std::cout << "FEN: " << fen << std::endl;
    std::cout << "========================\n";

    std::string bestMove =
        Search::findBestMove(fen);

    std::cout
        << "BEST MOVE RETURNED: "
        << bestMove
        << std::endl;

    return bestMove;
}



std::string ping() {
    return "Native Engine Connected";
}



EMSCRIPTEN_BINDINGS(chess_engine) {

    function(
        "getBestMove",
        &getBestMove
    );

    function(
        "ping",
        &ping
    );
}