import React from 'react';

/**
 * Senegal — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Senegal (node 2:1935)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 4 filled paths (#FFDA44, #496E2D, #D80027).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Senegal({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_1935)">
        <path d="M17.2174 1.19072C15.6397 0.427875 13.8698 0 12 0C10.1302 0 8.36025 0.427875 6.78262 1.19072L5.73914 12L6.78262 22.8093C8.36025 23.5721 10.1302 24 12 24C13.8698 24 15.6397 23.5721 17.2174 22.8093L18.2609 12L17.2174 1.19072Z" fill="#FFDA44"/>
        <path d="M11.9999 7.82611L13.0358 11.0145H16.3887L13.6763 12.9853L14.7123 16.1739L11.9999 14.2033L9.28747 16.1739L10.3236 12.9853L7.61127 11.0145H10.9639L11.9999 7.82611Z" fill="#496E2D"/>
        <path d="M6.78263 1.19116C2.76872 3.13212 0 7.24254 0 12C0 16.7575 2.76872 20.8679 6.78263 22.8089V1.19116Z" fill="#496E2D"/>
        <path d="M17.2174 1.19116V22.8089C21.2313 20.8679 24 16.7575 24 12C24 7.24254 21.2313 3.13212 17.2174 1.19116Z" fill="#D80027"/>
      </g>
      <defs>
        <clipPath id="clip0_2_1935">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
