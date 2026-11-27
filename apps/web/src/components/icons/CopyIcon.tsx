import React from 'react'

export function CopyIcon({
  className,
}: Readonly<{ className?: string }>): React.JSX.Element {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden
      className={className}
    >
      <rect x='5.25' y='5.25' width='8' height='8' rx='1.75' />
      <path d='M10.75 5.25V4a1.25 1.25 0 0 0-1.25-1.25H4A1.25 1.25 0 0 0 2.75 4v5.5A1.25 1.25 0 0 0 4 10.75h1.25' />
    </svg>
  )
}
