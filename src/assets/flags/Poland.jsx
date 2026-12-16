import React from 'react';

/**
 * Poland — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Poland (node 2:3352)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 2 filled paths (#F0F0F0, #D80027).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Poland({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3352)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M24 12C24 18.6274 18.6274 24 12 24C5.37262 24 0 18.6274 0 12" fill="#D80027"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3352">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
