import React, { useState, useEffect, useCallback } from 'react';
import './components/EliteSlider.css';

// Using more stable high-res identifiers
const DATA = [
  { id: '01', title: "AETHER", year: "2026", img: "https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  { id: '02', title: "CHROMA", year: "2025", img: "https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  { id: '03', title: "OBSIDIAN", year: "2024", img: "https://images.pexels.com/photos/1421903/pexels-photo-1421903.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  { id: '04', title: "ZENITH", year: "2026", img: "https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
];

const EliteSlider = () => {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    // Smooth transition delay
    setTimeout(() => {
      setActive((prev) => (prev + 1) % DATA.length);
    }, 600); // Change image halfway through the shutter animation

    setTimeout(() => {
      setIsAnimating(false);
    }, 1200); 
  }, [isAnimating]);

  return (
    <div className="premium-container">
      <div className="grain-overlay" />

      <nav className="premium-nav">
        <div className="brand">STUDIO<span>•</span>ELITE</div>
        <div className="menu-btn">PROJECTS</div>
      </nav>

      {/* Parallax Background Title */}
      <div className="parallax-bg-text">
        <h1 key={`bg-${active}`} className="reveal-text">
          {DATA[active].title}
        </h1>
      </div>

      <div className="visual-stage">
        <div className={`image-mask ${isAnimating ? 'animating' : ''}`}>
          <img 
            src={DATA[active].img} 
            alt={DATA[active].title} 
            className="premium-img"
            onError={(e) => {
                // Fallback if the image still fails
                e.target.src = "https://via.placeholder.com/1200x800/111/fff?text=Image+Loading...";
            }}
          />
        </div>
      </div>

      <div className="info-block">
        <div className="top-row">
          <span className="slide-index">{DATA[active].id}</span>
          <span className="line"></span>
          <span className="slide-year">{DATA[active].year}</span>
        </div>
        <h2 className="slide-title">{DATA[active].title}</h2>
        <button className="cta-btn" onClick={nextSlide}>
          {isAnimating ? 'TRANSITIONING...' : 'EXPLORE PROJECT'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      <div className="pagination-bar">
        {DATA.map((_, i) => (
          <div 
            key={i} 
            className={`p-dot ${i === active ? 'active' : ''}`}
            onClick={() => !isAnimating && setActive(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default EliteSlider;