import type { CardType } from "../types/card";

type CardProps = {
  card: CardType;
  onClick: (card: CardType) => void;
};

export default function Card({ card, onClick }: CardProps) {
  return (
    <div
      className="w-24 h-24 perspective-[1000px] cursor-pointer"
      onClick={() => onClick(card)}
    >
      {/* Inner container handles rotation */}
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-3d ${
          card.isFlipped ? "transform-[rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-4xl backface-hidden">
          ?
        </div>

        {/* Back */}
        <div className={`absolute inset-0 flex items-center justify-center rounded-lg border ${card.isMatched ? "border-green-800 shadow-lg shadow-green-500/50" : "border-slate-700"} ${card.isMatched ? "bg-green-400" :"bg-slate-800"} text-4xl font-extrabold backface-hidden transform-[rotateY(180deg)]`}>
          {card.value}
        </div>
      </div>
    </div>
  );
}