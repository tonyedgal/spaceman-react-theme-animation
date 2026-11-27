import { clsx } from 'clsx'
import React from 'react'

import { useCopy } from '@/lib/copy'
import type { CopyState } from '@/lib/copy'

import { CheckIcon } from './icons/CheckIcon'
import { CopyIcon } from './icons/CopyIcon'

const announcement: Record<CopyState, string> = {
  idle: '',
  copied: 'Copied',
  failed: 'Copy failed',
}

export function CopyButton({
  text,
  label,
  className,
}: Readonly<{
  text: string
  label: string
  className?: string
}>): React.JSX.Element {
  const { state, copy } = useCopy()

  return (
    <button
      type='button'
      onClick={() => {
        copy(text)
      }}
      aria-label={state === 'failed' ? 'Copy failed' : label}
      className={clsx(
        'press text-ink-11 relative grid size-7 shrink-0 place-items-center rounded-full',
        'before:absolute before:-inset-2 before:content-[""]',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink-4 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-12',
        className,
      )}
    >
      <span className='sr-only' aria-live='polite'>
        {announcement[state]}
      </span>
      <CopyIcon
        className={clsx(
          'col-start-1 row-start-1 transition-[opacity,scale] duration-150 ease-out',
          state === 'idle' ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
        )}
      />
      <CheckIcon
        className={clsx(
          'col-start-1 row-start-1 transition-[opacity,scale] duration-150 ease-out',
          state === 'copied' ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
        )}
      />
    </button>
  )
}
