import { clsx } from 'clsx'
import React from 'react'

import { useTanStackTheme } from '@space-man/react-theme-animation'

import { MoonIcon } from './icons/MoonIcon'
import { SunIcon } from './icons/SunIcon'

export function ThemeToggle({
  className,
}: Readonly<{ className?: string }>): React.JSX.Element {
  const { resolvedTheme, switchTheme, ref } = useTanStackTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <button
      ref={ref}
      type='button'
      aria-label={`Switch to ${next} theme`}
      onClick={(event) => {
        switchTheme(next, {
          element: event.currentTarget,
          animationOff: event.detail === 0,
        }).catch(() => undefined)
      }}
      className={clsx(
        'press btn btn-secondary size-9 px-0 max-md:size-11',
        className,
      )}
    >
      <SunIcon className='hidden dark:block' />
      <MoonIcon className='dark:hidden' />
    </button>
  )
}
