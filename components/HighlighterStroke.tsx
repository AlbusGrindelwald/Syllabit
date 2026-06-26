"use client";

import React from "react";

interface HighlighterStrokeProps {
  children: React.ReactNode;
  variant?: "yellow" | "coral";
  className?: string;
  animated?: boolean;
}

export default function HighlighterStroke({
  children,
  variant = "yellow",
  className = "",
  animated = false,
}: HighlighterStrokeProps) {
  const color = variant === "coral" ? "#FF5C4D" : "#FFD93D";

  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        className={`absolute -bottom-1 left-[-4px] right-[-4px] h-[10px] overflow-visible pointer-events-none ${
          animated ? "highlighter-animated" : ""
        }`}
        viewBox="0 0 200 10"
        preserveAspectRatio="none"
      >
        <path
          d="M2,7 C20,4 45,9 70,6 C95,3 115,8 140,5 C160,3 180,7 198,5"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
          className={animated ? "highlighter-path" : ""}
        />
      </svg>
    </span>
  );
}
