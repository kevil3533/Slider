import { useRef, useState } from "react";
import "./components/QuantumOrbitSlider.css";

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
    title: "Ethereal Gaze",
    category: "Portraiture"
  },
  {
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop",
    title: "The Visionary",
    category: "Editorial"
  },
  {
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop",
    title: "Silk & Stone",
    category: "Haute Couture"
  },
  {
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1000&auto=format&fit=crop",
    title: "Urban Solitude",
    category: "Architecture"
  },
  {
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop",
    title: "Modern Muse",
    category: "Collection '26"
  }
];

export default function QuantumOrbitSlider() {
  const [active, setActive] = useState(2); // Start in middle
  const startX = useRef(0);
  const dragging = useRef(false);

  const handleDown = (e) => {
    dragging.current = true;
    startX.current = e.clientX || e.touches[0].clientX;
  };

  const handleUp = (e) => {
    if (!dragging.current) return;
    const currentX = e.clientX || e.changedTouches[0].clientX;
    const diff = currentX - startX.current;

    // Sensitivity threshold
    if (diff > 50) {
      setActive((p) => (p - 1 + SLIDES.length) % SLIDES.length);
    } else if (diff < -50) {
      setActive((p) => (p + 1) % SLIDES.length);
    }

    dragging.current = false;
  };

  return (
    <div
      className="orbit-wrapper"
      onMouseDown={handleDown}
      onMouseUp={handleUp}
      onTouchStart={handleDown}
      onTouchEnd={handleUp}
    >
      {/* 1. Ambient Background Layer */}
      <div 
        className="ambient-background" 
        style={{ backgroundImage: `url(${SLIDES[active].image})` }} 
      />

      {/* 2. 3D Orbit Layer */}
      {SLIDES.map((slide, i) => {
        let offset = i - active;
        
        // Handle infinite loop logic visuals
        // If the array is small, we adjust logic to keep closest items near center
        const len = SLIDES.length;
        if (offset > len / 2) offset -= len;
        if (offset < -len / 2) offset += len;

        const isActive = offset === 0;
        
        // Math for the "Curved Wall" effect
        // We use Math.abs to mirror the rotation on both sides
        const rotateY = offset * 45; // Stronger rotation
        const translateZ = isActive ? 400 : 100; // Active pops forward significantly
        const translateX = offset * 280; // Spread horizontally
        const scale = isActive ? 1 : 0.8; // Side cards are smaller
        const opacity = Math.abs(offset) > 2 ? 0 : 1; // Fade out distant cards

        return (
          <div
            key={i}
            className={`orbit-slide ${isActive ? "active" : ""}`}
            style={{
              transform: `
                translateX(${translateX}px) 
                translateZ(${translateZ}px) 
                rotateY(${rotateY}deg) 
                scale(${scale})
              `,
              opacity: opacity,
              zIndex: isActive ? 100 : 50 - Math.abs(offset),
            }}
            onClick={() => setActive(i)}
          >
            {/* Main Image */}
            <img src={slide.image} alt={slide.title} />
            
            {/* Glass Glint Overlay */}
            <div className="gloss-overlay" />
            
            {/* Floor Reflection */}
            <div 
                className="reflection" 
                style={{ backgroundImage: `url(${slide.image})` }} 
            />
          </div>
        );
      })}

      {/* 3. Typography Layer (Synced outside the loop for stability) */}
      <div className={`meta-content ${'active'}`}>
          <span className="meta-category">
            {SLIDES[active].category}
          </span>
          <h2 className="meta-title">
            {SLIDES[active].title}
          </h2>
      </div>
    </div>
  );
}