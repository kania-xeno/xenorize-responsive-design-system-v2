import React from 'react';

/**
 * Tonga — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Tonga (node 2:2984)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#F0F0F0, #D80027).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Tonga({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2984)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M7.8261 6.26088V4.69568H6.26085V6.26088H4.69565V7.82613H6.26085V9.39134H7.8261V7.82613H9.3913V6.26088H7.8261Z" fill="#D80027"/>
        <path d="M12 0V12C5.37262 12 2.73867 12 0 12C0 18.6274 5.37262 24 12 24C18.6274 24 24 18.6274 24 12C24 5.37262 18.6274 0 12 0Z" fill="#D80027"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2984">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
