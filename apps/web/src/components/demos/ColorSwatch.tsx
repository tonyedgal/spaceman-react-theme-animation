import { clsx } from 'clsx'
import React from 'react'

import { colorThemeLabels } from '@/lib/site'
import type { ColorThemeName } from '@/lib/site'
import { swatches } from '@/lib/snippets'
import { useTanStackTheme } from '@space-man/react-theme-animation'

export function ColorSwatch({
  name,
}: Readonly<{ name: ColorThemeName }>): React.JSX.Element {
  const { colorTheme, switchColorTheme } = useTanStackTheme()
  const active = colorTheme === name
  const { hue, chroma } = swatches[name]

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
        'press flex h-9 items-center gap-2 rounded-[var(--radius-control)] pr-3 pl-2.5 text-sm tracking-[-0.01em] max-md:h-11',
        active
          ? 'bg-raised text-ink-12 dark:bg-ink-4 shadow-[var(--shadow-button-on)]'
          : 'text-ink-11 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-3 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-12',
      )}
    >
      <span
        aria-hidden
        className='size-3 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]'
        style={{ background: `oklch(0.6 ${String(chroma)} ${String(hue)})` }}
      />
      {colorThemeLabels[name]}
    </button>
  )
}
