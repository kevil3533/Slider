import React, { useState, useEffect, useRef } from 'react';
import './components/CreativeSlider.css';

const SLIDES = [
  {
    id: 1,
    title: "Midnight Tokyo",
    subtitle: "Neon Shadows",
    description: "Explore the vibrant nightlife and hidden alleys of the electric city.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2994&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Nordic Frost",
    subtitle: "Silent Peaks",
    description: "The serene silence of the snow-covered mountains in winter.",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2900&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Desert Dune",
    subtitle: "Golden Hour",
    description: "Witness the shifting sands under the scorching sun.",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=2800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Deep Ocean",
    subtitle: "Abyss Blue",
    description: "Diving into the unknown depths of the pacific ocean.",
    image: "https://images.unsplash.com/photo-1682687220199-d0124f48f95b?q=80&w=2800&auto=format&fit=crop"
  }
];

const CreativeSlider = () => {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState('next');
  const touchStartX = useRef(0);

  const goNext = () => {
    setDirection('next');
    setActive((prev) => (prev + 1 < SLIDES.length ? prev + 1 : 0));
  };

  const goPrev = () => {
    setDirection('prev');
    setActive((prev) => (prev - 1 >= 0 ? prev - 1 : SLIDES.length - 1));
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - endX;
    if (diff > 50) goNext();
    if (diff < -50) goPrev();
  };

  return (
    <div className="slider-container">
      
      {/* --- NEW: Atmospheric Background Layer --- */}
      <div className="bg-layer">
          {SLIDES.map((slide, index) => (
            <div 
              key={slide.id}
              className={`bg-image ${index === active ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          ))}
          {/* Overlay to darken the blur slightly */}
          <div className="bg-overlay"></div>
      </div>

      <div 
        className="stack-wrapper"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {SLIDES.map((slide, index) => {
          let positionState = 'hidden'; 
          if (index === active) positionState = 'active';
          else if (index === active + 1 || (active === SLIDES.length - 1 && index === 0)) positionState = 'next';
          else if (index > active) positionState = 'stacked';
          else if (index === active - 1 || (active === 0 && index === SLIDES.length - 1)) positionState = 'prev';

          return (
            <div 
              key={slide.id} 
              className={`card ${positionState}`}
              data-direction={direction}
            >
              <div className="card-image-wrapper">
                <img src={slide.image} alt={slide.title} />
              </div>
              
              <div className="card-content">
                <span className="card-subtitle">{slide.subtitle}</span>
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="controls-bar">
        <button onClick={goPrev} className="control-btn">&larr;</button>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${((active + 1) / SLIDES.length) * 100}%` }} />
        </div>
        <div className="index-indicator">0{active + 1} / 0{SLIDES.length}</div>
        <button onClick={goNext} className="control-btn">&rarr;</button>
      </div>
    </div>
  );
};

export default CreativeSlider;