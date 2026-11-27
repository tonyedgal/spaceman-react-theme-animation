import { clsx } from 'clsx'
import React, { useId } from 'react'

export function DemoCard({
  title,
  index,
  description,
  children,
  className,
  bleed = false,
}: Readonly<{
  title: string
  index: string
  description: string
  children: React.ReactNode
  className?: string
  bleed?: boolean
}>): React.JSX.Element {
  const titleId = useId()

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
        <div
          className={clsx(
            'bg-ground flex min-h-56 flex-1 flex-col items-center justify-center gap-4 rounded-[7px]',
            !bleed && 'px-3 py-8',
          )}
        >
          {children}
        </div>
      </div>
      <p className='text-ink-11 mt-2 px-1 text-xs'>{description}</p>
    </article>
  )
}
