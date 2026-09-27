import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Creates the master pinned scroll timeline for any ArtYatra artifact section.
 * Progression:
 * 1. Artwork appears on canvas
 * 2. Section number + period + title + date fade/slide in
 * 3. Catalogue Details fades/slides in
 * 4. Curatorial Note fades/slides in
 * 5. Continuous frame scrubbing
 * 6. Subtle transition to next artifact
 */
export function createSectionScrollTimeline({
  sectionEl,
  stageEl,
  onProgress,
  primaryTextEl,
  narrativeTextEl,
  technicalTextEl,
  catalogueTextEl,
  curatorialTextEl,
  panelEl,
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

  // 1. Progress driver (0 to 1) across duration 10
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
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      0.8
    );
  }

  // 3. Phase 2 Reveal: Catalogue Details (and outer panel)
  const targetCatalogueEl = catalogueTextEl || technicalTextEl;
  if (panelEl) {
    masterTl.fromTo(
      panelEl,
      { opacity: 0, y: 15, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power2.out" },
      2.4
    );
  } else if (targetCatalogueEl) {
    masterTl.fromTo(
      targetCatalogueEl,
      { opacity: 0, y: 15, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power2.out" },
      2.4
    );
  }

  if (targetCatalogueEl && panelEl) {
    masterTl.fromTo(
      targetCatalogueEl,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" },
      2.5
    );
  }

  // 4. Phase 3 Reveal: Curatorial Note
  const targetCuratorialEl = curatorialTextEl || narrativeTextEl;
  if (targetCuratorialEl) {
    masterTl.fromTo(
      targetCuratorialEl,
      { opacity: 0, y: 12, scale: 0.99 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power2.out" },
      4.0
    );
  }

  // 5. Gentle transition towards end of section
  if (primaryTextEl) {
    masterTl.to(
      primaryTextEl,
      { opacity: 0.25, y: -8, duration: 1.0, ease: "power2.in" },
      8.8
    );
  }

  const exitTarget = panelEl || targetCatalogueEl || targetCuratorialEl;
  if (exitTarget) {
    masterTl.to(
      exitTarget,
      { opacity: 0.25, y: -8, duration: 1.0, ease: "power2.in" },
      8.8
    );
  }

  return masterTl;
}

export { gsap, ScrollTrigger };
