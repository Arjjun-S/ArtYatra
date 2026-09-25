import React, { useRef } from "react";
import { artifacts } from "./data/artifacts";
import ProgressIndicator from "./components/ProgressIndicator";
import Hero from "./components/Hero";
import ArtifactViewer from "./components/ArtifactViewer";

export default function App() {
  const currentArtifact = artifacts[0];
  const artifactViewerRef = useRef(null);

  const handleHeroScrollClick = () => {
    if (artifactViewerRef.current) {
      artifactViewerRef.current.scrollIntoView({ behavior: "smooth" });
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
      <ProgressIndicator artifact={currentArtifact} />

      <main>
        {/* Full Viewport Minimal Hero */}
        <Hero onScrollClick={handleHeroScrollClick} />

        {/* Pinned 500vh Canvas Frame Sequence & Progressive Annotations */}
        <div ref={artifactViewerRef}>
          <ArtifactViewer artifact={currentArtifact} />
        </div>

        {/* Section Outro / Curatorial Closure */}
        <section className="section-transitional-footer" aria-label="Curatorial Conclusion">
          <blockquote className="transitional-quote">
            "When I first saw her I found it difficult, if not impossible, to believe
            that she was pre-historic; it completely upsets all previous ideas
            about early art."
          </blockquote>
          <cite className="transitional-author">
            — Sir John Marshall, Director-General of the Archaeological Survey of India (1931)
          </cite>
        </section>
      </main>
    </div>
  );
}
