import React from "react";
import ArtifactViewer from "./ArtifactViewer";

export default function Timeline({ artifacts, onActiveArtifactChange }) {
  return (
    <div className="art-yatra-timeline" aria-label="ArtYatra Interactive Artifact Timeline">
      {artifacts.map((artifact, index) => (
        <React.Fragment key={artifact.id}>
          {/* Artifact Pinned Viewer */}
          <ArtifactViewer
            artifact={artifact}
            onActive={onActiveArtifactChange}
          />

          {/* Inter-Artifact Museum Transition Note */}
          {index < artifacts.length - 1 && (
            <div className="inter-artifact-transition" aria-hidden="true">
              <span className="transition-line" />
              <div className="transition-text">
                <span className="transition-tag">CHRONOLOGICAL TRANSITION</span>
                <p className="transition-sub">MOHENJO-DARO ARCHAEOLOGICAL HORIZON</p>
              </div>
              <span className="transition-line" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
