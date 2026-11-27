"use client";

import { useReducedMotion } from "framer-motion";

interface CircularStampProps {
  text?: string;
  className?: string;
}

/**
 * Rotating circular studio emblem with central four-point sparkle mark.
 */
export function CircularStamp({
  text = "INDEPENDENT • DIGITAL STUDIO • SYSTEMS • ",
  className = "",
}: CircularStampProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex h-24 w-24 items-center justify-center select-none sm:h-28 sm:w-28 ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className={`h-full w-full ${prefersReduced ? "" : "animate-spin-slow"}`}
      >
        <defs>
          <path
            id="studio-stamp-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#F3EEE6"
          fillOpacity="0.82"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="2.4"
        >
          <textPath href="#studio-stamp-circle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center four-point geometric star mark */}
      <svg
        viewBox="0 0 24 24"
        className="absolute h-5 w-5 text-text-primary"
        fill="currentColor"
      >
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </svg>
    </div>
  );
}
