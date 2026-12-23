import React from "react";

/**
 * ChevronDoubleLeft — "chevron-double-left" icon from Icon System V.2.0.0
 * Variant: filled=off, stroke=1, radius=0, join=round (variantId 9:2547, componentSetId 9:2491)
 *
 * Read-only extraction from the official Icon System master (2026-12-23). In the master the vectors are stored
 * right-facing and the variant node itself carries a horizontal flip (relativeTransform scale x = -1), so the
 * master RENDERS left-facing. The flip is baked into the paths below (mirrored about x=12), 24x24 frame, two arms:
 *   M 10 8 L 6 12 L 10 16 and M 17 8 L 13 12 L 17 16
 * Rendered direction: left (<<). Do NOT mirror this icon in the consumer; it already points left.
 * Color inherited via `currentColor` (stroke only, no fill).
 */
export default function ChevronDoubleLeft(props) {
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
        d="M 10 8 L 6 12 L 10 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 17 8 L 13 12 L 17 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
