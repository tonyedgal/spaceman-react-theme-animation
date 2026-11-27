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
  wrap = false,
  className,
}: Readonly<{
  tokens: readonly CodeLine[]
  copyText: string
  copyLabel: string
  caption?: string
  lineNumbers?: boolean
  wrap?: boolean
  className?: string
}>): React.JSX.Element {
  const pre = (
    <pre
      className={clsx(
        'min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto py-3 pl-4 font-mono text-xs leading-6 [&::-webkit-scrollbar]:hidden',
        lineNumbers && '[counter-reset:line]',
      )}
    >
      <code>
        {tokens.map((line) => (
          <span
            key={line.k}
            className={clsx(
              'block min-h-6 pr-4',
              wrap
                ? 'pl-[2ch] -indent-[2ch] break-words whitespace-pre-wrap'
                : 'whitespace-pre',
              lineNumbers &&
                'before:mr-5 before:inline-block before:w-4 before:text-right before:text-[var(--code-muted)] before:opacity-60 before:content-[counter(line)] before:[counter-increment:line]',
            )}
          >
            {line.t.map((token) => (
              <span key={token.k} style={token.s}>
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
          'flex min-w-0 items-start rounded-[var(--radius-container)]',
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
      className={clsx(
        'min-w-0 overflow-hidden rounded-[var(--radius-container)]',
        className,
      )}
    >
      <figcaption className='flex h-10 items-center justify-between gap-3 border-b-[0.5px] border-[var(--code-border)] pr-1.5 pl-4 text-xs text-[var(--code-muted)]'>
        <span className='truncate font-mono'>{caption}</span>
        <CopyButton text={copyText} label={copyLabel} tone='code' />
      </figcaption>
      <div className='flex'>{pre}</div>
    </figure>
  )
}
