import Square from "./Square";
import { initialBoard } from "../../data/initialBoard";

const ChessBoard = () => {
  return (
    <div
      className="
        grid
        grid-cols-8

        w-[min(90vw,640px)]
        aspect-square

        border-[12px]
        border-[#2b2b2b]

        rounded-sm

        shadow-2xl
      "
    >
      {initialBoard.map((row) =>
        row.map((square) => (
          <Square
            key={`${square.row}-${square.col}`}
            square={square}
          />
        ))
      )}
    </div>
  );
};

export default ChessBoard;