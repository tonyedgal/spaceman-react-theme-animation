import { QueryClientProvider } from '@tanstack/react-query'
import React from 'react'

import { queryClient } from '@/lib/query-client'

import { EffectProvider } from './EffectProvider'
import { ThemeRoot } from './ThemeRoot'

export function AppRoot(): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <EffectProvider>
        <ThemeRoot />
      </EffectProvider>
    </QueryClientProvider>
  )
}
