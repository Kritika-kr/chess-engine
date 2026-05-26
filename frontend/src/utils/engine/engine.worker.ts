/// <reference lib="webworker" />



import {
  EngineRequest,
  EngineResponse,
} from "./protocol";

let engine: any = null;

const initialize = async () => {
  let engine: any = null;

  const response: EngineResponse = {
    type: "READY",
  };

  postMessage(response);
};

initialize();

self.onmessage = async (
  event: MessageEvent<EngineRequest>
) => {
  if (!engine) return;

  const data = event.data;

  switch (data.type) {
    case "LOAD_FEN": {
      engine.loadFEN(data.fen);

      const response: EngineResponse = {
        type: "FEN_LOADED",
      };

      postMessage(response);

      break;
    }

    case "EXPORT_FEN": {
      const fen = engine.exportFEN();

      const response: EngineResponse = {
        type: "EXPORTED_FEN",
        fen,
      };

      postMessage(response);

      break;
    }

    case "FIND_BEST_MOVE": {
      const move = engine.nativeBestMove();

      const response: EngineResponse = {
        type: "BEST_MOVE",
        move,
      };

      postMessage(response);

      break;
    }
  }
};