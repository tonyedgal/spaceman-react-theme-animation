import React from 'react'

import { site } from '@/lib/site'
import { text } from '@/lib/text'

import { GitHubIcon } from './icons/GitHubIcon'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader(): React.JSX.Element {
  return (
    <header className='flex h-14 items-center justify-between'>
      <a
        href='/'
        aria-label={`${site.name} home`}
        className='text-ink-12 flex items-center gap-2 text-sm'
      >
        <img
          src='/spaceman.webp'
          alt=''
          width={24}
          height={24}
          className='bg-ink-12 size-6 rounded-full'
        />
        <span>{text.wordmark}</span>
        <span className='text-ink-10 max-md:hidden'>{text.wordmarkSuffix}</span>
      </a>
      <div className='flex items-center gap-2'>
        <a
          href={site.github}
          aria-label='GitHub repository'
          className='press btn btn-secondary size-9 px-0 max-md:size-11'
        >
          <GitHubIcon />
        </a>
        <ThemeToggle />
      </div>
    </header>
  )
}
