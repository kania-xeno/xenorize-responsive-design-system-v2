import React from 'react';

/**
 * Ethiopia — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Ethiopia (node 2:4082)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 6 filled paths (#FFDA44, #D80027, #6DA544, #0052B4).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Ethiopia({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_4082)">
        <path d="M0 12C0 13.4679 0.264047 14.874 0.746437 16.174L12 17.2173L23.2536 16.174C23.736 14.874 24 13.4679 24 12C24 10.5522 23.7435 9.16441 23.2737 7.87942L12 6.78259L0.726281 7.87947C0.256453 9.16441 0 10.5522 0 12H0Z" fill="#FFDA44"/>
        <path d="M11.9999 24.0001C17.1595 24.0001 21.558 20.7436 23.2536 16.174H0.746338C2.44185 20.7436 6.84037 24.0001 11.9999 24.0001Z" fill="#D80027"/>
        <path d="M11.9999 0C6.84037 0 2.44185 3.2565 0.746338 7.82611H23.2536C21.558 3.2565 17.1595 0 11.9999 0V0Z" fill="#6DA544"/>
        <path d="M12 17.7391C15.1696 17.7391 17.7391 15.1696 17.7391 12C17.7391 8.83037 15.1696 6.26086 12 6.26086C8.83037 6.26086 6.26086 8.83037 6.26086 12C6.26086 15.1696 8.83037 17.7391 12 17.7391Z" fill="#0052B4"/>
        <path d="M11.9988 7.55579L13.0348 10.7443H16.3928L13.6751 12.715L14.7192 15.913L11.9988 13.9329L9.28244 15.9093L10.3224 12.715L7.60718 10.7443H10.9627L11.9988 7.55579Z" fill="#FFDA44"/>
        <path d="M16.1308 12.7936L12.8441 11.7256L14.8753 8.92993L14.0312 8.31653L11.9999 11.1123L9.96872 8.31658L9.1245 8.92989L11.1557 11.7257L7.86914 12.7935L8.19155 13.786L11.4782 12.7181V16.1739H12.5217V12.7181L15.8082 13.786L16.1308 12.7936Z" fill="#FFDA44"/>
      </g>
      <defs>
        <clipPath id="clip0_2_4082">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
