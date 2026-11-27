import React from 'react'

import type { Framework } from '@/lib/site'

import { ArrowIcon } from '../icons/ArrowIcon'

export function GuideRow({
  framework,
}: Readonly<{ framework: Framework }>): React.JSX.Element {
  return (
    <li className='flex min-w-0'>
      <a
        href={framework.guidePath}
        className='press bg-raised dark:bg-ink-2 hover:bg-ink-1 dark:hover:bg-ink-3 flex min-h-16 min-w-0 flex-1 items-center justify-between gap-3 rounded-[var(--radius-container)] px-3.5 py-3 shadow-[var(--shadow-card)] transition-colors duration-150 ease-out max-md:min-h-14'
      >
        <span className='flex min-w-0 flex-col'>
          <span className='text-ink-12 text-sm'>{framework.label}</span>
          <span className='text-ink-10 text-xs text-pretty'>
            {framework.summary}
          </span>
        </span>
        <ArrowIcon className='text-ink-10 size-3.5 shrink-0' />
      </a>
    </li>
  )
}
