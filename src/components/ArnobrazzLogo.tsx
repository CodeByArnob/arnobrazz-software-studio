import React from "react";

export function ArnobrazzLogo({
  size = 36,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="16"
        fill="#151514"
        stroke="rgba(238, 232, 220, 0.18)"
        strokeWidth="1.5"
      />
      {/* Architectural A Frame */}
      <path
        d="M16.5 48.5L29.4 15.5H35.6L48.5 48.5H41.3L32.5 24.8L23.7 48.5H16.5Z"
        fill="#EEE8DC"
      />
      {/* Precision Vermilion Prism Crossbar */}
      <path
        d="M24.2 39.2L32.5 31.8L40.8 39.2L32.5 43.2L24.2 39.2Z"
        fill="#EB5939"
      />
      {/* Apex Node */}
      <circle cx="32.5" cy="18.5" r="2" fill="#EB5939" />
    </svg>
  );
}
