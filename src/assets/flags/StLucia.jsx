import React from 'react';

/**
 * St. Lucia — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → St. Lucia (node 2:2979)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 4 filled paths (#338AF3, #F3F3F3, #333333, #FFDA44).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function StLucia({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2979)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#338AF3"/>
        <path d="M7.56522 16.1739H16.4348L12 5.73914L7.56522 16.1739Z" fill="#F3F3F3"/>
        <path d="M9.10645 15.1305L12 8.54883L14.8935 15.1305H9.10645Z" fill="#333333"/>
        <path d="M7.56522 16.1739H16.4348L12 12L7.56522 16.1739Z" fill="#FFDA44"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2979">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
