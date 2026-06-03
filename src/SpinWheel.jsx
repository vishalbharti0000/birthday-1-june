import React, { useState } from 'react';
import Confetti from 'react-confetti';
import './SpinWheel.css';
import spicyCenter from './assets/spicy-center.png';

const prizes = [
  { label: 'A Big Hug', icon: '🤗' },
  { label: 'A Cute Selfie', icon: '📸' },
  { label: 'A Dinner Date', icon: '🍽️' },
  { label: 'A Movie Night', icon: '🎬' },
  { label: 'A Surprise Gift', icon: '🎁' },
  { label: 'A Day Out', icon: '🚗' },
  { label: 'A Sweet Kiss', icon: '😘' },
  { label: 'A Compliment', icon: '💬' },
];

export default function SpinWheel() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [angle, setAngle] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setShowConfetti(false);
    const prizeIndex = Math.floor(Math.random() * prizes.length);
    const newAngle = 360 * 5 + (360 / prizes.length) * prizeIndex + Math.random() * (360 / prizes.length);
    setAngle(newAngle);
    setTimeout(() => {
      setResult(prizes[prizeIndex]);
      setSpinning(false);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }, 3500);
  };

  return (
    <div className="spin-section spicy">
      {showConfetti && <Confetti numberOfPieces={120} recycle={false} width={400} height={400} style={{position:'absolute', left:0, top:0}} />}
      <h2 className="spicy-title">🔥 Spin the Spicy Birthday Wheel! 🔥</h2>
      <div className="wheel-container spicy">
        <div
          className="wheel spicy"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          {prizes.map((prize, i) => (
            <div
              key={i}
              className="wheel-segment spicy"
              style={{
                transform: `rotate(${(360 / prizes.length) * i}deg) skewY(-60deg)`
              }}
            >
              <span className="spicy-icon">{prize.icon}</span>
              <span className="spicy-label">{prize.label}</span>
            </div>
          ))}
          <img src={spicyCenter} alt="Spicy Center" className="spicy-center-img" />
        </div>
        <div className="wheel-pointer spicy">▲</div>
      </div>
      <button className="spin-btn spicy" onClick={spin} disabled={spinning}>
        {spinning ? 'Spinning...' : 'Spin!'}
      </button>
      {result && <div className="spin-result spicy">You won: <b>{result.icon} {result.label}</b></div>}
    </div>
  );
}
