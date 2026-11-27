import { clsx } from 'clsx'
import { motion, useReducedMotion } from 'motion/react'
import React, { useId, useRef } from 'react'

export interface SegmentOption<T extends string> {
  readonly value: T
  readonly label: string
}

function arrowStep(key: string): number {
  if (key === 'ArrowRight' || key === 'ArrowDown') return 1

  if (key === 'ArrowLeft' || key === 'ArrowUp') return -1

  return 0
}

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  wrap = false,
}: Readonly<{
  label: string
  options: readonly SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
  wrap?: boolean
}>): React.JSX.Element {
  const id = useId()
  const reduce = useReducedMotion()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const move = (key: string, index: number): boolean => {
    const step = arrowStep(key)

    if (step === 0) return false

    const next = (index + step + options.length) % options.length
    const option = options.at(next)

    if (option === undefined) return false

    onChange(option.value)
    refs.current.at(next)?.focus()

    return true
  }

  return (
    <div
      role='radiogroup'
      aria-label={label}
      className={clsx(
        'bg-well flex w-fit max-w-full gap-0.5 rounded-[var(--radius-container)] p-0.5',
        wrap
          ? 'flex-wrap justify-center'
          : '[scrollbar-width:none] overflow-x-auto',
        className,
      )}
    >
      {options.map((option, index) => {
        const active = option.value === value

        return (
          <button
            key={option.value}
            ref={(element) => {
              refs.current[index] = element
            }}
            type='button'
            role='radio'
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => {
              onChange(option.value)
            }}
            onKeyDown={(event) => {
              if (move(event.key, index)) event.preventDefault()
            }}
            className={clsx(
              'relative h-7 shrink-0 rounded-[var(--radius-control)] px-2.5 text-xs tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 ease-out max-md:h-9 max-md:px-3',
              active ? 'text-ink-12' : 'text-ink-11',
              '[@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-12',
            )}
          >
            {active ? (
              <motion.span
                layoutId={`${id}-pill`}
                transition={
                  reduce === true
                    ? { duration: 0 }
                    : { type: 'spring', bounce: 0.12, duration: 0.4 }
                }
                className='bg-raised dark:bg-ink-4 absolute inset-0 rounded-[var(--radius-control)] shadow-[var(--shadow-button)]'
              />
            ) : null}
            <span className='relative'>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
