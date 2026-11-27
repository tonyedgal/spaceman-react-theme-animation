import React from 'react'

import { text } from '@/lib/text'
import { useTanStackTheme } from '@space-man/react-theme-animation'

import { DemoCard } from './DemoCard'

export function OriginDemo(): React.JSX.Element {
  const { resolvedTheme, switchTheme } = useTanStackTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <DemoCard
      code='origin'
      index='03'
      bleed
      title='Any origin'
      description='Start the reveal from a button, a point or a screen edge.'
    >
      <button
        type='button'
        aria-label={`Switch to ${next} theme from where you tap`}
        onClick={(event) => {
          switchTheme(next, {
            origin: { x: event.clientX, y: event.clientY },
            animationOff: event.detail === 0,
          }).catch(() => undefined)
        }}
        className='group text-ink-11 relative grid min-h-56 w-full flex-1 cursor-crosshair place-items-center rounded-[7px] bg-[radial-gradient(var(--ink-6)_1px,transparent_1px)] bg-[size:12px_12px] text-xs'
      >
        <span className='bg-raised dark:bg-ink-4 rounded-full px-2.5 py-1 shadow-[var(--shadow-button-on)]'>
          {text.tapAnywhere}
        </span>
      </button>
    </DemoCard>
  )
}
