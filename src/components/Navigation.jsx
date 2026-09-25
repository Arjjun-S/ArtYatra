import React, { useEffect, useState } from "react";

export default function Navigation({ activeArtifact }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentNum = activeArtifact ? activeArtifact.number || activeArtifact.index : "01";
  const totalNum = activeArtifact ? activeArtifact.totalArtifacts || "10" : "10";
  const periodText = activeArtifact ? activeArtifact.period.toUpperCase() : "INDIAN ART HERITAGE";

  return (
    <>
      {/* Subtle Top Hairline Progress Line */}
      <div className="museum-progress-track" aria-hidden="true">
        <div
          className="museum-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Minimal Fixed Navigation */}
      <header className={`museum-header ${isScrolled ? "scrolled" : ""}`}>
        <a href="#top" className="museum-brand" aria-label="ArtYatra Home">
          <span className="brand-title serif-title">ARTYATRA</span>
        </a>

        <div className="header-timeline">
          <span className="timeline-period-badge">
            {periodText}
          </span>

          <div
            className="timeline-index-wrap"
            aria-label={`Artifact ${currentNum} of ${totalNum}`}
          >
            <span className="timeline-current key-num">{currentNum}</span>
            <span className="timeline-divider" aria-hidden="true" />
            <span className="timeline-total">{totalNum}</span>
          </div>
        </div>
      </header>
    </>
  );
}
