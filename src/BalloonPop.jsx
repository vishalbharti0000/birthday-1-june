import React, { useState } from 'react';
import './BalloonPop.css';

const balloons = [
  { color: '#ff1744', msg: 'You are my sunshine!' },
  { color: '#ffd600', msg: 'You make life sweet!' },
  { color: '#00e676', msg: 'You are my lucky charm!' },
  { color: '#2979ff', msg: 'You are the best gift!' },
  { color: '#ff9100', msg: 'You are my happiness!' },
  { color: '#d500f9', msg: 'You are my everything!' },
];

export default function BalloonPop() {
  const [popped, setPopped] = useState(Array(balloons.length).fill(false));
  const [message, setMessage] = useState('');

  const handlePop = idx => {
    if (popped[idx]) return;
    const newPopped = [...popped];
    newPopped[idx] = true;
    setPopped(newPopped);
    setMessage(balloons[idx].msg);
  };

  const handleReset = () => {
    setPopped(Array(balloons.length).fill(false));
    setMessage('');
  };

  return (
    <div className="balloon-section">
      <h2>🎈 Birthday Balloon Pop</h2>
      <div className="balloon-row">
        {balloons.map((b, idx) => (
          <div
            key={idx}
            className={`balloon${popped[idx] ? ' popped' : ''}`}
            style={{ background: b.color }}
            onClick={() => handlePop(idx)}
          >
            {popped[idx] ? '💥' : '🎈'}
          </div>
        ))}
      </div>
      {message && <div className="balloon-msg">{message}</div>}
      <button className="balloon-reset" onClick={handleReset}>Reset</button>
    </div>
  );
}
