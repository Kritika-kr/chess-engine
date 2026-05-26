"use client";

import {
  useEffect,
} from "react";

import ChessBoard from "@/components/chess/ChessBoard";

import {
  useEngineWorker,
} from "@/hooks/useEngineWorker";

export default function Home() {

  const {
    getBestMove,
  } = useEngineWorker();

  useEffect(() => {

    const testWorker =
      async () => {

        try {

          const move =
            await getBestMove(
              3
            );

          console.log(
            "WORKER BEST MOVE:",
            move
          );

        } catch (error) {

          console.error(
            "WORKER ERROR:",
            error
          );
        }
      };

    testWorker();

  }, [getBestMove]);

  return (
    <main>
      <ChessBoard />
    </main>
  );
}