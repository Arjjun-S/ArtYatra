import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const barRef = useRef(null);
  const percentRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const progressTracker = { value: 0 };
    const duration = prefersReducedMotion ? 0.4 : 1.8;

    // Track critical initial asset loading (First Dancing Girl frame + fonts)
    let assetsReady = false;

    const img = new Image();
    img.src = "/artifacts/dancing-girl/frame-001.png";
    const checkAssets = () => {
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          assetsReady = true;
        });
      } else {
        assetsReady = true;
      }
    };
    img.onload = checkAssets;
    img.onerror = checkAssets;

    // Safety fallback: ensure assets are deemed ready within 2.5 seconds
    const fallbackTimer = setTimeout(() => {
      assetsReady = true;
    }, 2500);

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline({
        onComplete: () => {
          clearTimeout(fallbackTimer);
          // When 100% is reached, hold briefly for approx 300ms, then fade out
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: prefersReducedMotion ? 0.3 : 0.85,
            ease: "power2.inOut",
            delay: prefersReducedMotion ? 0.1 : 0.3,
            onComplete: () => {
              setIsVisible(false);
              if (onComplete) onComplete();
            }
          });
        }
      });

      // 1. Title fade-in (starts slightly transparent, fades in slowly and smoothly)
      masterTl.fromTo(
        titleRef.current,
        { opacity: 0.15, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: prefersReducedMotion ? 0.2 : 0.8,
          ease: "power2.out"
        }
      );

      // 2. Progress line gradually fills & percentage smoothly updates from 0 to 100
      masterTl.to(
        progressTracker,
        {
          value: 100,
          duration: duration,
          ease: "power1.inOut",
          onUpdate: () => {
            const currentPct = Math.round(progressTracker.value);
            if (percentRef.current) {
              percentRef.current.textContent = `LOADING  ${currentPct}%`;
            }
            if (barRef.current) {
              barRef.current.style.width = `${progressTracker.value}%`;
            }
          }
        },
        "-=0.3"
      );
    }, containerRef);

    return () => {
      clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="cinematic-loader-container"
      aria-label="Loading ArtYatra Experience"
      role="status"
    >
      <div className="cinematic-loader-content">
        {/* Title */}
        <h1 ref={titleRef} className="cinematic-loader-title">
          ARTYATRA
        </h1>

        {/* Very thin horizontal progress line */}
        <div className="cinematic-loader-line-track" aria-hidden="true">
          <div ref={barRef} className="cinematic-loader-line-fill" />
        </div>

        {/* Loading percentage status */}
        <div ref={percentRef} className="cinematic-loader-status">
          LOADING  0%
        </div>
      </div>
    </div>
  );
}
