import React, { forwardRef } from "react";

const ArtifactInfo = forwardRef(
  ({ artifact, primaryRef, narrativeRef, technicalRef }, ref) => {
    return (
      <div ref={ref} className="editorial-overlay" aria-hidden="false">
        {/* Phase 1: Artifact Period, Name & Date (Bottom Left) */}
        <div ref={primaryRef} className="annotation-block-primary">
          <div className="annotation-epoch-index">
            <span className="annotation-num">{artifact.number || artifact.index}</span>
            <span className="timeline-divider" aria-hidden="true" />
            <span className="annotation-period">{artifact.period}</span>
          </div>

          <h2 className="annotation-title serif-title">{artifact.name}</h2>
          <p className="annotation-date">{artifact.date}</p>
        </div>

        {/* Phase 2: Curatorial Narrative (Upper Right) */}
        <div ref={narrativeRef} className="annotation-block-narrative">
          <div className="narrative-header">
            <span className="label-caps">Curatorial Note</span>
          </div>
          <p className="narrative-paragraph">{artifact.description}</p>

          {artifact.curatorialNotes && (
            <div className="curatorial-notes-list">
              {artifact.curatorialNotes.slice(0, 2).map((note, idx) => (
                <div key={idx} className="curatorial-note-item">
                  <span className="note-label">{note.title}</span>
                  <span className="note-desc">{note.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Phase 3: Archaeological Details & Technical Catalogue (Bottom Right) */}
        <div ref={technicalRef} className="annotation-block-technical">
          <div className="technical-heading">
            <span>Catalogue Details</span>
            <span className="sub-caps">
              {artifact.curatorialRepository ? artifact.curatorialRepository.split(",")[0] : "Museum Archive"}
            </span>
          </div>

          <div className="technical-grid">
            {artifact.technicalDetails ? (
              artifact.technicalDetails.map((item, idx) => (
                <div key={idx} className="tech-spec-item">
                  <span className="tech-spec-label">{item.label}</span>
                  <span className="tech-spec-value">{item.value}</span>
                </div>
              ))
            ) : (
              <>
                <div className="tech-spec-item">
                  <span className="tech-spec-label">Location</span>
                  <span className="tech-spec-value">{artifact.location}</span>
                </div>
                <div className="tech-spec-item">
                  <span className="tech-spec-label">Medium</span>
                  <span className="tech-spec-value">{artifact.material}</span>
                </div>
                <div className="tech-spec-item">
                  <span className="tech-spec-label">Dimensions</span>
                  <span className="tech-spec-value">{artifact.dimensions}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Subtle Scroll / Rotation Hint at the base */}
        <div className="rotation-guide" aria-hidden="true">
          <span className="rotation-line" />
          <span>360° Rotational Study</span>
          <span className="rotation-line" />
        </div>
      </div>
    );
  }
);

ArtifactInfo.displayName = "ArtifactInfo";

export default ArtifactInfo;
