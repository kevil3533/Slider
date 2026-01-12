import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import './components/KineticSlider.css';

const DATA = [
  {
    id: "01",
    title: "Elysium",
    desc: "A study in minimalist luxury and architectural light.",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Onyx",
    desc: "Where shadows define the boundaries of modern form.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Ivory",
    desc: "Purity in form and organic, hand-crafted texture.",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop"
  }
];

const KineticSlider = () => {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const paginate = useCallback((newDirection) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev + newDirection + DATA.length) % DATA.length);
    // Lock the slider until the main buttery animation finishes
    setTimeout(() => setIsAnimating(false), 1400); 
  }, [isAnimating]);

  return (
    <div className="smooth-viewport">
      <div className="vignette" />
      
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div 
          key={index}
          className="main-slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="kinetic-grid">
            {/* Left Column: Ken Burns + Slide Up */}
            <div className="column left-col">
              <motion.div 
                className="img-reveal"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.img 
                  src={DATA[index].img} 
                  initial={{ scale: 1.4, filter: "blur(15px)" }}
                  animate={{ scale: 1.05, filter: "blur(0px)" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
              </motion.div>
            </div>

            {/* Right Column: Ken Burns + Slide Down */}
            <div className="column right-col">
              <motion.div 
                className="img-reveal"
                initial={{ y: "-100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.img 
                  src={DATA[index].img} 
                  initial={{ scale: 1.4, filter: "blur(15px)" }}
                  animate={{ scale: 1.05, filter: "blur(0px)" }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
              </motion.div>
            </div>
          </div>

          {/* Minimalist Overlay Content */}
          <div className="content-overlay">
            <motion.div 
              className="text-block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              <span className="count">0{index + 1} — 0{DATA.length}</span>
              <h1 className="title">{DATA[index].title}</h1>
              <p className="description">{DATA[index].desc}</p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Bars */}
      <div className="ui-controls">
        <button className="nav-trigger prev" onClick={() => paginate(-1)}>
          <ChevronLeft size={32} strokeWidth={1} />
        </button>
        <div className="progress-track">
          <motion.div 
            className="progress-fill" 
            animate={{ scaleX: (index + 1) / DATA.length }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <button className="nav-trigger next" onClick={() => paginate(1)}>
          <ChevronRight size={32} strokeWidth={1} />
        </button>
      </div>
    </div>
  );
};

export default KineticSlider;