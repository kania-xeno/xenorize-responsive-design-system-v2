import React from 'react';

/**
 * Luxembourg — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Luxembourg (node 2:3942)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#F0F0F0, #D80027, #338AF3).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Luxembourg({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3942)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M11.9999 0C6.84037 0 2.44185 3.2565 0.746338 7.82611H23.2536C21.558 3.2565 17.1595 0 11.9999 0V0Z" fill="#D80027"/>
        <path d="M11.9999 24.0001C17.1595 24.0001 21.558 20.7436 23.2536 16.174H0.746338C2.44185 20.7436 6.84037 24.0001 11.9999 24.0001Z" fill="#338AF3"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3942">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
