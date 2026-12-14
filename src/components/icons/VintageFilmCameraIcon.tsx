import type { SVGProps } from 'react'

/** Stroke-style vintage movie camera (original mark; not a stock asset). */
export function VintageFilmCameraIcon({
  className,
  strokeWidth = 1.25,
  ...props
}: SVGProps<SVGSVGElement> & { strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M9 21 10.5 17M15 21 13.5 17M12 17v4" />
      <rect x="4.5" y="11" width="12" height="6.25" rx="1.25" />
      <rect x="6.5" y="12.75" width="4.25" height="3" rx="0.5" />
      <circle cx="8.25" cy="8" r="2.6" />
      <circle cx="13.75" cy="8" r="2.6" />
      <circle cx="8.25" cy="8" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="13.75" cy="8" r="0.55" fill="currentColor" stroke="none" />
      <path d="M16.5 13.25h1.75l2.75 2v2.5l-2.75 2H16.5v-6.5z" />
      <circle cx="19.9" cy="15.5" r="1.35" />
      <path d="M4.5 14.25H3M3 14.25v2M3 16.25h1.25" />
    </svg>
  )
}