/**
 * Map normalized progress (0.0 to 1.0) to frame index (0 to totalFrames - 1)
 */
export function getFrameIndexFromProgress(progress, totalFrames = 100) {
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.min(totalFrames - 1, Math.floor(clamped * (totalFrames - 1)));
}

/**
 * Preload frames with concurrency and return cancel cleanup function
 */
export function preloadFrames({
  totalFrames,
  getFrameUrl,
  onFirstFrameLoaded,
  onProgress,
  onComplete
}) {
  let isCancelled = false;
  const images = new Array(totalFrames);
  let loadedCount = 0;

  // Immediate frame 0 load
  const firstImg = new Image();
  firstImg.src = getFrameUrl(0);
  images[0] = firstImg;
  firstImg.onload = () => {
    if (isCancelled) return;
    if (onFirstFrameLoaded) onFirstFrameLoaded(firstImg);
  };

  // Preload remaining frames
  for (let i = 1; i < totalFrames; i++) {
    const img = new Image();
    img.src = getFrameUrl(i);
    images[i] = img;

    const onLoadOrError = () => {
      if (isCancelled) return;
      loadedCount++;
      const pct = Math.round((loadedCount / (totalFrames - 1)) * 100);
      if (onProgress) onProgress(pct);
      if (loadedCount >= totalFrames - 1 && onComplete) {
        onComplete(images);
      }
    };

    img.onload = onLoadOrError;
    img.onerror = onLoadOrError;
  }

  return {
    images,
    cancel: () => {
      isCancelled = true;
    }
  };
}
