import Confetti from 'react-confetti'
import { useEffect, useState as useStateAlias } from 'react'
import heroImg from './assets/hero.jpg'
import './App.css'
import ScratchCard from './ScratchCard'
import MemoryGame from './MemoryGame'
import BalloonPop from './BalloonPop'
import placeholder1 from './assets/gallery/placeholder1.jpg'
import placeholder2 from './assets/gallery/placeholder2.jpg'
import placeholder3 from './assets/gallery/placeholder3.jpg'
import placeholder4 from './assets/gallery/placeholder4.png'

function App() {
  // Placeholder gallery images
  const galleryImages = [
    placeholder1,
    placeholder2,
    placeholder3,
    placeholder4,
  ];

  // For confetti window size
  const [dimensions, setDimensions] = useStateAlias({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="birthday-main">
      <Confetti width={dimensions.width} height={dimensions.height} numberOfPieces={250} recycle={true} gravity={0.2} />
      <div className="birthday-hero">
        <h1 className="birthday-title">🎉 Happy Birthday, Anuradha Jaiswal! 🎂</h1>
        <p className="birthday-date">June 1st, 2026</p>
          <img 
            src={heroImg} 
            alt="Birthday Hero" 
            style={{ 
              width: 220, 
              height: 220, 
              borderRadius: '50%', 
              border: '6px solid #ffb300', 
              boxShadow: '0 4px 24px #ffecb3', 
              transform: 'rotate(-90deg)', 
              objectFit: 'cover',
              objectPosition: 'center'
            }} 
          />
        <h2 className="birthday-message">You are my lucky charm, my everything, and my little cute baby! 💖</h2>
        <p className="birthday-desc">
          Wishing the happiest birthday to the most wonderful wife in the world! Thank you for bringing so much joy, luck, and love into my life. You make every day brighter and every moment sweeter. I am so grateful for you, Anuradha!
        </p>
        <div className="birthday-cute">🥰 🧁 🍭 🍬 🍰 🥳</div>
      </div>
      {/* More interactive and fun sections will be added below! */}
      <section className="heartfelt-section">
        <h2>💌 A Heartfelt Note</h2>
        <p>
          Dear Anuradha,<br />
          You are the reason my world is so beautiful. Your smile, your laughter, and your love make every day magical. I am endlessly grateful for your presence in my life. You are my best friend, my partner, and my little cute baby forever. Happy Birthday, my love!
        </p>
        <div className="heart-emoji">❤️❤️❤️</div>
      </section>

      <section className="gallery-section">
        <h2>📸 Our Memories</h2>
        <div className="gallery-grid">
          {galleryImages.map((img, idx) => (
            <div className="gallery-item" key={idx}>
                <img 
                  alt={`Gallery ${idx + 1}`} 
                  src={img} 
                  style={{ 
                    height: 200, 
                    width: '100%',
                    objectFit: 'cover', 
                    borderRadius: 12,
                    objectPosition: 'center 35%'
                  }} 
                />
            </div>
          ))}
        </div>
      </section>
      <ScratchCard />
      <MemoryGame />
      <BalloonPop />
    </div>
  )
}

export default App
