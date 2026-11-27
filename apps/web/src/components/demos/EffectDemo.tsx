import React from 'react'

import { effects, useEffectChoice } from '@/lib/effect'
import { useTanStackTheme } from '@space-man/react-theme-animation'

import { Segmented } from '../Segmented'
import { DemoCard } from './DemoCard'

const effectOptions = effects.map((item) => ({
  value: item.type,
  label: item.label,
}))

export function EffectDemo(): React.JSX.Element {
  const { effect, setEffect } = useEffectChoice()
  const { resolvedTheme, switchTheme } = useTanStackTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <DemoCard
      code='effects'
      index='01'
      title='Seven transitions'
      description='Pick an effect, then switch the theme from the button.'
    >
      <Segmented
        label='Transition effect'
        options={effectOptions}
        value={effect}
        onChange={setEffect}
        wrap
      />
      <button
        type='button'
        onClick={(event) => {
          switchTheme(next, {
            element: event.currentTarget,
            animationOff: event.detail === 0,
          }).catch(() => undefined)
        }}
        className='press btn btn-primary'
      >
        {`Switch to ${next}`}
      </button>
    </DemoCard>
  )
}
