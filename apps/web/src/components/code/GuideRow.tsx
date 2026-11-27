import React from 'react'

import type { Framework } from '@/lib/site'

import { ArrowIcon } from '../icons/ArrowIcon'

export function GuideRow({
  framework,
}: Readonly<{ framework: Framework }>): React.JSX.Element {
  return (
    <li>
      <a
        href={framework.guidePath}
        className='text-ink-12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-1 dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-3 flex min-h-12 items-center justify-between gap-4 px-4 text-sm transition-colors duration-150 ease-out'
      >
        <span>{framework.label}</span>
        <span className='text-ink-10 flex shrink-0 items-center gap-1 text-xs'>
          <span className='max-md:sr-only'>{framework.guidePath}</span>
          <ArrowIcon className='size-3' />
        </span>
      </a>
    </li>
  )
}
