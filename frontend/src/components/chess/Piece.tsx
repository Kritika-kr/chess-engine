import { Piece as PieceType } from "../../types/chess";

interface PieceProps {
  piece: PieceType;
}

const pieceMap = {
  pawn: "p",
  rook: "r",
  knight: "n",
  bishop: "b",
  queen: "q",
  king: "k",
};

const Piece = ({ piece }: PieceProps) => {
  const pieceCode =
    piece.color[0] +
    pieceMap[piece.type];

  return (
    <img
      src={`/pieces/${pieceCode}.svg`}
      alt={`${piece.color} ${piece.type}`}
      className="
        w-[80%]
        h-[80%]
        object-contain
        pointer-events-none
        select-none
      "
      draggable={false}
    />
  );
};

export default Piece;