import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ChevronRight, Activity, Terminal, ShieldCheck } from 'lucide-react';
import './components/TechLuxurySlider.css';

const DATA = [
  {
    id: "01",
    tag: "NEURAL-LINK",
    title: "Quantum Core",
    desc: "Next-generation cryogenic processing for real-time reality synthesis.",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "02",
    tag: "AERO-X",
    title: "Deep Mesh",
    desc: "Aerospace-grade decentralized architecture for the next digital era.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "03",
    tag: "SYNAPSE",
    title: "Bio-Link",
    desc: "The seamless integration of organic thought and silicon speed.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
  }
];

const TechLuxurySlider = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % DATA.length);

  return (
    <div className="tech-luxury-viewport">
      {/* 1. Background Shard Panels */}
      <div className="panel-container">
        <AnimatePresence mode="wait">
          <motion.div key={index} className="panel-group">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="panel"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.19, 1, 0.22, 1], 
                  delay: i * 0.1 
                }}
              >
                <div 
                  className="panel-img-inner" 
                  style={{ 
                    backgroundImage: `url(${DATA[index].img})`,
                    backgroundPosition: `${i * 33.33}% center` 
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. HUD (Heads-Up Display) Overlay */}
      <div className="hud-layer">
        {/* Left Side: System Metrics */}
        <div className="hud-sidebar">
          <Activity className="tech-icon-pulse" size={18} />
          <div className="hud-divider" />
          <span className="vertical-label">SYSTEM_CORE: ONLINE</span>
          <div className="hud-divider" />
          <ShieldCheck size={18} className="text-gold" />
        </div>

        {/* Center-Right: Data Box */}
        <motion.div 
          key={DATA[index].id}
          className="data-card"
          initial={{ opacity: 0, x: 50, skewX: 10 }}
          animate={{ opacity: 1, x: 0, skewX: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="tag-row">
            <Terminal size={14} className="text-gold" />
            <span className="tag-text">{DATA[index].tag}</span>
          </div>
          <h1 className="tech-hero-title">{DATA[index].title}</h1>
          <p className="tech-hero-desc">{DATA[index].desc}</p>
          
          <button className="initialize-btn" onClick={next}>
            <span className="btn-glitch-layer"></span>
            INITIALIZE PHASE <ChevronRight size={18} />
          </button>
        </motion.div>

        {/* Bottom Bar: Loading Elements */}
        <div className="hud-footer">
          <div className="loading-dots">
            {[1, 2, 3, 4].map(dot => (
              <motion.div 
                key={dot}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: dot * 0.2 }}
                className="dot"
              />
            ))}
          </div>
          <span className="footer-code">0x{DATA[index].id} // NULL_VOID_ACCESS</span>
        </div>
      </div>

      {/* 3. Scanning Line Effect */}
      <div className="scanning-beam" />
    </div>
  );
};

export default TechLuxurySlider;