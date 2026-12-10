import { clsx } from 'clsx'
import React from 'react'

import { colorThemeLabels } from '@/lib/site'
import type { ColorThemeName } from '@/lib/site'
import { useTanStackTheme } from '@space-man/react-theme-animation'

export function ColorSwatch({
  name,
}: Readonly<{ name: ColorThemeName }>): React.JSX.Element {
  const { colorTheme, resolvedTheme, switchColorTheme } = useTanStackTheme()
  const active = colorTheme === name

  return (
    <button
      type='button'
      role='radio'
      aria-checked={active}
      onClick={(event) => {
        switchColorTheme(name, {
          element: event.currentTarget,
          animationOff: event.detail === 0,
        }).catch(() => undefined)
      }}
      className={clsx(
        'press rounded-control tracking-control flex h-9 items-center gap-1.5 px-2.5 text-sm max-md:h-11',
        active
          ? 'bg-raised text-ink-12 dark:bg-ink-4 shadow-button-on'
          : 'text-ink-11 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-3 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-12',
      )}
    >
      <span
        aria-hidden
        className={clsx(
          'flex shrink-0',
          `theme-${name}`,
          resolvedTheme === 'dark' && 'dark',
        )}
      >
        <span className='shadow-swatch bg-swatch-dark swatch-under size-3.5 rounded-full' />
        <span className='shadow-swatch bg-swatch-mid swatch-under size-3.5 rounded-full' />
        <span className='shadow-swatch bg-swatch-light size-3.5 rounded-full' />
      </span>
      {colorThemeLabels[name]}
    </button>
  )
}
