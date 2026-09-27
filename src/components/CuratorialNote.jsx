import React, { forwardRef } from "react";

const CuratorialNote = forwardRef(({ artifact }, ref) => {
  return (
    <div ref={ref} className="curatorial-note" aria-label="Curatorial Note">
      <div className="curatorial-heading">
        <span className="label-caps">Curatorial Note</span>
      </div>
      <p className="curatorial-paragraph">{artifact.description}</p>

      {artifact.curatorialNotes && artifact.curatorialNotes.length > 0 && (
        <div className="curatorial-notes-list">
          {artifact.curatorialNotes.slice(0, 2).map((note, idx) => (
            <div key={idx} className="curatorial-note-item">
              <span className="note-label">{note.title}</span>
              <span className="note-desc">{note.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

CuratorialNote.displayName = "CuratorialNote";

export default CuratorialNote;
