import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "../animations/timeline";
import { createArtifactRotationTimeline } from "../animations/artifactRotation";
import ArtifactInfo from "./ArtifactInfo";

export default function ArtifactViewer({ artifact, onActive }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const infoRef = useRef(null);

  const primaryTextRef = useRef(null);
  const narrativeTextRef = useRef(null);
  const technicalTextRef = useRef(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);

  // In-memory array of HTMLImageElement objects
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);

  // Helper to generate frame image URL
  const getFrameUrl = useCallback(
    (index) => {
      const frameNum = String(index + 1).padStart(3, "0");
      const prefix = artifact.framePrefix || "frame-";
      const ext = artifact.frameExtension || ".png";
      const basePath = import.meta.env.BASE_URL || "/";
      const rawPath = artifact.framePath || "artifacts/";
      const cleanPath = rawPath.startsWith(basePath)
        ? rawPath
        : `${basePath}${rawPath.replace(/^\//, "")}`;
      return `${cleanPath}${prefix}${frameNum}${ext}`;
    },
    [artifact]
  );

  // Draw a specific frame to canvas with nearest-frame fallback
  const drawFrame = useCallback(
    (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const totalFrames = artifact.totalFrames || 100;
      const images = imagesRef.current;

      // Find nearest loaded image if target frame isn't loaded yet
      let img = images[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const left = frameIndex - offset;
          const right = frameIndex + offset;
          if (left >= 0 && images[left]?.complete && images[left]?.naturalWidth > 0) {
            img = images[left];
            break;
          }
          if (right < totalFrames && images[right]?.complete && images[right]?.naturalWidth > 0) {
            img = images[right];
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) {
        return;
      }

      currentFrameRef.current = frameIndex;

      const width = canvas.width;
      const height = canvas.height;

      // Fill canvas with exact background color
      ctx.fillStyle = artifact.backgroundColor || "#ece6cf";
      ctx.fillRect(0, 0, width, height);

      // Compute "contain" dimensions
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;

      // Give generous museum breathing room
      const scaleMultiplier = window.innerWidth <= 768 ? 0.90 : 0.82;

      let drawWidth, drawHeight;
      if (canvasRatio > imgRatio) {
        drawHeight = height * scaleMultiplier;
        drawWidth = drawHeight * imgRatio;
      } else {
        drawWidth = width * scaleMultiplier;
        drawHeight = drawWidth / imgRatio;
      }

      const drawX = (width - drawWidth) / 2;
      const drawY = (height - drawHeight) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    },
    [artifact]
  );

  // Resize canvas to match display size and DPI
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Preload frame images
  useEffect(() => {
    let isCancelled = false;
    const totalFrames = artifact.totalFrames || 100;
    const images = new Array(totalFrames);
    imagesRef.current = images;

    let loadedCount = 0;

    // 1. Immediately load frame 0 to render as early as possible
    const firstImg = new Image();
    firstImg.src = getFrameUrl(0);
    images[0] = firstImg;
    firstImg.onload = () => {
      if (isCancelled) return;
      handleResize();
      drawFrame(0);
    };

    // 2. Preload all remaining frames in parallel
    for (let i = 0; i < totalFrames; i++) {
      if (i === 0) continue;
      const img = new Image();
      img.src = getFrameUrl(i);
      images[i] = img;

      const onImageLoadOrError = () => {
        if (isCancelled) return;
        loadedCount++;
        const progress = Math.round((loadedCount / (totalFrames - 1)) * 100);
        setLoadingProgress(progress);

        if (loadedCount >= totalFrames - 1) {
          setIsPreloaded(true);
        }
      };

      img.onload = onImageLoadOrError;
      img.onerror = onImageLoadOrError;
    }

    return () => {
      isCancelled = true;
    };
  }, [artifact, getFrameUrl, handleResize, drawFrame]);

  // Setup ResizeObserver and window resize listener
  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);

    const observer = new ResizeObserver(() => {
      handleResize();
    });

    if (stageRef.current) {
      observer.observe(stageRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, [handleResize]);

  // GSAP ScrollTrigger timeline orchestration via reusable artifactRotation module
  useEffect(() => {
    if (!sectionRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      createArtifactRotationTimeline({
        sectionEl: sectionRef.current,
        stageEl: stageRef.current,
        totalFrames: artifact.totalFrames || 100,
        onFrameUpdate: drawFrame,
        primaryTextEl: primaryTextRef.current,
        narrativeTextEl: narrativeTextRef.current,
        technicalTextEl: technicalTextRef.current,
        onActive: () => onActive && onActive(artifact)
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [artifact, drawFrame, onActive]);

  return (
    <section
      id={artifact.id}
      ref={sectionRef}
      className="artifact-experience"
      style={{ backgroundColor: artifact.backgroundColor || "var(--bg-primary)" }}
      aria-label={`${artifact.name} Scroll-Controlled Viewer`}
    >
      <div
        ref={stageRef}
        className="artifact-sticky-stage"
        style={{ backgroundColor: artifact.backgroundColor || "var(--bg-primary)" }}
      >
        {/* Preloader Subtle Progress Indicator */}
        {!isPreloaded && (
          <div className="canvas-loader" aria-hidden="true">
            <span className="sub-caps">Loading Study Frames</span>
            <div className="loader-bar-bg">
              <div
                className="loader-bar-fill"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* High-DPI Centered Canvas */}
        <div className="canvas-container">
          <canvas
            ref={canvasRef}
            className="artifact-canvas"
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* Editorial Text Annotations Layer */}
        <ArtifactInfo
          ref={infoRef}
          artifact={artifact}
          primaryRef={primaryTextRef}
          narrativeRef={narrativeTextRef}
          technicalRef={technicalTextRef}
        />
      </div>
    </section>
  );
}
