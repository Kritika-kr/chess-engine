// src/components/chess/EnginePanel.tsx

type Props = {
  evaluation: number;
  bestMove: string;
  depth: number;
  thinking: boolean;
};

const EnginePanel = ({
  evaluation,
  bestMove,
  depth,
  thinking,
}: Props) => {
  return (
    <div
      className="
        bg-[#1f1f1f]
        border border-[#333]
        rounded-2xl
        p-5
        text-white
        shadow-xl
        w-full
      "
    >
      <h2
        className="
          text-xl
          font-bold
          mb-5
        "
      >
        Engine Analysis
      </h2>

      <div className="space-y-5">
        <div>
          <p className="text-gray-400">
            Evaluation
          </p>

          <p
            className="
              text-3xl
              font-bold
            "
          >
            {(evaluation / 100).toFixed(
              2
            )}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Best Move
          </p>

          <p
            className="
              font-semibold
              text-lg
            "
          >
            {bestMove || "--"}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Search Depth
          </p>

          <p className="text-lg">
            {depth}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Status
          </p>

          <p
            className={`
              text-lg
              font-semibold

              ${
                thinking
                  ? "text-yellow-400"
                  : "text-green-400"
              }
            `}
          >
            {thinking
              ? "AI Thinking..."
              : "Ready"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnginePanel;