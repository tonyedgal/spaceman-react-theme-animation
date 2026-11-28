import React from 'react'

import { site } from '@/lib/site'
import { text } from '@/lib/text'

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className='border-line text-ink-10 border-t-hairline flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-6 text-xs'>
      <span>
        {text.madeBy}
        <a
          href={site.author.url}
          className='text-ink-12 underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline'
        >
          {site.author.name}
        </a>
      </span>
      <nav aria-label='Links' className='flex gap-4'>
        <a href={site.github} className='hover:text-ink-12'>
          {text.github}
        </a>
        <a href={site.npm} className='hover:text-ink-12'>
          {text.npm}
        </a>
        <a href='/llms.txt' className='hover:text-ink-12'>
          {text.llms}
        </a>
      </nav>
    </footer>
  )
}
