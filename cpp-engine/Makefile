CXX = em++
CXXFLAGS = -O3 --bind -s MODULARIZE=1 -s EXPORT_ES6=1

SRC = \
	engine.cpp \
	board.cpp \
	search.cpp

OUT_DIR = ../frontend/src/utils/engine/wasm

all:
	$(CXX) $(SRC) $(CXXFLAGS) \
	-s ENVIRONMENT=web,worker \
	-s ALLOW_MEMORY_GROWTH=1 \
	-o $(OUT_DIR)/engine.js