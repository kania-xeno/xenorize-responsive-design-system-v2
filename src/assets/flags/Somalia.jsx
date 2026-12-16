import React from 'react';

/**
 * Somalia — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Somalia (node 2:2411)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 2 filled paths (#338AF3, #F0F0F0).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Somalia({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2411)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#338AF3"/>
        <path d="M12 6.26086L13.295 10.2466H17.4858L14.0954 12.7099L15.3904 16.6957L12 14.2323L8.60949 16.6957L9.90455 12.7099L6.51404 10.2466H10.7049L12 6.26086Z" fill="#F0F0F0"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2411">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
