import React, { useEffect, useState } from "react";

export default function ProgressIndicator({ artifact }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsScrolled(scrollTop > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentNumber = artifact ? artifact.number || artifact.index : "01";
  const totalNumber = artifact ? artifact.totalArtifacts || "10" : "10";
  const periodText = artifact ? artifact.period.toUpperCase() : "INDUS VALLEY CIVILIZATION";
  const artifactName = artifact ? artifact.name : "Dancing Girl";

  return (
    <>
      {/* Top Hairline Scroll Progress Bar */}
      <div className="museum-progress-track" aria-hidden="true">
        <div
          className="museum-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Persistent Fixed Museum Navigation */}
      <header className={`museum-header ${isScrolled ? "scrolled" : ""}`}>
        <a href="#top" className="museum-brand" aria-label="ArtYatra Home">
          <span className="brand-title serif-title">ArtYatra</span>
          <span className="brand-tag">Digital Archive</span>
        </a>

        <div className="header-timeline">
          <div className="header-artifact-info">
            <span className="timeline-period-badge">
              {periodText}
            </span>
            <span className="header-artifact-name">
              {artifactName}
            </span>
          </div>

          <div
            className="timeline-index-wrap"
            aria-label={`Artifact ${currentNumber} of ${totalNumber}`}
          >
            <span className="timeline-current key-num">{currentNumber}</span>
            <span className="timeline-divider" aria-hidden="true" />
            <span className="timeline-total">{totalNumber}</span>
          </div>
        </div>
      </header>
    </>
  );
}
