import React from 'react'

import { colorThemes } from '@/lib/site'

import { ColorSwatch } from './ColorSwatch'
import { DemoCard } from './DemoCard'

export function ColorDemo(): React.JSX.Element {
  return (
    <DemoCard
      title='Color themes'
      description='Palettes animate with the same transition as dark mode.'
    >
      <div
        role='radiogroup'
        aria-label='Color theme'
        className='xs:grid-cols-2 font-ui grid grid-cols-1 gap-1.5 sm:grid-cols-3 md:grid-cols-2'
      >
        {colorThemes.map((name) => (
          <ColorSwatch key={name} name={name} />
        ))}
      </div>
    </DemoCard>
  )
}
