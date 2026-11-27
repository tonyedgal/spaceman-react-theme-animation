import React from 'react'

export function CheckIcon({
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
      <path d='m3.25 8.5 3 3 6.5-7' />
    </svg>
  )
}
