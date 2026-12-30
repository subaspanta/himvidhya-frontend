import React from "react";

export const AppLogoMark: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="4 4 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* An H whose crossbar is a mountain peak. */}
    <path
      d="M9 24V8M23 24V8M9 18L16 12L23 18"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
