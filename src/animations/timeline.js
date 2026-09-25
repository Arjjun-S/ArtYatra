import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin with GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Configure entrance animation for the Hero section
 */
export const createHeroEntranceTimeline = (heroElements) => {
  const { label, heading, subtext, scrollHint } = heroElements;
  const tl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 1.4 }
  });

  tl.to(label, {
    opacity: 1,
    y: 0,
    duration: 1.2,
    delay: 0.2
  })
    .to(
      heading,
      {
        opacity: 1,
        scale: 1,
        duration: 1.6,
        ease: "power2.out"
      },
      "-=0.9"
    )
    .to(
      subtext,
      {
        opacity: 1,
        y: 0,
        duration: 1.2
      },
      "-=1.1"
    )
    .to(
      scrollHint,
      {
        opacity: 1,
        y: 0,
        duration: 1.0
      },
      "-=0.7"
    );

  return tl;
};

export { gsap, ScrollTrigger };
