import React, { forwardRef } from "react";
import CatalogueDetails from "./CatalogueDetails";
import CuratorialNote from "./CuratorialNote";

const ArtifactInfo = forwardRef(
  (
    {
      artifact,
      primaryRef,
      catalogueRef,
      curatorialRef,
      panelRef,
      // Backwards compatibility props if called by existing code
      narrativeRef,
      technicalRef
    },
    ref
  ) => {
    const studyType =
      artifact.mediaType === "painting"
        ? "Detail & Pigment Study"
        : artifact.mediaType === "architecture"
        ? "Architectural Study"
        : artifact.isPlaceholder
        ? "Heritage Monograph"
        : "360° Rotational Study";

    const resolvedCatalogueRef = catalogueRef || technicalRef;
    const resolvedCuratorialRef = curatorialRef || narrativeRef;

    return (
      <div ref={ref} className="editorial-overlay" aria-hidden="false">
        {/* Phase 1: Artifact Period, Name & Date (Bottom Left) */}
        <div ref={primaryRef} className="annotation-block-primary">
          <div className="annotation-epoch-index">
            <span className="annotation-num">{artifact.number || artifact.index}</span>
            <span className="timeline-divider" aria-hidden="true" />
            <span className="annotation-period">{artifact.period}</span>
          </div>

          <h2 className="annotation-title serif-title">
            {artifact.title || artifact.name}
          </h2>
          <p className="annotation-date">{artifact.date}</p>
        </div>

        {/* Phase 2: Museum Information Container (Catalogue Details + Curatorial Note) */}
        <div ref={panelRef} className="artifact-information-panel">
          <CatalogueDetails ref={resolvedCatalogueRef} artifact={artifact} />
          <div className="information-panel-divider" aria-hidden="true" />
          <CuratorialNote ref={resolvedCuratorialRef} artifact={artifact} />
        </div>

        {/* Subtle Study Label at the base */}
        <div className="rotation-guide" aria-hidden="true">
          <span className="rotation-line" />
          <span>{studyType}</span>
          <span className="rotation-line" />
        </div>
      </div>
    );
  }
);

ArtifactInfo.displayName = "ArtifactInfo";

export default ArtifactInfo;
