import React from 'react'

import { colorThemes } from '@/lib/site'

import { ColorSwatch } from './ColorSwatch'
import { DemoCard } from './DemoCard'

export function ColorDemo(): React.JSX.Element {
  return (
    <DemoCard
      code='colors'
      index='02'
      title='Color themes'
      description='Palettes animate with the same transition as dark mode.'
    >
      <div
        role='radiogroup'
        aria-label='Color theme'
        className='grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-2'
      >
        {colorThemes.map((name) => (
          <ColorSwatch key={name} name={name} />
        ))}
      </div>
    </DemoCard>
  )
}
