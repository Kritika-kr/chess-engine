"use client";

import {
  useEffect,
  useRef,
} from "react";

export const useEngineWorker =
  () => {

    const workerRef =
      useRef<Worker | null>(
        null
      );

    useEffect(() => {

      workerRef.current =
        new Worker(
          new URL(
  "../utils/engine/engineWorker.ts",
  import.meta.url
)
        );

      return () => {

        workerRef.current?.terminate();
      };

    }, []);

    const getBestMove =
      (
        depth: number
      ): Promise<string> => {

        return new Promise(
          (resolve, reject) => {

            if (
              !workerRef.current
            ) {

              reject(
                "Worker not initialized"
              );

              return;
            }

            workerRef.current.postMessage({
              type:
                "FIND_BEST_MOVE",
              payload: {
                depth,
              },
            });

            workerRef.current.onmessage =
              (event) => {

                const {
                  type,
                  payload,
                } = event.data;

                switch (type) {

                  case "BEST_MOVE":

                    resolve(
                      payload
                    );

                    break;

                  case "ENGINE_ERROR":

                    reject(
                      payload
                    );

                    break;
                }
              };
          }
        );
      };

    return {
      getBestMove,
    };
  };