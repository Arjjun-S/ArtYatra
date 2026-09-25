import React, { forwardRef } from "react";
import FrameSequence from "./FrameSequence";

const PaintingViewer = forwardRef(({ artifact, progress }, ref) => {
  // Padmapani, Jahangir, and Madhubani are equipped with sequential detail inspection frames
  return <FrameSequence ref={ref} artifact={artifact} progress={progress} />;
});

PaintingViewer.displayName = "PaintingViewer";

export default PaintingViewer;
