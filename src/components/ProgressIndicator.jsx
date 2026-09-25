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
          <span className="timeline-period-badge">
            {artifact.period.toUpperCase()}
          </span>

          <div className="timeline-index-wrap" aria-label="Artifact 1 of 10">
            <span className="timeline-current">{artifact.index}</span>
            <span className="timeline-divider" aria-hidden="true" />
            <span className="timeline-total">{artifact.totalArtifacts}</span>
          </div>
        </div>
      </header>
    </>
  );
}
