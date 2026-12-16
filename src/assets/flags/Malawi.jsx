import React from 'react';

/**
 * Malawi — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Malawi (node 2:1974)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 4 filled paths (#D80027, black, #496E2D).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Malawi({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_1974)">
        <path d="M0 12C0 13.4678 0.264047 14.8739 0.746391 16.1739L12 16.6956L23.2536 16.1739C23.736 14.8739 24 13.4678 24 12C24 10.5321 23.736 9.12607 23.2536 7.82609L12 7.30432L0.746391 7.82604C0.264047 9.12607 0 10.5321 0 12H0Z" fill="#D80027"/>
        <path d="M12 0C6.84043 0 2.44191 3.2565 0.746399 7.82611H23.2537C21.5581 3.2565 17.1596 0 12 0V0Z" fill="black"/>
        <path d="M23.2536 16.1739H0.746399C2.44191 20.7435 6.84043 24 12 24C17.1596 24 21.5581 20.7435 23.2536 16.1739Z" fill="#496E2D"/>
        <path d="M15.5866 5.73915L14.1211 5.0498L14.9015 3.63048L13.3101 3.93493L13.1085 2.32721L12 3.50963L10.8915 2.32721L10.6898 3.93493L9.09845 3.63048L9.87888 5.0498L8.41333 5.73915H15.5866Z" fill="#D80027"/>
      </g>
      <defs>
        <clipPath id="clip0_2_1974">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
