import React from 'react';

/**
 * Tanzania — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Tanzania (node 2:4069)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 4 filled paths (#FFDA44, black, #6DA544, #338AF3).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Tanzania({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_4069)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#FFDA44"/>
        <path d="M3.51471 20.4853C4.0181 20.9887 4.55519 21.4376 5.11858 21.8329L21.8328 5.11863C21.4376 4.55524 20.9887 4.01814 20.4853 3.51475C19.9818 3.01136 19.4448 2.56249 18.8814 2.16724L2.16724 18.8815C2.56239 19.4448 3.01136 19.9819 3.51471 20.4853V20.4853Z" fill="black"/>
        <path d="M3.51471 3.51465C-0.271007 7.30047 -0.997804 12.986 1.33296 17.5021L17.5021 1.33295C12.986 -0.997814 7.30048 -0.27097 3.51471 3.51465V3.51465Z" fill="#6DA544"/>
        <path d="M20.4853 20.4853C24.271 16.6996 24.9978 11.014 22.6671 6.49792L6.49792 22.6671C11.0139 24.9978 16.6995 24.271 20.4853 20.4853Z" fill="#338AF3"/>
      </g>
      <defs>
        <clipPath id="clip0_2_4069">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
