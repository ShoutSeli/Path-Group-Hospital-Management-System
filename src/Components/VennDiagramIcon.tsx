import React from "react";

const VennDiagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className={className}
    fill="currentColor"
  >
    <circle cx="24" cy="32" r="16" fill="currentColor" opacity="0.6" />
    <circle cx="40" cy="32" r="16" fill="currentColor" opacity="0.6" />
  </svg>
);

export default VennDiagramIcon;
