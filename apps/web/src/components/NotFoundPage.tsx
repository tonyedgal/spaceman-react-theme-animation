import React from 'react'

import { text } from '@/lib/text'

export function NotFoundPage(): React.JSX.Element {
  return (
    <main className='mx-auto flex min-h-dvh max-w-[440px] flex-col items-center justify-center gap-2 px-5 text-center'>
      <h1 className='text-ink-12 text-base'>{text.notFoundTitle}</h1>
      <p className='text-ink-11 text-sm'>{text.notFoundBody}</p>
      <a href='/' className='press btn btn-secondary mt-4'>
        {text.notFoundAction}
      </a>
    </main>
  )
}
