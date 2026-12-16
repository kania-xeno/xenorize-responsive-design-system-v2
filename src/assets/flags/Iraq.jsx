import React from 'react';

/**
 * Iraq — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Iraq (node 2:4039)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 6 filled paths (#F0F0F0, #A2001D, black, #496E2D).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Iraq({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_4039)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#F0F0F0"/>
        <path d="M11.9999 0C6.84037 0 2.44185 3.2565 0.746338 7.82611H23.2536C21.558 3.2565 17.1595 0 11.9999 0V0Z" fill="#A2001D"/>
        <path d="M11.9999 24.0001C17.1595 24.0001 21.558 20.7436 23.2536 16.174H0.746338C2.44185 20.7436 6.84037 24.0001 11.9999 24.0001Z" fill="black"/>
        <path d="M9.13051 11.2173C9.12395 11.2173 9.11753 11.2178 9.11097 11.2179V11.2173H6.81704C6.93334 10.768 7.34106 10.4347 7.82617 10.4347V8.86951C6.38772 8.86951 5.21748 10.0398 5.21748 11.4782V12.7565V12.7826H9.11097H9.13051C9.27437 12.7826 9.39137 12.8996 9.39137 13.0434V13.5652H4.17395V15.1304H10.9566V13.0434C10.9566 12.0365 10.1374 11.2173 9.13051 11.2173V11.2173Z" fill="#496E2D"/>
        <path d="M13.0436 13.5652V8.86951H11.4784V15.1304H14.0871V13.5652H13.0436Z" fill="#496E2D"/>
        <path d="M18.2609 13.5652V8.86951H16.6957V13.5652H16.174V12H14.6088V15.1305H19.3044V13.5652H18.2609Z" fill="#496E2D"/>
      </g>
      <defs>
        <clipPath id="clip0_2_4039">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
