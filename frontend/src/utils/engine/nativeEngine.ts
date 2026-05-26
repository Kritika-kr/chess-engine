import {
  EngineRequest,
  EngineResponse,
} from "./protocol";

type BestMoveCallback = (
  move: string
) => void;

class NativeEngine {
  private worker: Worker;

  private ready = false;

  private onBestMove?: BestMoveCallback;

  constructor() {
    this.worker = new Worker(
      new URL("./engineWorker.ts", import.meta.url),
      {
        type: "module",
      }
    );

    this.worker.onmessage = (
      event: MessageEvent<EngineResponse>
    ) => {
      const data = event.data;

      console.log(
        "WORKER RESPONSE:",
        data
      );

      switch (data.type) {
        case "READY":
          this.ready = true;

          console.log(
            "NATIVE ENGINE READY"
          );

          break;

        case "FEN_LOADED":
          console.log(
            "FEN SYNCHRONIZED"
          );

          break;

        case "EXPORTED_FEN":
          console.log(
            "NATIVE FEN:",
            data.fen
          );

          break;

        case "BEST_MOVE":
          console.log(
            "NATIVE BEST MOVE:",
            data.move
          );

          this.onBestMove?.(
            data.move
          );

          break;
      }
    };
  }

  public setBestMoveCallback(
    callback: BestMoveCallback
  ) {
    this.onBestMove = callback;
  }

  public isReady() {
    return this.ready;
  }

  public loadFEN(fen: string) {
    const request: EngineRequest = {
      type: "LOAD_FEN",
      fen,
    };

    this.worker.postMessage(request);
  }

  public exportFEN() {
    const request: EngineRequest = {
      type: "EXPORT_FEN",
    };

    this.worker.postMessage(request);
  }

  public findBestMove() {
    const request: EngineRequest = {
      type: "FIND_BEST_MOVE",
    };

    this.worker.postMessage(request);
  }
}

export const nativeEngine =
  typeof window !== "undefined"
    ? new NativeEngine()
    : null;