import React from 'react';

/**
 * Cuba — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Cuba (node 2:3060)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 6 filled paths (#F0F0F0, #0052B4, #D80027).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Cuba({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3060)">
        <path d="M12 23.9999C18.6273 23.9999 23.9999 18.6273 23.9999 12C23.9999 5.37256 18.6273 0 12 0C5.37256 0 0 5.37256 0 12C0 18.6273 5.37256 23.9999 12 23.9999Z" fill="#F0F0F0"/>
        <path d="M12.0001 0.00012207C8.07418 0.00012207 4.58883 1.88558 2.39954 4.80012H21.6005C19.4113 1.88553 15.9259 0.00012207 12.0001 0.00012207V0.00012207Z" fill="#0052B4"/>
        <path d="M12.0001 24C15.9259 24 19.4113 22.1145 21.6006 19.2H2.39954C4.58879 22.1145 8.07418 24 12.0001 24Z" fill="#0052B4"/>
        <path d="M0 12.0001C0 12.8221 0.082875 13.6246 0.240328 14.4001H23.7597C23.9172 13.6246 24 12.8221 24 12.0001C24 11.1781 23.9171 10.3756 23.7597 9.6001H0.240328C0.082875 10.3756 0 11.1781 0 12.0001V12.0001Z" fill="#0052B4"/>
        <path d="M3.51468 3.51477C-1.17156 8.201 -1.17156 15.799 3.51468 20.4853C5.45122 18.5488 7.31366 16.6863 11.9999 12.0001L3.51468 3.51477Z" fill="#D80027"/>
        <path d="M4.85682 8.86963L5.63373 11.261H8.14839L6.11415 12.739L6.89106 15.1304L4.85682 13.6524L2.8225 15.1304L3.59959 12.739L1.56531 11.261H4.07978L4.85682 8.86963Z" fill="#F0F0F0"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3060">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
