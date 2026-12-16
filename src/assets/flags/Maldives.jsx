import React from 'react';

/**
 * Maldives — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Maldives (node 2:2137)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#D80027, #6DA544, #F0F0F0).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Maldives({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2137)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#D80027"/>
        <path d="M4.17389 6.26086H19.8261V17.7391H4.17389V6.26086Z" fill="#6DA544"/>
        <path d="M13.9325 15.3913C12.0596 15.3913 10.5412 13.8729 10.5412 12C10.5412 10.127 12.0596 8.60867 13.9325 8.60867C14.5165 8.60867 15.066 8.75633 15.5457 9.0163C14.7931 8.28032 13.764 7.82605 12.6282 7.82605C10.3231 7.82605 8.45428 9.69477 8.45428 11.9999C8.45428 14.3051 10.3231 16.1738 12.6282 16.1738C13.764 16.1738 14.7932 15.7196 15.5457 14.9836C15.066 15.2436 14.5165 15.3913 13.9325 15.3913Z" fill="#F0F0F0"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2137">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
