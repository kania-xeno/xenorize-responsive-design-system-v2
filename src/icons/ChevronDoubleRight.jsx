import React from "react";

/**
 * ChevronDoubleRight — "chevron-double-right" icon from Icon System V.2.0.0
 * Variant: filled=off, stroke=1, radius=0, join=round (variantId 9:2471, componentSetId 9:2415)
 *
 * Paths read from the official Icon System master (read-only, 2026-12-23), 24x24 frame, two arms:
 *   M 14 8 L 18 12 L 14 16 and M 7 8 L 11 12 L 7 16
 * Rendered direction: right (>>). Do NOT mirror this icon in the consumer; it already points right.
 * Color inherited via `currentColor` (stroke only, no fill).
 */
export default function ChevronDoubleRight(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M 7 8 L 11 12 L 7 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 14 8 L 18 12 L 14 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
