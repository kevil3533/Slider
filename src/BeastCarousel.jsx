import { useRef, useState } from "react";
import "./components/BeastCarousel.css";

export default function BeastCarousel() {
  const slides = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1000&q=80"
  ];

  const [active, setActive] = useState(0);
  const dragStart = useRef(0);
  const dragging = useRef(false);

  const mouseDown = (e) => {
    dragging.current = true;
    dragStart.current = e.clientX;
  };

  const mouseUp = (e) => {
    if (!dragging.current) return;

    const diff = e.clientX - dragStart.current;
    if (diff > 80) setActive((p) => (p - 1 + slides.length) % slides.length);
    if (diff < -80) setActive((p) => (p + 1) % slides.length);

    dragging.current = false;
  };

  return (
    <>
      <div
        className="beast-carousel"
        onMouseDown={mouseDown}
        onMouseUp={mouseUp}
        onMouseLeave={() => (dragging.current = false)}
      >
        {slides.map((img, i) => {
          const offset = i - active;

          return (
            <div
              key={i}
              className="beast-slide"
              onClick={() => setActive(i)}
              style={{
                transform: `
                  translateX(${offset * 300}px)
                  scale(${i === active ? 1 : 0.7})
                  rotateY(${offset * 30}deg)
                `,
                zIndex: i === active ? 10 : 1,
                filter: i === active ? "blur(0)" : "blur(3px)",
                opacity: i === active ? 1 : 0.45,
                cursor: i === active ? "default" : "pointer"
              }}
            >
              <img src={img} alt="slide" />
            </div>
          );
        })}
      </div>

      <div className="beast-dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`beast-dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </>
  );
}
