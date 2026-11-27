import { clsx } from 'clsx'
import React, { useId } from 'react'

export function DemoCard({
  title,
  description,
  children,
  className,
  bleed = false,
}: Readonly<{
  title: string
  description: string
  children: React.ReactNode
  className?: string
  bleed?: boolean
}>): React.JSX.Element {
  const titleId = useId()

  return (
    <div className={clsx('flex min-w-0 flex-col gap-2', className)}>
      <article
        aria-labelledby={titleId}
        className='card surface-card flex flex-1 flex-col gap-1.5 rounded-[14px] p-[5px]'
      >
        <div
          className={clsx(
            'bg-ground flex min-h-60 flex-1 flex-col items-center justify-center gap-4 rounded-t-[9px] rounded-b-[3px] shadow-[inset_0_0_0_0.5px_var(--line)]',
            !bleed && 'px-4 py-8',
          )}
        >
          {children}
        </div>
        <div className='bg-ink-2 dark:bg-ink-3 flex h-10 items-center rounded-t-[3px] rounded-b-[9px] px-3 shadow-[inset_0_0_0_0.5px_var(--line)]'>
          <h3 id={titleId} className='text-ink-12 truncate text-sm'>
            {title}
          </h3>
        </div>
      </article>
      <p className='text-ink-11 px-1 text-xs'>{description}</p>
    </div>
  )
}
