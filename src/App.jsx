import React, { useRef, useState } from "react";
import { artifacts } from "./data/artifacts";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import ClosingSection from "./components/ClosingSection";
import Loader from "./components/Loader";

export default function App() {
  const [activeArtifact, setActiveArtifact] = useState(artifacts[0]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const timelineRef = useRef(null);

  const handleHeroScrollClick = () => {
    if (timelineRef.current) {
      timelineRef.current.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="art-yatra-app" id="top">
      {/* Cinematic Initial Loading Screen (Initial page load only) */}
      {isInitialLoading && (
        <Loader onComplete={() => setIsInitialLoading(false)} />
      )}

      {/* Minimal Fixed Navigation & Progress Track */}
      <Navigation activeArtifact={activeArtifact} />

      <main>
        {/* Full Viewport Opening Hero */}
        <Hero onScrollClick={handleHeroScrollClick} />

        {/* 10-Artifact Interactive Museum Timeline */}
        <div ref={timelineRef}>
          <Timeline
            artifacts={artifacts}
            onActiveArtifactChange={setActiveArtifact}
          />
        </div>

        {/* Section 25: Closing Section */}
        <ClosingSection />
      </main>
    </div>
  );
}
