import React from 'react'

import { frameworks } from '@/lib/site'
import { text } from '@/lib/text'

import { GuideRow } from './GuideRow'

export function Guides(): React.JSX.Element {
  return (
    <nav aria-labelledby='guides' className='flex flex-col gap-3'>
      <h2 id='guides' className='text-ink-12 text-sm'>
        {text.guidesTitle}
      </h2>
      <ul className='grid grid-cols-1 gap-2 md:grid-cols-3'>
        {frameworks.map((item) => (
          <GuideRow key={item.id} framework={item} />
        ))}
      </ul>
    </nav>
  )
}
