import React from 'react';

/**
 * Burkina Faso — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Burkina Faso (node 2:3167)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#D80027, #6DA544, #FFDA44).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function BurkinaFaso({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3167)">
        <path d="M0 12C0 5.37262 5.37262 0 12 0C18.6274 0 24 5.37262 24 12C23.4783 12 12 13.5652 12 13.5652L0 12Z" fill="#D80027"/>
        <path d="M24 12C24 18.6274 18.6274 24 12 24C5.37262 24 0 18.6274 0 12" fill="#6DA544"/>
        <path d="M11.9999 7.82605L12.9064 10.616H15.8401L13.4667 12.3403L14.3732 15.1304L11.9999 13.4061L9.6266 15.1304L10.5332 12.3403L8.15979 10.616H11.0934L11.9999 7.82605Z" fill="#FFDA44"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3167">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
