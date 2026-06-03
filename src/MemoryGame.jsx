import React, { useState } from 'react';
import './MemoryGame.css';

const icons = ['🎂','🎁','💖','🍰','🎉','🥳','🍫','🌹'];
const shuffled = () => {
  const arr = [...icons, ...icons];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export default function MemoryGame() {
  const [cards, setCards] = useState(shuffled());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  const handleFlip = idx => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx)) return;
    setFlipped([...flipped, idx]);
    if (flipped.length === 1) {
      setMoves(moves + 1);
      const first = flipped[0];
      if (cards[first] === cards[idx]) {
        setMatched([...matched, first, idx]);
        setTimeout(() => setFlipped([]), 800);
      } else {
        setTimeout(() => setFlipped([]), 900);
      }
    }
  };

  const handleReset = () => {
    setCards(shuffled());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div className="memory-section">
      <h2>🧠 Birthday Memory Game</h2>
      <div className="memory-board">
        {cards.map((icon, idx) => (
          <div
            key={idx}
            className={`memory-card${flipped.includes(idx) || matched.includes(idx) ? ' flipped' : ''}`}
            onClick={() => handleFlip(idx)}
          >
            <span>{flipped.includes(idx) || matched.includes(idx) ? icon : '❓'}</span>
          </div>
        ))}
      </div>
      <div className="memory-moves">Moves: {moves}</div>
      <button className="memory-reset" onClick={handleReset}>Reset</button>
    </div>
  );
}
