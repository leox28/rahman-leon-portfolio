"use client";

import { useId } from "react";

/**
 * Custom "RL" monogram logo — a gradient badge with an interlocking
 * lettermark. Used in the navbar, hero, and footer.
 */
export default function Logo({ size = 40 }: { size?: number }) {
  const id = useId();
  const gid = `rl-grad-${id.replace(/:/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Rahman Leon logo"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c5cff" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill={`url(#${gid})`} />
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="13"
        fill="none"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />
      <text
        x="24"
        y="31.5"
        textAnchor="middle"
        fontFamily="var(--font-sora), system-ui, sans-serif"
        fontSize="19"
        fontWeight="800"
        letterSpacing="-1"
        fill="#ffffff"
      >
        RL
      </text>
    </svg>
  );
}