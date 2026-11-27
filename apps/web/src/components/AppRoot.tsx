import React from 'react'

import { EffectProvider } from './EffectProvider'
import { ThemeRoot } from './ThemeRoot'

export function AppRoot(): React.JSX.Element {
  return (
    <EffectProvider>
      <ThemeRoot />
    </EffectProvider>
  )
}
