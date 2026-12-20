import { useId } from 'react'

/**
 * Vector folded-page + four-point star mark matching AI4Paper's MakeIcon.swift geometry.
 */
export function Only3Mark({ size = 28, className = '' }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 760 760"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="206" y1="96" x2="487" y2="539" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#64C1FF" />
          <stop offset="100%" stopColor="#3D61E6" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="302" y1="0" x2="586" y2="412" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6F72FF" />
          <stop offset="100%" stopColor="#2E2DA5" />
        </linearGradient>
        <linearGradient id={`${id}-c`} x1="487" y1="76" x2="803" y2="539" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#71B8FF" />
          <stop offset="100%" stopColor="#493DDE" />
        </linearGradient>
      </defs>
      <g transform="translate(-124, -40) scale(1.0, 1.0)">
        {/* Back folded layer */}
        <path
          d="M 206 168 L 487 295 L 487 611 L 206 481 Z"
          fill={`url(#${id}-a)`}
          stroke={`url(#${id}-a)`}
          strokeWidth="44"
          strokeLinejoin="round"
        />
        {/* Middle offset layer */}
        <path
          d="M 302 110 L 586 249 L 586 564 L 302 426 Z"
          fill={`url(#${id}-b)`}
          stroke={`url(#${id}-b)`}
          strokeWidth="44"
          strokeLinejoin="round"
          opacity="0.92"
        />
        {/* Right folded wing */}
        <path
          d="M 487 295 L 803 148 L 803 467 L 487 611 Z"
          fill={`url(#${id}-c)`}
          stroke={`url(#${id}-c)`}
          strokeWidth="44"
          strokeLinejoin="round"
        />
        {/* Four-point AI star */}
        <path
          d="M 656 268 Q 668 353 756 368 Q 668 383 656 468 Q 644 383 556 368 Q 644 353 656 268 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  )
}
