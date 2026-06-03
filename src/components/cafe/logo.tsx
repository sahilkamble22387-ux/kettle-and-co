'use client'

export function KettleLogo({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Kettle body */}
      <path
        d="M30 55C30 42.85 39.85 33 52 33H68C80.15 33 90 42.85 90 55V80C90 85.52 85.52 90 80 90H40C34.48 90 30 85.52 30 80V55Z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Kettle lid */}
      <path
        d="M45 33C45 28.58 48.58 25 53 25H67C71.42 25 75 28.58 75 33"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Lid knob */}
      <circle cx="60" cy="22" r="4" fill="currentColor" />
      {/* Spout */}
      <path
        d="M90 55H98C100.21 55 102 56.79 102 59V67C102 69.21 100.21 71 98 71H90"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* Handle */}
      <path
        d="M30 50H22C17.58 50 14 53.58 14 58V72C14 76.42 17.58 80 22 80H30"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Steam wisps */}
      <path
        d="M50 25C50 25 47 18 50 13C53 8 50 3 50 3"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M60 22C60 22 57 15 60 10C63 5 60 0 60 0"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M70 25C70 25 67 18 70 13C73 8 70 3 70 3"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {/* Kettle highlight */}
      <path
        d="M38 50C38 46.69 40.69 44 44 44H56"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      {/* Base/rim */}
      <rect x="35" y="88" width="50" height="4" rx="2" fill="currentColor" opacity="0.7" />
    </svg>
  )
}

export function KettleLogoMark({ className = '', size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Minimalist kettle silhouette */}
      <path
        d="M25 52C25 41.5 33.5 33 44 33H56C66.5 33 75 41.5 75 52V72C75 76.42 71.42 80 67 80H33C28.58 80 25 76.42 25 72V52Z"
        fill="currentColor"
      />
      {/* Lid */}
      <path d="M38 33C38 29.13 41.13 26 45 26H55C58.87 26 62 29.13 62 33" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <circle cx="50" cy="23" r="3" fill="currentColor" />
      {/* Spout */}
      <path d="M75 52H82C84.21 52 86 53.79 86 56V62C86 64.21 84.21 66 82 66H75" stroke="currentColor" strokeWidth="2.5" fill="none" />
      {/* Handle */}
      <path d="M25 48H19C15.69 48 13 50.69 13 54V66C13 69.31 15.69 72 19 72H25" stroke="currentColor" strokeWidth="3.5" fill="none" />
      {/* Steam */}
      <path d="M43 22C43 22 41 16 43 12C45 8 43 4 43 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M50 20C50 20 48 14 50 10C52 6 50 2 50 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M57 22C57 22 55 16 57 12C59 8 57 4 57 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Base */}
      <rect x="30" y="79" width="40" height="3" rx="1.5" fill="currentColor" opacity="0.6" />
    </svg>
  )
}
