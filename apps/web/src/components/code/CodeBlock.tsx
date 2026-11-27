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
}: Readonly<{
  tokens: readonly CodeLine[]
  copyText: string
  copyLabel: string
  caption?: string
  lineNumbers?: boolean
}>): React.JSX.Element {
  const pre = (
    <pre
      className={clsx(
        'min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto p-3 font-mono text-xs leading-6 text-[var(--code-foreground)] [&::-webkit-scrollbar]:hidden',
        lineNumbers && '[counter-reset:line]',
      )}
    >
      <code>
        {tokens.map((line) => (
          <span
            key={line.k}
            className={clsx(
              'block min-h-6 whitespace-pre',
              lineNumbers &&
                'before:mr-5 before:inline-block before:w-4 before:text-right before:text-[var(--code-muted)] before:content-[counter(line)] before:[counter-increment:line]',
            )}
          >
            {line.t.map((token) => (
              <span key={token.k} style={{ color: token.v }}>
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
      <figure className='bg-well flex items-start rounded-[var(--radius-container)]'>
        {pre}
        <span className='shrink-0 p-1.5'>
          <CopyButton text={copyText} label={copyLabel} />
        </span>
      </figure>
    )
  }

  return (
    <figure className='bg-well min-w-0 overflow-hidden rounded-[var(--radius-container)]'>
      <figcaption className='border-line flex h-10 items-center justify-between gap-3 border-b-[0.5px] pr-1.5 pl-3 text-xs text-[var(--code-muted)]'>
        <span className='truncate font-mono'>{caption}</span>
        <CopyButton text={copyText} label={copyLabel} />
      </figcaption>
      <div className='flex'>{pre}</div>
    </figure>
  )
}
