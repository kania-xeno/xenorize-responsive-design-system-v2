import React from 'react';

/**
 * Mali — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Mali (node 2:2348)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#FFDA44, #D80027, #6DA544).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Mali({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2348)">
        <path d="M16.1739 0.746391C14.8739 0.264047 13.4679 0 12 0C10.5322 0 9.12612 0.264047 7.82614 0.746391L6.78265 12L7.82614 23.2536C9.12612 23.736 10.5322 24 12 24C13.4679 24 14.8739 23.736 16.1739 23.2536L17.2174 12L16.1739 0.746391Z" fill="#FFDA44"/>
        <path d="M24 12C24 6.84049 20.7435 2.44193 16.1739 0.74646V23.2537C20.7435 21.5581 24 17.1596 24 12V12Z" fill="#D80027"/>
        <path d="M0 12C0 17.1596 3.2565 21.5581 7.82611 23.2537V0.74646C3.2565 2.44193 0 6.84049 0 12V12Z" fill="#6DA544"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2348">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
