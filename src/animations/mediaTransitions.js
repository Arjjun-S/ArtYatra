import gsap from "gsap";

/**
 * Subtle transition between artifacts
 */
export function animateSectionTransition(containerEl) {
  if (!containerEl) return null;

  return gsap.fromTo(
    containerEl,
    { opacity: 0.2, scale: 0.98 },
    {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerEl,
        start: "top 80%",
        end: "top 30%",
        scrub: true
      }
    }
  );
}
