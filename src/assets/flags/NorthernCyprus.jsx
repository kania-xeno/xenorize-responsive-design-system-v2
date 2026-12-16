import React from 'react';

/**
 * Northern Cyprus — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Northern Cyprus (node 2:2290)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 5 filled paths (#F0F0F0, #D80027).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function NorthernCyprus({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2290)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M2.90339 4.17389C2.48231 4.66294 2.10004 5.1862 1.76123 5.73909H22.2387C21.8999 5.1862 21.5176 4.66289 21.0965 4.17389H2.90339Z" fill="#D80027"/>
        <path d="M2.90334 19.8261H21.0965C21.5176 19.3371 21.8999 18.8138 22.2387 18.2609H1.76123C2.1 18.8138 2.48226 19.3371 2.90334 19.8261V19.8261Z" fill="#D80027"/>
        <path d="M10.4644 9.8056L11.449 11.1624L13.0435 10.6454L12.0574 12.001L13.0419 13.3577L11.4479 12.8387L10.4618 14.1944L10.4628 12.5181L8.86877 11.9991L10.4634 11.482L10.4644 9.8056Z" fill="#D80027"/>
        <path d="M7.77731 15.3913C5.90437 15.3913 4.38599 13.8729 4.38599 12C4.38599 10.127 5.90437 8.60867 7.77731 8.60867C8.36127 8.60867 8.91079 8.75633 9.39051 9.0163C8.63793 8.28032 7.6087 7.82605 6.47296 7.82605C4.16774 7.82605 2.29907 9.69477 2.29907 11.9999C2.29907 14.3051 4.16779 16.1738 6.47296 16.1738C7.6087 16.1738 8.63793 15.7196 9.39051 14.9836C8.91079 15.2436 8.36132 15.3913 7.77731 15.3913Z" fill="#D80027"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2290">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
