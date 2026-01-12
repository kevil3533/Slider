import { useEffect, useRef, useState } from "react";
import "./components/TimeRiftSlider.css";

export default function TimeRiftSlider() {
  const slides = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1200&q=80"
  ];

  const [active, setActive] = useState(0);
  const autoRef = useRef(null);
  const startX = useRef(0);
  const dragging = useRef(false);

  /* AUTO SLIDE */
  useEffect(() => {
    autoRef.current = setInterval(() => {
      setActive((p) => (p + 1) % slides.length);
    }, 2500);

    return () => clearInterval(autoRef.current);
  }, [slides.length]);

  const down = (e) => {
    dragging.current = true;
    startX.current = e.clientX;
  };

  const up = (e) => {
    if (!dragging.current) return;

    const diff = e.clientX - startX.current;
    if (diff > 80) setActive((p) => Math.max(p - 1, 0));
    if (diff < -80) setActive((p) => Math.min(p + 1, slides.length - 1));

    dragging.current = false;
  };

  return (
    <div
      className="rift-wrapper"
      onMouseDown={down}
      onMouseUp={up}
      onMouseLeave={() => (dragging.current = false)}
    >
      {slides.map((img, i) => {
        const offset = i - active;

        return (
          <div
            key={i}
            className="rift-slide"
            onClick={() => setActive(i)}
            style={{
              transform: `
                translateX(${offset * 140}px)
                translateZ(${Math.abs(offset) * -120}px)
                rotateY(${offset * 18}deg)
                scale(${1 - Math.abs(offset) * 0.15})
              `,
              opacity: offset === 0 ? 1 : 0.4,
              zIndex: 10 - Math.abs(offset)
            }}
          >
            <img src={img} alt="time slide" />
            <span className="rift-label">
              {offset === 0 ? "NOW" : offset < 0 ? "PAST" : "FUTURE"}
            </span>
          </div>
        );
      })}
    </div>
  );
}
