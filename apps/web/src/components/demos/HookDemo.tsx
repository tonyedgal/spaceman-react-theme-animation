import React from 'react'

import { text } from '@/lib/text'
import { useTanStackTheme } from '@space-man/react-theme-animation'

import { DemoCard } from './DemoCard'

export function HookDemo(): React.JSX.Element {
  const { theme, resolvedTheme, colorTheme, isHydrated } = useTanStackTheme()
  const show = (value: string): string => (isHydrated ? `'${value}'` : '–')

  const rows = [
    ['theme', theme],
    ['resolvedTheme', resolvedTheme],
    ['colorTheme', colorTheme],
  ] as const

  return (
    <DemoCard
      code='hook'
      index='04'
      title='One hook'
      description='Read and set everything from the same hook in any framework.'
    >
      <pre className='text-ink-11 w-full max-w-72 overflow-x-auto font-mono text-[13px] leading-6'>
        <code>
          <span className='text-ink-12'>{text.hookName}</span>
          {text.hookOpen}
          {rows.map(([key, value]) => (
            <span key={key} className='block pl-[2ch]'>
              {`${key}: `}
              <span className='text-accent-11'>{show(value)}</span>
              {text.comma}
            </span>
          ))}
          {text.hookClose}
        </code>
      </pre>
    </DemoCard>
  )
}
