import React from 'react';

/**
 * Benin — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Benin (node 2:3348)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#D80027, #FFDA44, #6DA544).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Benin({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3348)">
        <path d="M7.82605 10.9565L8.86953 23.5866C9.86764 23.8557 10.9168 24 11.9999 24C18.6273 24 23.9999 18.6274 23.9999 12L7.82605 10.9565Z" fill="#D80027"/>
        <path d="M7.82605 12L8.86949 0.413391C9.86764 0.144375 10.9168 0 11.9999 0C18.6273 0 23.9999 5.37262 23.9999 12H7.82605Z" fill="#FFDA44"/>
        <path d="M0 11.9999C0 17.5443 3.76036 22.2095 8.86955 23.5865V0.41333C3.76036 1.79033 0 6.45561 0 11.9999Z" fill="#6DA544"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3348">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
