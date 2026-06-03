import React, { useRef, useState } from 'react';
import './ScratchCard.css';

export default function ScratchCard() {
  const canvasRef = useRef(null);
  const [scratched, setScratched] = useState(false);

  const handleScratch = (e) => {
    if (scratched) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = ((e.touches ? e.touches[0].clientX : e.clientX) - rect.left);
    const y = ((e.touches ? e.touches[0].clientY : e.clientY) - rect.top);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, 2 * Math.PI);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // Check if enough scratched
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    for (let i = 0; i < imageData.data.length; i += 4) {
      if (imageData.data[i + 3] === 0) clear++;
    }
    if (clear > (canvas.width * canvas.height * 0.5)) setScratched(true);
  };

  const handleReset = () => {
    setScratched(false);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#b388ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 1.2rem sans-serif';
    ctx.fillStyle = '#fff';
    ctx.fillText('Scratch Me!', 40, 80);
  };

  React.useEffect(() => {
    handleReset();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="scratch-section">
      <h2>🎉 Birthday Scratch Card</h2>
      <div className="scratch-card-container">
        <div className="scratch-message" style={{opacity: scratched ? 1 : 0}}>
          <span role="img" aria-label="gift">🎁</span> Surprise! You are the best gift in my life, Anuradha!
        </div>
        <canvas
          ref={canvasRef}
          width={220}
          height={120}
          className="scratch-canvas"
          onMouseMove={handleScratch}
          onTouchMove={handleScratch}
          style={{opacity: scratched ? 0 : 1, pointerEvents: scratched ? 'none' : 'auto'}}
        />
      </div>
      {scratched && <button className="scratch-reset" onClick={handleReset}>Reset</button>}
    </div>
  );
}
