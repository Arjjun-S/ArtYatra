import React from "react";

export default function ClosingSection() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="closing-section" aria-label="Closing Section">
      <div className="closing-content">
        <span className="closing-label label-caps">The Journey Continues</span>

        <h2 className="closing-title serif-title">
          Art<span className="yatra">Yatra</span>
        </h2>

        <p className="closing-subtext serif-italic">
          A journey through India's visual heritage.
        </p>

        <button
          className="closing-back-button"
          onClick={handleBackToTop}
          aria-label="Return to beginning of journey"
        >
          <span>Return to Beginning ↑</span>
        </button>
      </div>
    </section>
  );
}
