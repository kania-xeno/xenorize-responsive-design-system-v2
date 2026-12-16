import React from 'react';

/**
 * Transnistria — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Transnistria (node 2:2796)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#A2001D, #6DA544).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Transnistria({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2796)">
        <path d="M23.5866 8.86955C22.2096 3.76036 17.5443 0 12 0C6.45567 0 1.79039 3.76036 0.413391 8.86955L12 9.39131L23.5866 8.86955Z" fill="#A2001D"/>
        <path d="M0.413391 15.1304C1.79039 20.2395 6.45567 24 12 24C17.5443 24 22.2096 20.2396 23.5866 15.1304L12 14.6086L0.413391 15.1304Z" fill="#A2001D"/>
        <path d="M23.5866 8.86951H0.413391C0.144375 9.86762 0 10.9168 0 12C0 13.0831 0.144375 14.1323 0.413391 15.1304H23.5867C23.8556 14.1323 24 13.0831 24 12C24 10.9168 23.8556 9.86762 23.5866 8.86951V8.86951Z" fill="#6DA544"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2796">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
