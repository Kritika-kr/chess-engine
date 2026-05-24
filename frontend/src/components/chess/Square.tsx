import Piece from "./Piece";
import { SquareData } from "../../types/chess";

interface SquareProps {
  square: SquareData;
}

const files = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
];

const Square = ({ square }: SquareProps) => {
  const isDark =
    (square.row + square.col) % 2 === 1;

  return (
    <div
      className={`
        relative
        aspect-square

        flex
        items-center
        justify-center

        transition-all
        duration-150

        hover:brightness-110

        ${
          isDark
            ? "bg-[#769656]"
            : "bg-[#eeeed2]"
        }
      `}
    >
      {/* Piece */}
      {square.piece && (
        <Piece piece={square.piece} />
      )}

      {/* File letters */}
      {square.row === 7 && (
        <span
          className={`
            absolute
            bottom-1
            right-1

            text-[12px]
            font-bold

            ${
              isDark
                ? "text-[#eeeed2]"
                : "text-[#769656]"
            }
          `}
        >
          {files[square.col]}
        </span>
      )}

      {/* Rank numbers */}
      {square.col === 0 && (
        <span
          className={`
            absolute
            top-1
            left-1
            text-[12px]
            font-bold

            ${
              isDark
                ? "text-[#eeeed2]"
                : "text-[#769656]"
            }
          `}
        >
          {8 - square.row}
        </span>
      )}
    </div>
  );
};

export default Square;