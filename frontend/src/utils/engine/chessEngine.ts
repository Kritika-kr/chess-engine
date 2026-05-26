let engineInstance: any = null;

const loadScript = (
  src: string
) => {
  return new Promise<void>(
    (resolve, reject) => {
      const existing =
        document.querySelector(
          `script[src="${src}"]`
        );

      if (existing) {
        resolve();
        return;
      }

      const script =
        document.createElement(
          "script"
        );

      script.src = src;

      script.async = true;

      script.onload = () => {
        console.log(
          "engine.js loaded"
        );

        resolve();
      };

      script.onerror = () => {
        reject(
          new Error(
            "Failed to load engine.js"
          )
        );
      };

      document.body.appendChild(
        script
      );
    }
  );
};

export const initializeEngine =
  async () => {
    if (engineInstance)
      return engineInstance;

    console.log(
      "Loading WASM runtime..."
    );

    

    const ModuleFactory = (
      window as any
    ).Module;

    console.log(
      "ModuleFactory:",
      ModuleFactory
    );

    if (!ModuleFactory) {
      throw new Error(
        "Module factory missing"
      );
    }

    engineInstance =
      await ModuleFactory();

    console.log(
      "WASM Engine Loaded"
    );

    return engineInstance;
  };

export const findBestMove =
  async (depth: number) => {

    try {

      const engine =
        await initializeEngine();

      const move =
        engine.ccall(
          "findBestMove",
          "string",
          ["number"],
          [depth]
        );

      console.log(
        "BEST MOVE:",
        move
      );

      return move;

    } catch (error) {

      console.error(
        "WASM ERROR:",
        error
      );

      return null;
    }
  };