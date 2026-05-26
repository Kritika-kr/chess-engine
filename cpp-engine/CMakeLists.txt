cmake_minimum_required(VERSION 3.13)

project(engine)

set(CMAKE_CXX_STANDARD 17)

add_executable(engine

    src/bindings.cpp

    src/board/Board.cpp
    src/board/Move.cpp

    src/movegen/MoveGenerator.cpp

    src/evaluation/Evaluation.cpp

    src/engine/Search.cpp
)

set_target_properties(engine PROPERTIES
    OUTPUT_NAME "engine"
)

target_compile_options(engine PRIVATE
    -O3
)

target_link_options(engine PRIVATE

    --bind

    -sEXPORT_ES6=1

    -sMODULARIZE=1

    -sENVIRONMENT=web,worker

    -sALLOW_MEMORY_GROWTH=1

    -sEXPORTED_RUNTIME_METHODS=['ccall','cwrap']

    -o "${CMAKE_CURRENT_SOURCE_DIR}/../frontend/public/wasm/engine.js"
)