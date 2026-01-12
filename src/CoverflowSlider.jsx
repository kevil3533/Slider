import { useEffect, useRef, useState } from "react";
import "./components/CoverflowSlider.css";

export default function CoverflowSlider() {
  const slides = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80"
  ];

  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const dragging = useRef(false);
  const autoRef = useRef(null);

  // Constants to match CSS
  const SLIDE_WIDTH = 320; 
  const MARGIN = 20; 
  const TOTAL_SLIDE_SPACE = SLIDE_WIDTH + MARGIN;

  const startAuto = () => {
    if (autoRef.current) return;
    autoRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);
  };

  const stopAuto = () => {
    if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
  };

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, []);

  const onDown = (e) => {
    stopAuto();
    dragging.current = true;
    startX.current = e.clientX;
  };

  const onUp = (e) => {
    if (!dragging.current) return;
    const diff = e.clientX - startX.current;
    
    // Sensitivity threshold of 50px to change slide
    if (diff > 50) setActive((p) => Math.max(p - 1, 0));
    if (diff < -50) setActive((p) => Math.min(p + 1, slides.length - 1));

    dragging.current = false;
    startAuto();
  };

  return (
    <div
      className="coverflow-wrapper"
      onMouseDown={onDown}
      onMouseUp={onUp}
      onMouseLeave={() => {
        dragging.current = false;
        startAuto();
      }}
    >
      <div
        className="coverflow-track"
        style={{
          transform: `translateX(calc(50% - ${SLIDE_WIDTH / 2}px - ${active * TOTAL_SLIDE_SPACE}px))`
        }}
      >
        {slides.map((img, i) => (
          <div
            key={i}
            className={`cover-slide ${i === active ? "active" : ""}`}
            onClick={() => {
              stopAuto();
              setActive(i);
              startAuto();
            }}
          >
            <img src={img} alt={`Landscape ${i}`} />
          </div>
        ))}
      </div>

      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: `${((active + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
}