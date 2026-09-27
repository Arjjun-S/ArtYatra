import React, { useRef, useEffect, useCallback, useImperativeHandle, forwardRef } from "react";
import { preloadFrames, getFrameIndexFromProgress } from "../animations/frameSequence";

const FrameSequence = forwardRef(({ artifact, progress = 0 }, ref) => {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);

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

  const drawFrame = useCallback(
    (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const totalFrames = artifact.totalFrames || 100;
      const images = imagesRef.current;

      // Nearest loaded frame fallback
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

      // Fill canvas background
      ctx.fillStyle = artifact.backgroundColor || "#F2EEDC";
      ctx.fillRect(0, 0, width, height);

      // Compute contain dimensions
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;

      // Responsive scale factor with breathing room
      const scaleMultiplier = window.innerWidth <= 768 ? 0.90 : 0.84;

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

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Expose direct update method for GSAP scroll ticks without React re-renders
  useImperativeHandle(ref, () => ({
    updateProgress: (prog) => {
      const idx = getFrameIndexFromProgress(prog, artifact.totalFrames || 100);
      drawFrame(idx);
    }
  }));

  // Preload frame images
  useEffect(() => {
    const totalFrames = artifact.totalFrames || 100;
    const preloader = preloadFrames({
      totalFrames,
      getFrameUrl,
      onFirstFrameLoaded: () => {
        handleResize();
        drawFrame(0);
      }
    });

    imagesRef.current = preloader.images;

    return () => {
      preloader.cancel();
    };
  }, [artifact, getFrameUrl, handleResize, drawFrame]);

  // Handle ResizeObserver & window resize
  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);

    const observer = new ResizeObserver(() => {
      handleResize();
    });

    if (canvasRef.current?.parentElement) {
      observer.observe(canvasRef.current.parentElement);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, [handleResize]);

  return (
    <div className="canvas-container">
      <canvas
        ref={canvasRef}
        className="artifact-canvas"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
});

FrameSequence.displayName = "FrameSequence";

export default FrameSequence;
