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
        className='card surface-card rounded-frame flex flex-1 flex-col gap-1.5 p-1.25'
      >
        <div
          className={clsx(
            'bg-ground rounded-t-frame-inner rounded-b-seam shadow-hairline flex min-h-60 flex-1 flex-col items-center justify-center gap-4',
            !bleed && 'px-4 py-8',
          )}
        >
          {children}
        </div>
        <div className='bg-ink-2 dark:bg-ink-3 rounded-t-seam rounded-b-frame-inner shadow-hairline flex h-10 items-center px-3'>
          <h3 id={titleId} className='text-ink-12 truncate text-sm'>
            {title}
          </h3>
        </div>
      </article>
      <p className='text-ink-11 px-1 text-xs'>{description}</p>
    </div>
  )
}
