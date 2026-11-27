import { clsx } from 'clsx'
import React, { useId, useState } from 'react'

import { codeTokens } from '@/lib/code-tokens'
import { demoCode } from '@/lib/snippets'
import type { DemoCodeId } from '@/lib/snippets'

import { CodeBlock } from '../code/CodeBlock'
import { CopyButton } from '../CopyButton'
import { CodeIcon } from '../icons/CodeIcon'
import { EyeIcon } from '../icons/EyeIcon'

export function DemoCard({
  title,
  index,
  description,
  code,
  children,
  className,
  bleed = false,
}: Readonly<{
  title: string
  index: string
  description: string
  code: DemoCodeId
  children: React.ReactNode
  className?: string
  bleed?: boolean
}>): React.JSX.Element {
  const titleId = useId()
  const [showCode, setShowCode] = useState(false)
  const snippet = demoCode[code]

  return (
    <article
      aria-labelledby={titleId}
      className={clsx('flex min-w-0 flex-col', className)}
    >
      <div className='bg-ink-4 text-ink-11 dark:bg-ink-3 -mb-2.5 flex h-[34px] items-center gap-2.5 self-start rounded-t-[10px] px-3.5 pb-2.5'>
        <h3 id={titleId} className='text-ink-12 text-sm whitespace-nowrap'>
          {title}
        </h3>
        <span className='font-mono text-[10px] tracking-[0.08em]'>{index}</span>
      </div>
      <div className='card surface-card relative flex flex-1 flex-col p-[5px]'>
        {showCode ? (
          <CodeBlock
            tokens={codeTokens.demos[code]}
            copyText={snippet.code}
            copyLabel={`Copy ${title} code`}
            caption={snippet.file}
            wrap
            className='min-h-56 flex-1 rounded-[7px]'
          />
        ) : (
          <div
            className={clsx(
              'bg-ground flex min-h-56 flex-1 flex-col items-center justify-center gap-4 rounded-[7px]',
              !bleed && 'px-3 pt-8 pb-14',
            )}
          >
            {children}
          </div>
        )}
        <div className='bg-raised dark:bg-ink-3 absolute right-2.5 bottom-2.5 flex items-center gap-0.5 rounded-[var(--radius-container)] p-0.5 shadow-[var(--shadow-button-on)]'>
          <button
            type='button'
            aria-pressed={showCode}
            aria-label={
              showCode ? `Show ${title} preview` : `Show ${title} code`
            }
            onClick={() => {
              setShowCode((value) => !value)
            }}
            className='press text-ink-11 hover:bg-ink-4 hover:text-ink-12 grid size-7 place-items-center rounded-[var(--radius-control)] max-md:size-11'
          >
            {showCode ? <EyeIcon /> : <CodeIcon />}
          </button>
          {showCode ? null : (
            <CopyButton text={snippet.code} label={`Copy ${title} code`} />
          )}
        </div>
      </div>
      <p className='text-ink-11 mt-2 px-1 text-xs'>{description}</p>
    </article>
  )
}
