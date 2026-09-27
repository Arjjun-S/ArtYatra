import React, { forwardRef } from "react";

const CatalogueDetails = forwardRef(({ artifact }, ref) => {
  const fields = [
    { label: "Period", value: artifact.period },
    { label: "Date", value: artifact.date },
    { label: "Type", value: artifact.type },
    { label: "Location", value: artifact.location },
    { label: "Material", value: artifact.material },
    { label: "Dimensions", value: artifact.dimensions }
  ].filter((item) => Boolean(item.value));

  return (
    <div ref={ref} className="catalogue-details" aria-label="Catalogue Details">
      <div className="catalogue-heading">
        <span className="label-caps">Catalogue Details</span>
      </div>
      <div className="catalogue-grid">
        {fields.map((field) => (
          <div key={field.label} className="catalogue-entry">
            <span className="catalogue-label">{field.label}</span>
            <span className="catalogue-value">{field.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

CatalogueDetails.displayName = "CatalogueDetails";

export default CatalogueDetails;
