import React from "react";

// Import all sliders (ALL must be inside src/)
import BeastCarousel from "./BeastCarousel";
import CoverflowSlider from "./CoverflowSlider";
import TimeRiftSlider from "./TimeRiftSlider";
import CreativeSlider from "./CreativeSlider";
import EliteSlider from "./EliteSlider";
import LuxurySlider from "./LuxurySlider";
import QuantumOrbitSlider from "./QuantumOrbitSlider";
import KineticSlider from "./KineticSlider";
import TechLuxurySlider from "./TechLuxurySlider";

const App = () => {
  return (
    <div style={{ backgroundColor: "#000" }}>
      {/* Each slider rendered one by one */}
      <BeastCarousel />
      {/* <CoverflowSlider /> */}
      <TimeRiftSlider />
      <CreativeSlider />
      <EliteSlider />
      <LuxurySlider />
      <QuantumOrbitSlider />
      <KineticSlider />
      <TechLuxurySlider />
    </div>
  );
};

export default App;
