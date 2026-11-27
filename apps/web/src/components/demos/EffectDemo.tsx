import React from 'react'

import { useEffectChoice } from '@/lib/effect'
import { useTanStackTheme } from '@space-man/react-theme-animation'

import { DemoCard } from './DemoCard'
import { EffectPicker } from './EffectPicker'

export function EffectDemo(): React.JSX.Element {
  const { effect, setEffect } = useEffectChoice()
  const { resolvedTheme, switchTheme } = useTanStackTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <DemoCard
      title='Seven transitions'
      description='Pick an effect, then switch the theme from the button.'
    >
      <EffectPicker value={effect} onChange={setEffect} />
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
