import { useState, useEffect } from 'react';

import GameHeader from './components/GameHeader';
import Card from './components/Card';
import WinMessage from './components/WinMessage';

import { shuffleItems } from './util/shuffleItems';

import type { CardType } from './types/card';

const cardValues = [
  "🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🥝", "🍍", "🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🥝", "🍍"
];


export default function App() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchCards, setMatchCards] = useState<number[]>([]);
  const [score, setScore] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [isLocked, setIsLocked] = useState<boolean>(false);


  const initializeGame = () => {
    // Shuffle here
    const shuffled = shuffleItems(cardValues);

    // set shuffled cards to state
    const finalCards = shuffled.map((value, index) => (
      { value, id: index, isFlipped: false, isMatched: false }
    ));
    setCards(finalCards);
    setMoves(0);
    setScore(0);
    setFlippedCards([]);
    setMatchCards([]);
  }

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (card: CardType) => {
    // clicked on already flipped/match -> do nothing
    if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) return;

    // handle change for isFlipped of a card and update state of all cards
    const updatedCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      }
      return c;
    });
    setCards(updatedCards);

    // handle finding matches
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {

        setTimeout(() => {
          setMatchCards((prev) => [...prev, firstCard.id, card.id]);
          setScore((prev)=>prev+1);
          setCards((prev) => prev.map((c) => {
            if (c.id === card.id || c.id === firstCard.id) {
              return { ...c, isMatched: true };
            }
            return c;
          }));
          setFlippedCards([]);
          setIsLocked(false);
        }, 200);
      } else {
        setTimeout(() => {
          const flippedBackCards = updatedCards.map((c) => {
            if (newFlippedCards.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(flippedBackCards);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000)
      }
      setMoves((prev) => prev + 1);
    }
  };

  const isGameWon = matchCards.length === cards.length && cards.length > 0;

  return (
    <div className="flex flex-col items-center justify-center p-8 md:min-h-screen">
      <GameHeader score={score} moves={moves} onNewGame={initializeGame} />
      {isGameWon && <WinMessage moves={moves} />}
      <div id="game-board" className="grid grid-cols-4 gap-4 mt-8">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  )
}