import React from 'react'

import { frameworks, site } from '@/lib/site'
import { text } from '@/lib/text'

import { GuideRow } from './GuideRow'

export function Guides(): React.JSX.Element {
  return (
    <section aria-labelledby='guides' className='flex flex-col gap-3'>
      <h2 id='guides' className='text-ink-12 text-sm'>
        {text.guidesTitle}
      </h2>
      <ul className='card surface-card divide-line divide-y-[0.5px] overflow-hidden'>
        {frameworks.map((item) => (
          <GuideRow key={item.id} framework={item} />
        ))}
      </ul>
      <p className='text-ink-11 text-xs'>
        {text.guidesNote}
        <a
          href={site.guidesRepo}
          className='text-ink-12 underline underline-offset-4'
        >
          {text.guidesRepo}
        </a>
        {text.period}
      </p>
    </section>
  )
}
