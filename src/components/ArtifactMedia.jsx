import React, { forwardRef } from "react";
import FrameSequence from "./FrameSequence";
import PaintingViewer from "./PaintingViewer";
import ArchitectureViewer from "./ArchitectureViewer";
import PlaceholderMedia from "./PlaceholderMedia";

const ArtifactMedia = forwardRef(({ artifact, progress }, ref) => {
  if (artifact.isPlaceholder) {
    return <PlaceholderMedia artifact={artifact} />;
  }

  switch (artifact.mediaType) {
    case "painting":
      return <PaintingViewer ref={ref} artifact={artifact} progress={progress} />;
    case "architecture":
      return <ArchitectureViewer ref={ref} artifact={artifact} progress={progress} />;
    case "turntable":
    default:
      return <FrameSequence ref={ref} artifact={artifact} progress={progress} />;
  }
});

ArtifactMedia.displayName = "ArtifactMedia";

export default ArtifactMedia;
