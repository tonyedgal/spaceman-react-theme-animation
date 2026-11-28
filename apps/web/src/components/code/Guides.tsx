import React from 'react'

import { frameworks, site } from '@/lib/site'
import { text } from '@/lib/text'

import { GuideRow } from './GuideRow'

const frameworkGuides = frameworks.filter((item) => item.kind === 'framework')

const spaGuides = frameworks.filter((item) => item.kind === 'spa')

export function Guides(): React.JSX.Element {
  return (
    <div className='flex flex-col gap-6'>
      <nav aria-labelledby='guides' className='flex flex-col gap-3'>
        <h2 id='guides' className='text-ink-12 text-sm'>
          {text.guidesTitle}
        </h2>
        <ul className='grid grid-cols-1 gap-2 md:grid-cols-2'>
          {frameworkGuides.map((item) => (
            <GuideRow key={item.id} framework={item} />
          ))}
        </ul>
      </nav>
      <nav aria-labelledby='spa-guide' className='flex flex-col gap-3'>
        <h2 id='spa-guide' className='text-ink-12 text-sm'>
          {text.spaTitle}
        </h2>
        <ul className='grid grid-cols-1 gap-2 md:grid-cols-2'>
          {spaGuides.map((item) => (
            <GuideRow key={item.id} framework={item} />
          ))}
        </ul>
        <p className='text-ink-11 text-xs'>
          {text.otherTools}
          <a
            href={site.guidesRepo}
            className='text-ink-12 decoration-ink-8 hover:decoration-ink-12 underline underline-offset-4'
          >
            {text.otherToolsLink}
          </a>
          {text.period}
        </p>
      </nav>
    </div>
  )
}
