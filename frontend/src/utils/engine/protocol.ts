export type EngineRequest =
  | {
      type: "LOAD_FEN";
      fen: string;
    }
  | {
      type: "EXPORT_FEN";
    }
  | {
      type: "FIND_BEST_MOVE";
    };

export type EngineResponse =
  | {
      type: "READY";
    }
  | {
      type: "FEN_LOADED";
    }
  | {
      type: "EXPORTED_FEN";
      fen: string;
    }
  | {
      type: "BEST_MOVE";
      move: string;
    };