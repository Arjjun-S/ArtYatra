import React from "react";
import ArtifactSection from "./ArtifactSection";

export default function Timeline({ artifacts, onActiveArtifactChange }) {
  return (
    <div className="art-yatra-timeline" aria-label="ArtYatra Interactive Artifact Timeline">
      {artifacts.map((artifact, index) => {
        const nextArtifact = artifacts[index + 1];
        const isPeriodChange =
          nextArtifact && nextArtifact.period !== artifact.period;

        return (
          <React.Fragment key={artifact.id}>
            {/* Unified Pinned Artifact Section */}
            <ArtifactSection
              artifact={artifact}
              onActive={onActiveArtifactChange}
            />

            {/* Subtle Chronological Transition Bridge */}
            {index < artifacts.length - 1 && (
              <div className="inter-artifact-transition" aria-hidden="true">
                <span className="transition-line" />
                <div className="transition-text">
                  <span className="transition-tag">
                    {isPeriodChange ? "EPOCH TRANSITION" : "CONTINUING HORIZON"}
                  </span>
                  <p className="transition-sub">
                    {isPeriodChange
                      ? `${artifact.period.toUpperCase()} → ${nextArtifact.period.toUpperCase()}`
                      : `${artifact.period.toUpperCase()}`}
                  </p>
                </div>
                <span className="transition-line" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
