import { clsx } from 'clsx'
import React from 'react'

import type { SetupId } from '@/lib/site'

import { CheckIcon } from '../icons/CheckIcon'

export function SetupOption({
  name,
  value,
  label,
  checked,
  onSelect,
}: Readonly<{
  name: string
  value: SetupId
  label: string
  checked: boolean
  onSelect: (value: SetupId) => void
}>): React.JSX.Element {
  return (
    <label
      className={clsx(
        'press bg-raised dark:bg-ink-4 shadow-button rounded-control text-ink-12 tracking-control relative flex h-10 min-w-0 cursor-pointer items-center gap-2 px-3 text-xs select-none max-md:h-11 max-md:text-sm',
        'has-focus-visible:outline-focus-ring has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-solid',
      )}
    >
      <input
        type='radio'
        className='sr-only'
        name={name}
        value={value}
        checked={checked}
        onChange={() => {
          onSelect(value)
        }}
      />
      <span className='min-w-0 truncate'>{label}</span>
      <span
        aria-hidden
        className={clsx(
          'ml-auto grid size-4 shrink-0 place-items-center rounded-full transition-colors duration-150 ease-out',
          checked
            ? 'bg-primary text-primary-foreground'
            : 'ring-ink-7 ring-1 ring-inset',
        )}
      >
        {checked ? <CheckIcon className='size-3' /> : null}
      </span>
    </label>
  )
}
