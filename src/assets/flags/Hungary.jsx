import React from 'react';

/**
 * Hungary — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Hungary (node 2:3726)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#F0F0F0, #D80027, #6DA544).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Hungary({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3726)">
        <path d="M0.746391 7.82608C0.264047 9.12611 0 10.5321 0 12C0 13.4678 0.264047 14.8739 0.746391 16.1739L12 17.2173L23.2536 16.1739C23.736 14.8739 24 13.4678 24 12C24 10.5321 23.736 9.12611 23.2536 7.82608L12 6.78259L0.746391 7.82608Z" fill="#F0F0F0"/>
        <path d="M12 0C6.84049 0 2.44193 3.2565 0.74646 7.82611H23.2537C21.5581 3.2565 17.1596 0 12 0V0Z" fill="#D80027"/>
        <path d="M12 24.0001C17.1596 24.0001 21.5581 20.7436 23.2537 16.174H0.74646C2.44193 20.7436 6.84049 24.0001 12 24.0001V24.0001Z" fill="#6DA544"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3726">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
