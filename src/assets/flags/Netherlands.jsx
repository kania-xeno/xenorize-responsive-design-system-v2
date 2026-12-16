import React from 'react';

/**
 * Netherlands — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Netherlands (node 2:2552)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#F0F0F0, #A2001D, #0052B4).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Netherlands({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2552)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M12 0C6.84043 0 2.44191 3.2565 0.746399 7.82611H23.2537C21.5581 3.2565 17.1596 0 12 0V0Z" fill="#A2001D"/>
        <path d="M12 24.0001C17.1596 24.0001 21.5581 20.7436 23.2536 16.174H0.746399C2.44191 20.7436 6.84043 24.0001 12 24.0001Z" fill="#0052B4"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2552">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
