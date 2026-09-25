import React, { forwardRef } from "react";
import FrameSequence from "./FrameSequence";

const ArchitectureViewer = forwardRef(({ artifact, progress }, ref) => {
  // Taj Mahal is equipped with 100 architectural inspection frames
  return <FrameSequence ref={ref} artifact={artifact} progress={progress} />;
});

ArchitectureViewer.displayName = "ArchitectureViewer";

export default ArchitectureViewer;
