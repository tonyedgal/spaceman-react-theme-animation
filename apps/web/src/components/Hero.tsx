import React from 'react'

import { site } from '@/lib/site'
import { text } from '@/lib/text'

import { GetStarted } from './GetStarted'

export function Hero(): React.JSX.Element {
  return (
    <section className='flex flex-col gap-5'>
      <h1 className='text-ink-11 text-display tracking-display max-md:text-display-sm text-balance'>
        {text.heroLead}
        <span className='text-ink-12'>{text.heroKey}</span>
        {text.heroTail}
      </h1>
      <p className='text-ink-11 max-w-measure text-sm text-pretty'>
        {text.heroBody}
      </p>
      <div className='flex gap-2 max-md:flex-col max-md:gap-3'>
        <GetStarted className='max-md:w-full' />
        <a href={site.npm} className='press btn btn-secondary max-md:w-full'>
          {text.viewOnNpm}
        </a>
      </div>
    </section>
  )
}
