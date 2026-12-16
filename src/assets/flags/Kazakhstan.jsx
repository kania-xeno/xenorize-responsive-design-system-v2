import React from 'react';

/**
 * Kazakhstan — country flag asset (SVG component)
 *
 * Source: Assets V.2.0.0 → ↪️ ❖ Country Flags → Kazakhstan (node 2:3869)
 * Natural size: 24×24px (circular flag icon).
 * Structure: 4 filled paths (#338AF3, #FFDA44).
 *
 * Asset colors are asset-owned — do NOT apply DS tokens to fill values.
 */
export default function Kazakhstan({ width = 24, height = 24 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_2_3869)">
        <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#338AF3"/>
        <path d="M18.7827 12.1305H5.21741C5.21741 13.067 6.03308 13.8261 6.9695 13.8261H6.91306C6.91306 14.7627 7.6722 15.5218 8.60872 15.5218C8.60872 16.4583 9.36786 17.2175 10.3044 17.2175H13.6957C14.6322 17.2175 15.3913 16.4583 15.3913 15.5218C16.3279 15.5218 17.087 14.7627 17.087 13.8261H17.0306C17.9669 13.8261 18.7827 13.067 18.7827 12.1305V12.1305Z" fill="#FFDA44"/>
        <path d="M16.6956 9.91309C16.6956 12.5064 14.5933 14.6087 12 14.6087C9.40662 14.6087 7.30432 12.5064 7.30432 9.91309" fill="#338AF3"/>
        <path d="M15.5866 9.91299L14.1211 10.6024L14.9015 12.0218L13.3101 11.7173L13.1084 13.3249L12 12.1425L10.8915 13.3249L10.6899 11.7173L9.09845 12.0217L9.87883 10.6023L8.41333 9.91299L9.87888 9.22365L9.09845 7.80432L10.6898 8.10872L10.8915 6.5011L12 7.68352L13.1085 6.5011L13.3101 8.10872L14.9015 7.80432L14.1211 9.22369L15.5866 9.91299Z" fill="#FFDA44"/>
      </g>
      <defs>
        <clipPath id="clip0_2_3869">
          <rect width="24" height="24" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}
