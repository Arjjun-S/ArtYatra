import React, { useState, useEffect } from "react";

export default function PlaceholderMedia({ artifact }) {
  const [hasRealMedia, setHasRealMedia] = useState(false);
  const [mediaSrc, setMediaSrc] = useState(null);

  // Check if real media has been added to the folder without needing component restructuring
  useEffect(() => {
    let active = true;
    const testVideo = document.createElement("video");
    testVideo.src = `${artifact.mediaPath}video.mp4`;
    testVideo.onloadedmetadata = () => {
      if (active) {
        setMediaSrc(`${artifact.mediaPath}video.mp4`);
        setHasRealMedia(true);
      }
    };

    const testImg = new Image();
    testImg.src = `${artifact.mediaPath}frame-001.jpg`;
    testImg.onload = () => {
      if (active) {
        setMediaSrc(`${artifact.mediaPath}frame-001.jpg`);
        setHasRealMedia(true);
      }
    };

    return () => {
      active = false;
    };
  }, [artifact]);

  if (hasRealMedia && mediaSrc) {
    if (mediaSrc.endsWith(".mp4")) {
      return (
        <div className="museum-media-frame">
          <video
            src={mediaSrc}
            autoPlay
            loop
            muted
            playsInline
            className="museum-media-video"
          />
        </div>
      );
    }
    return (
      <div className="museum-media-frame">
        <img
          src={mediaSrc}
          alt={artifact.title || artifact.name}
          className="museum-media-image"
        />
      </div>
    );
  }

  return (
    <div
      className="museum-placeholder-container"
      aria-label={`${artifact.title} Media Coming Soon`}
    >
      <div className="museum-placeholder-frame">
        <div className="placeholder-corner top-left" />
        <div className="placeholder-corner top-right" />
        <div className="placeholder-corner bottom-left" />
        <div className="placeholder-corner bottom-right" />

        <div className="placeholder-inner-content">
          <span className="placeholder-number serif-title">{artifact.number}</span>
          <h3 className="placeholder-title serif-title">{artifact.title}</h3>
          <div className="placeholder-divider" />
          <span className="placeholder-status sub-caps">Media Coming Soon</span>
          <p className="placeholder-meta">
            {artifact.location.toUpperCase()} &bull; {artifact.date.toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
}
