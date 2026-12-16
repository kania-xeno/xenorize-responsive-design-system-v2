import React from 'react';

/**
 * Republic of The Congo — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Republic of The Congo (node 2:2067)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 3 filled paths (#FFDA44, #D80027, #6DA544).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function RepublicOfTheCongo({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_2067)">
        <path d="M6.50492 22.6708L15.3205 15.3204L22.6708 6.50491C21.528 4.29016 19.7159 2.47709 17.5021 1.33282L8.67954 8.67958L1.33289 17.502C2.47706 19.7159 4.29013 21.528 6.50492 22.6708V22.6708Z" fill="#FFDA44"/>
        <path d="M20.4856 20.4856C24.2715 16.6997 24.9983 11.0139 22.6675 6.49768L6.49768 22.6675C11.0139 24.9983 16.6997 24.2715 20.4856 20.4856Z" fill="#D80027"/>
        <path d="M3.51436 3.51436C-0.271537 7.30026 -0.998285 12.9861 1.33248 17.5023L17.5023 1.33252C12.9861 -0.998335 7.30026 -0.271493 3.51436 3.51436V3.51436Z" fill="#6DA544"/>
      </g>
      <defs>
        <clipPath id="clip0_2_2067">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
