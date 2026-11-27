import { clsx } from 'clsx'
import { motion, useReducedMotion } from 'motion/react'
import React, { useRef } from 'react'

import { effects } from '@/lib/effect'
import type { Effect } from '@/lib/effect'
import type { ThemeAnimationType } from '@space-man/react-theme-animation'

const rows: readonly (readonly Effect[])[] = [
  effects.slice(0, 4),
  effects.slice(4),
]

function arrowStep(key: string): number {
  if (key === 'ArrowRight' || key === 'ArrowDown') return 1

  if (key === 'ArrowLeft' || key === 'ArrowUp') return -1

  return 0
}

export function EffectPicker({
  value,
  onChange,
}: Readonly<{
  value: ThemeAnimationType
  onChange: (value: ThemeAnimationType) => void
}>): React.JSX.Element {
  const reduce = useReducedMotion()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (
    event: Readonly<React.KeyboardEvent>,
    index: number,
  ): void => {
    const step = arrowStep(event.key)

    if (step === 0) return

    event.preventDefault()

    const next = (index + step + effects.length) % effects.length
    const option = effects.at(next)

    if (option === undefined) return

    onChange(option.type)
    refs.current[next]?.focus()
  }

  return (
    <div
      role='radiogroup'
      aria-label='Transition effect'
      className='bg-ink-3 dark:bg-ink-1 flex w-full max-w-72 flex-col gap-[3px] rounded-[12px] p-[3px] shadow-[inset_0_0_0_0.5px_var(--line)]'
    >
      {rows.map((row, rowIndex) => (
        <div
          key={row[0]?.type}
          className={clsx(
            'grid gap-[3px]',
            row.length === 4 ? 'grid-cols-4' : 'grid-cols-3',
          )}
        >
          {row.map((item, itemIndex) => {
            const index = rowIndex * 4 + itemIndex
            const active = item.type === value

            return (
              <button
                key={item.type}
                ref={(element) => {
                  refs.current[index] = element
                }}
                type='button'
                role='radio'
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => {
                  onChange(item.type)
                }}
                onKeyDown={(event) => {
                  onKeyDown(event, index)
                }}
                className={clsx(
                  'relative h-8 min-w-0 rounded-[9px] px-1 text-xs tracking-[-0.01em] transition-colors duration-150 ease-out max-md:h-11',
                  active ? 'text-ink-12' : 'text-ink-11 hover:text-ink-12',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId='effect-pill'
                    transition={
                      reduce === true
                        ? { duration: 0 }
                        : { type: 'spring', bounce: 0.12, duration: 0.4 }
                    }
                    className='bg-raised dark:bg-ink-4 absolute inset-0 rounded-[9px] shadow-[var(--shadow-button)]'
                  />
                ) : null}
                <span className='relative block truncate'>{item.label}</span>
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
