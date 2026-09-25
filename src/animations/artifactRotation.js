import { gsap, ScrollTrigger } from "./timeline";

/**
 * Creates a reusable GSAP ScrollTrigger timeline for any ArtYatra artifact turntable experience.
 * 
 * Rules:
 * - Exactly ONE smooth 360-degree rotation in ONE direction.
 * - Pinned stage over a long scroll distance (400vh - 500vh).
 * - Progressive editorial text reveals synchronized with rotational milestones.
 * - Zero React state updates on scroll ticks; pure GSAP object tweening.
 */
export function createArtifactRotationTimeline({
  sectionEl,
  stageEl,
  totalFrames,
  onFrameUpdate,
  primaryTextEl,
  narrativeTextEl,
  technicalTextEl,
  onActive
}) {
  const frameTracker = { frame: 0 };

  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: "top top",
      end: "bottom bottom",
      pin: stageEl,
      scrub: 0.5,
      anticipatePin: 1,
      onEnter: () => onActive && onActive(true),
      onEnterBack: () => onActive && onActive(true)
    }
  });

  // 1. Strict 360-degree turntable rotation: linear progression 0 -> (totalFrames - 1)
  masterTl.to(
    frameTracker,
    {
      frame: totalFrames - 1,
      ease: "none",
      duration: 10,
      onUpdate: () => {
        const frameIndex = Math.min(
          totalFrames - 1,
          Math.max(0, Math.round(frameTracker.frame))
        );
        onFrameUpdate(frameIndex);
      }
    },
    0
  );

  // 2. Phase 1: Artifact Epoch & Title Reveal (1.2 to 3.8)
  if (primaryTextEl) {
    masterTl.fromTo(
      primaryTextEl,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      1.2
    );
    masterTl.to(
      primaryTextEl,
      { opacity: 0.85, duration: 1 },
      3.5
    );
  }

  // 3. Phase 2: Curatorial Narrative & Cultural Significance (3.8 to 6.5)
  if (narrativeTextEl) {
    masterTl.fromTo(
      narrativeTextEl,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      3.8
    );
    masterTl.to(
      narrativeTextEl,
      { opacity: 0.25, duration: 1 },
      6.5
    );
  }

  // 4. Phase 3: Archaeological Details & Catalogue Specifications (6.5 to 9.2)
  if (technicalTextEl) {
    masterTl.fromTo(
      technicalTextEl,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      6.5
    );
  }

  return masterTl;
}
