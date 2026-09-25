import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Creates the master pinned scroll timeline for any ArtYatra artifact section.
 */
export function createSectionScrollTimeline({
  sectionEl,
  stageEl,
  onProgress,
  primaryTextEl,
  narrativeTextEl,
  technicalTextEl,
  onActive
}) {
  const progressObj = { value: 0 };

  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: "top top",
      end: "bottom bottom",
      pin: stageEl,
      scrub: 0.5,
      anticipatePin: 1,
      onEnter: () => onActive && onActive(),
      onEnterBack: () => onActive && onActive()
    }
  });

  // 1. Progress driver (0 to 1)
  masterTl.to(
    progressObj,
    {
      value: 1,
      ease: "none",
      duration: 10,
      onUpdate: () => {
        if (onProgress) {
          onProgress(progressObj.value);
        }
      }
    },
    0
  );

  // 2. Phase 1 Text Reveal: Section number, period, artifact title, date
  if (primaryTextEl) {
    masterTl.fromTo(
      primaryTextEl,
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      1.0
    );
    masterTl.to(
      primaryTextEl,
      { opacity: 0.85, duration: 1.0 },
      3.5
    );
  }

  // 3. Phase 2 Text Reveal: Supporting curatorial narrative & observations
  if (narrativeTextEl) {
    masterTl.fromTo(
      narrativeTextEl,
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      3.8
    );
    masterTl.to(
      narrativeTextEl,
      { opacity: 0.25, duration: 1.0 },
      6.5
    );
  }

  // 4. Phase 3 Text Reveal: Archaeological metadata & specifications
  if (technicalTextEl) {
    masterTl.fromTo(
      technicalTextEl,
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      6.5
    );
  }

  return masterTl;
}

export { gsap, ScrollTrigger };
