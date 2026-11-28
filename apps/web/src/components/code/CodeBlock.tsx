import { clsx } from 'clsx'
import React from 'react'

import type { CodeLine } from '@/lib/snippets'

import { CopyButton } from '../CopyButton'

export function CodeBlock({
  tokens,
  copyText,
  copyLabel,
  caption,
  lineNumbers = false,
  className,
}: Readonly<{
  tokens: readonly CodeLine[]
  copyText: string
  copyLabel: string
  caption?: string
  lineNumbers?: boolean
  className?: string
}>): React.JSX.Element {
  const pre = (
    <pre
      className={clsx(
        'min-w-0 flex-1 scrollbar-none overflow-x-auto py-3 pl-4 font-mono text-xs leading-6',
        lineNumbers && 'line-counter',
      )}
    >
      <code>
        {tokens.map((line) => (
          <span
            key={line.k}
            className={clsx(
              'block min-h-6 pr-4 whitespace-pre',
              lineNumbers &&
                'line-number before:text-code-muted before:mr-5 before:inline-block before:w-4 before:text-right before:opacity-60',
            )}
          >
            {line.t.map((token) => (
              <span key={token.k} data-sk={token.s}>
                {token.c}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  )

  if (caption === undefined) {
    return (
      <figure
        data-code=''
        className={clsx(
          'rounded-container flex min-w-0 items-start',
          className,
        )}
      >
        {pre}
        <span className='shrink-0 p-1.5'>
          <CopyButton text={copyText} label={copyLabel} tone='code' />
        </span>
      </figure>
    )
  }

  return (
    <figure
      data-code=''
      className={clsx('rounded-container min-w-0 overflow-hidden', className)}
    >
      <figcaption className='border-b-hairline border-code-border text-code-muted flex h-10 items-center justify-between gap-3 pr-1.5 pl-4 text-xs'>
        <span className='truncate font-mono'>{caption}</span>
        <CopyButton text={copyText} label={copyLabel} tone='code' />
      </figcaption>
      <div className='flex'>{pre}</div>
    </figure>
  )
}
