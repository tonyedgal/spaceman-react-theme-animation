import React from 'react'

export function ArrowIcon({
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
      <path d='M3.25 8h9.5M8.75 4l4 4-4 4' />
    </svg>
  )
}
