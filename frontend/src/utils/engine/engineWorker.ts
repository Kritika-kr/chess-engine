/// <reference lib="webworker" />

let engine: any = null;

/*
========================================
INITIALIZE NATIVE WASM ENGINE
========================================
*/

const initializeEngine = async () => {

  try {

    /*
    ========================================
    DYNAMICALLY LOAD WASM MODULE
    ========================================
    */

    const wasmModule = await new Function(
      "return import('/wasm/engine.js')"
    )();

    engine = await wasmModule.default();

    console.log(
      "NATIVE ENGINE INITIALIZED"
    );

    if (engine.ping) {

      console.log(
        engine.ping()
      );
    }

  } catch (error) {

    console.error(
      "ENGINE INIT FAILED:",
      error
    );
  }
};

initializeEngine();

/*
========================================
WORKER MESSAGE HANDLER
========================================
*/

self.onmessage = async (
  event: MessageEvent
) => {

  const { type, fen } = event.data;

  if (!engine) {

    console.warn(
      "ENGINE NOT READY"
    );

    return;
  }

  switch (type) {

    /*
    ========================================
    GET BEST MOVE
    ========================================
    */

    case "GET_BEST_MOVE": {

      try {

        console.log(
          "NATIVE FEN:",
          fen
        );

        const move =
          engine.getBestMove(fen);

        console.log(
          "NATIVE BEST MOVE:",
          move
        );

        self.postMessage({
          type: "BEST_MOVE",
          move,
        });

      } catch (error) {

        console.error(
          "SEARCH FAILED:",
          error
        );
      }

      break;
    }

    default:
      break;
  }
};