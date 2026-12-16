import React from 'react';

/**
 * Samoa — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Samoa (node 2:2010)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 7 filled paths (#D80027, #0052B4, #F0F0F0).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Samoa({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2010)">
        <path d="M24 12C24 18.6274 18.6274 24 12 24C5.37262 24 0 18.6274 0 12C4.12172 7.87828 7.61737 4.38263 12 0C18.6274 0 24 5.37262 24 12Z" fill="#D80027"/>
        <path d="M12 12C12 5.37262 12 4.59131 12 0C5.37262 0 0 5.37262 0 12H12Z" fill="#0052B4"/>
        <path d="M9.61195 7.82611L9.80625 8.424H10.4348L9.92625 8.79342L10.1205 9.39131L9.61195 9.0218L9.10336 9.39131L9.29766 8.79342L8.78906 8.424H9.41766L9.61195 7.82611Z" fill="#F0F0F0"/>
        <path d="M6.4546 3.13043L6.77836 4.12695H7.82611L6.97843 4.74265L7.30229 5.73912L6.4546 5.12323L5.60696 5.73912L5.93077 4.74265L5.08313 4.12695H6.13079L6.4546 3.13043Z" fill="#F0F0F0"/>
        <path d="M9.58509 4.17389L9.90886 5.17045H10.9566L10.1089 5.78615L10.4327 6.78262L9.58509 6.16673L8.73745 6.78262L9.06126 5.78615L8.21362 5.17045H9.26128L9.58509 4.17389Z" fill="#F0F0F0"/>
        <path d="M7.1106 8.34778L7.43442 9.34429H8.48207L7.63443 9.96L7.95825 10.9565L7.1106 10.3406L6.26296 10.9565L6.58678 9.96L5.73914 9.34429H6.78684L7.1106 8.34778Z" fill="#F0F0F0"/>
        <path d="M4.36764 5.73914L4.69145 6.73565H5.73915L4.89147 7.35135L5.21528 8.34782L4.36764 7.73198L3.52004 8.34782L3.84381 7.35135L2.99622 6.73565H4.04387L4.36764 5.73914Z" fill="#F0F0F0"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2010">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
