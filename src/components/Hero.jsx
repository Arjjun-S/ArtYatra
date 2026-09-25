import React, { useRef, useLayoutEffect } from "react";
import { gsap, createHeroEntranceTimeline } from "../animations/timeline";

export default function Hero({ onScrollClick }) {
  const containerRef = useRef(null);
  const labelRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const scrollHintRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      createHeroEntranceTimeline({
        label: labelRef.current,
        heading: headingRef.current,
        subtext: subtextRef.current,
        scrollHint: scrollHintRef.current
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollClick = () => {
    if (onScrollClick) {
      onScrollClick();
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
      });
    }
  };

  return (
    <section ref={containerRef} className="hero-section" aria-label="ArtYatra Introduction">
      {/* Top spacer to balance vertical layout */}
      <div />

      {/* Main Hero Editorial Content */}
      <div className="hero-content">
        <p ref={labelRef} className="hero-label label-caps">
          A Visual Journey Through Indian Art
        </p>

        <h1 ref={headingRef} className="hero-heading serif-title">
          Art<span className="yatra">Yatra</span>
        </h1>

        <p ref={subtextRef} className="hero-subtext">
          A journey through thousands of years of Indian art, craft, architecture
          and cultural expression.
        </p>
      </div>

      {/* Scroll indicator with micro-interaction */}
      <div
        ref={scrollHintRef}
        className="hero-footer"
        onClick={handleScrollClick}
        role="button"
        tabIndex={0}
        aria-label="Scroll down to begin exploring the artifact"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleScrollClick()}
      >
        <span className="hero-scroll-hint">Scroll to begin ↓</span>
        <div className="hero-scroll-line" aria-hidden="true" />
      </div>
    </section>
  );
}
