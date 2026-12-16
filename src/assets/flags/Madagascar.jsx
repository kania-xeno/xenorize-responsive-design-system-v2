import React from 'react';

/**
 * Madagascar — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Madagascar (node 2:1970)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#F0F0F0, #6DA544, #D80027).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Madagascar({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_1970)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M7.82611 12V23.2536C9.12605 23.736 10.5322 24 12 24C18.6274 24 24 18.6274 24 12C24 5.37263 7.82611 12 7.82611 12Z" fill="#6DA544"/>
        <path d="M12 0C10.5322 0 9.12605 0.264047 7.82611 0.746391V12H24C24 5.37262 18.6274 0 12 0Z" fill="#D80027"/>
      </g>
      <defs>
        <clipPath id="clip0_2_1970">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
