import React from 'react';

/**
 * Malta — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Malta (node 2:4005)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#F0F0F0, #D80027, #ACABB1).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Malta({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_4005)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M12 0C18.6274 0 24 5.37262 24 12C24 18.6274 18.6274 24 12 24" fill="#D80027"/>
        <path d="M8.3478 4.6957V3.13049H6.7826V4.6957H5.21735V6.2609H6.7826V7.82615H8.3478V6.2609H9.913V4.6957H8.3478Z" fill="#ACABB1"/>
      </g>
      <defs>
        <clipPath id="clip0_2_4005">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
