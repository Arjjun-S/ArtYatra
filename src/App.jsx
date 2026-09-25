import React, { useRef, useState } from "react";
import { artifacts } from "./data/artifacts";
import ProgressIndicator from "./components/ProgressIndicator";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";

export default function App() {
  const [activeArtifact, setActiveArtifact] = useState(artifacts[0]);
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
      {/* Persistent Museum Header & Progress Track */}
      <ProgressIndicator artifact={activeArtifact} />

      <main>
        {/* Full Viewport Minimal Hero */}
        <Hero onScrollClick={handleHeroScrollClick} />

        {/* Sequential Interactive Museum Timeline */}
        <div ref={timelineRef}>
          <Timeline
            artifacts={artifacts}
            onActiveArtifactChange={setActiveArtifact}
          />
        </div>

        {/* Section Outro / Curatorial Closure */}
        <section className="section-transitional-footer" aria-label="Curatorial Conclusion">
          <blockquote className="transitional-quote">
            "These Indus sculptures reveal an ancient civilizational sophistication—where bronze metallurgy
            and steatite carving reached aesthetic perfection more than four thousand years ago."
          </blockquote>
          <cite className="transitional-author">
            — ArtYatra Archaeological Survey & Heritage Archive
          </cite>
        </section>
      </main>
    </div>
  );
}
