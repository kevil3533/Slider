import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MoveRight } from "lucide-react";
import "./components/LuxurySlider.css";

/* ===================== SLIDE DATA ===================== */
const SLIDES = [
  {
    id: 1,
    category: "Horology",
    title: "The Midnight Chronograph",
    description:
      "Crafted from meteorite and sapphire. A testament to time itself.",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "Haute Couture",
    title: "Velvet & Void",
    description:
      "The Fall 2026 Collection. Where darkness meets delicate structure.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Architecture",
    title: "Concrete Dreams",
    description:
      "Modern living spaces designed for the elite minimalist.",
    image:
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop",
  },
];

/* ===================== COMPONENT ===================== */
const LuxurySlider = () => {
  const [index, setIndex] = useState(0);

  /* -------- Auto Slide -------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  /* -------- Controls -------- */
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? SLIDES.length - 1 : prev - 1
    );
  };

  return (
    <div className="luxury-slider">
      {/* ================= BACKGROUND IMAGE ================= */}
      <AnimatePresence mode="wait">
        <motion.div
          key={SLIDES[index].id}
          className="luxury-bg"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <img
            src={SLIDES[index].image}
            alt={SLIDES[index].title}
          />
          <div className="overlay" />
        </motion.div>
      </AnimatePresence>

      {/* ================= CONTENT ================= */}
      <div className="luxury-content">
        <motion.span
          className="luxury-category"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {SLIDES[index].category}
        </motion.span>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {SLIDES[index].title}
        </motion.h1>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {SLIDES[index].description}
        </motion.p>

        <motion.button
          className="luxury-btn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Explore Collection <MoveRight size={18} />
        </motion.button>
      </div>

      {/* ================= CONTROLS ================= */}
      <div className="luxury-controls">
        <button onClick={prevSlide}>
          <ChevronLeft size={22} />
        </button>
        <button onClick={nextSlide}>
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
};

export default LuxurySlider;
