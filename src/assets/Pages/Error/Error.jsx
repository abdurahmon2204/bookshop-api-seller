import { useState, useEffect } from 'react';
import './Error.css';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  // Sichqoncha harakati uchun kuzatuvchi
  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Partikllarni yaratish
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 5 + 2,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.5 + 0.3,
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="error-container">
      {/* 3D quti animatsiyasi */}
      <div className="cube-container">
        <div className="cube">
          <div className="cube-face front">4</div>
          <div className="cube-face back">4</div>
          <div className="cube-face right">0</div>
          <div className="cube-face left">0</div>
          <div className="cube-face top">4</div>
          <div className="cube-face bottom">4</div>
        </div>
        <div className="cube cube2">
          <div className="cube-face front">0</div>
          <div className="cube-face back">0</div>
          <div className="cube-face right">4</div>
          <div className="cube-face left">4</div>
          <div className="cube-face top">0</div>
          <div className="cube-face bottom">0</div>
        </div>
        <div className="cube cube3">
          <div className="cube-face front">4</div>
          <div className="cube-face back">4</div>
          <div className="cube-face right">4</div>
          <div className="cube-face left">4</div>
          <div className="cube-face top">4</div>
          <div className="cube-face bottom">4</div>
        </div>
      </div>

      {/* Partikllar */}
      <div className="particles-container">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              animationDuration: `${particle.speed * 10}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Kontent qismi */}
      <div 
        className="content" 
        style={{
          transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
        }}
      >
        <h1 className="error-title">404</h1>
        <h2 className="error-subtitle">Sahifa topilmadi</h2>
        <p className="error-description">
          Kechirasiz, siz qidirgan sahifa mavjud emas yoki 
          boshqa manzilga ko'chirilgan bo'lishi mumkin.
        </p>
        
        <div className="button-container">
          <button 
            className="home-button"
            onClick={() => window.location.href = '/'}
          >
            Bosh sahifaga qaytish
          </button>
          <button 
            className="search-button"
            onClick={() => {
              const search = prompt("Qidiruv so'zini kiriting:");
              if (search) {
                window.location.href = `https://www.google.com/search?q=${encodeURIComponent(search)}`;
              }
            }}
          >
            Qidirish
          </button>
        </div>
      </div>

    </div>
  );
}

export default App;