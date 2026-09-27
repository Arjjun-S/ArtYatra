import React, { useRef, useEffect } from "react";
import { gsap } from "../animations/scrollTimeline";
import { createSectionScrollTimeline } from "../animations/scrollTimeline";
import ArtifactMedia from "./ArtifactMedia";
import ArtifactInfo from "./ArtifactInfo";

export default function ArtifactSection({ artifact, onActive }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const mediaRef = useRef(null);
  const infoRef = useRef(null);

  const primaryTextRef = useRef(null);
  const catalogueTextRef = useRef(null);
  const curatorialTextRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      createSectionScrollTimeline({
        sectionEl: sectionRef.current,
        stageEl: stageRef.current,
        primaryTextEl: primaryTextRef.current,
        catalogueTextEl: catalogueTextRef.current,
        curatorialTextEl: curatorialTextRef.current,
        panelEl: panelRef.current,
        // Fallbacks for compatibility
        narrativeTextEl: curatorialTextRef.current,
        technicalTextEl: catalogueTextRef.current,
        onProgress: (prog) => {
          if (mediaRef.current?.updateProgress) {
            mediaRef.current.updateProgress(prog);
          }
        },
        onActive: () => onActive && onActive(artifact)
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [artifact, onActive]);

  return (
    <section
      id={artifact.id}
      ref={sectionRef}
      className={`artifact-experience ${artifact.isPlaceholder ? "placeholder-experience" : ""}`}
      style={{ backgroundColor: artifact.backgroundColor || "var(--bg-primary)" }}
      aria-label={`${artifact.title || artifact.name} Section`}
    >
      <div
        ref={stageRef}
        className="artifact-sticky-stage"
        style={{ backgroundColor: artifact.backgroundColor || "var(--bg-primary)" }}
      >
        {/* Visual Media (Canvas Sequence, Painting Zoom, Architecture, or Placeholder) */}
        <ArtifactMedia ref={mediaRef} artifact={artifact} />

        {/* Editorial Text Annotations Layer */}
        <ArtifactInfo
          ref={infoRef}
          artifact={artifact}
          primaryRef={primaryTextRef}
          catalogueRef={catalogueTextRef}
          curatorialRef={curatorialTextRef}
          panelRef={panelRef}
        />
      </div>
    </section>
  );
}
