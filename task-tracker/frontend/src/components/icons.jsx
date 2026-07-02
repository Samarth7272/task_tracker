import React from "react";

/* A hand-drawn-style compass/stamp mark used as the board's logo accent. */
export function StampMark({ className = "" }) {
  return (
    <svg
      className={`stamp-mark ${className}`}
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="28" cy="26" r="26" stroke="currentColor" strokeWidth="5.0" />
      <circle cx="28" cy="26" r="20" stroke="currentColor" strokeWidth="3" strokeDasharray="3 4" />
      <path
        d="M26 12 L29 22 L39 22 L31 28 L34 38 L26 32 L18 38 L21 28 L13 22 L23 22 Z"
        stroke="currentColor"
        strokeWidth="1.9"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Simple line-art shipping crate used on the empty state. */
export function CrateIllustration({ className = "" }) {
  return (
    <svg
      className={`crate-illustration ${className}`}
      width="120"
      height="100"
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 34 L60 16 L108 34 L60 52 Z" />
        <path d="M12 34 V72 L60 90 V52 Z" />
        <path d="M108 34 V72 L60 90 V52 Z" />
        <path d="M12 34 L60 52 L108 34" strokeDasharray="4 4" />
        <path d="M36 25 L84 43" strokeDasharray="3 3" opacity="0.5" />
      </g>
      <circle className="crate-pulse" cx="60" cy="52" r="4" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

/* Small conveyor/arrow flourish used near the stats. */
export function ConveyorArrow({ className = "" }) {
  return (
    <svg
      className={`conveyor-arrow ${className}`}
      width="20"
      height="14"
      viewBox="0 0 28 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 7 H23 M17 1 L23 7 L17 13"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
