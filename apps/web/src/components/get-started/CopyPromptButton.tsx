import React from 'react'

import { useCopy } from '@/lib/copy'
import type { CopyState } from '@/lib/copy'

import { CheckIcon } from '../icons/CheckIcon'
import { CopyIcon } from '../icons/CopyIcon'

const labels: Record<CopyState, string> = {
  idle: 'Copy prompt',
  copied: 'Copied',
  failed: 'Copy failed',
}

export function CopyPromptButton({
  prompt,
}: Readonly<{ prompt: string }>): React.JSX.Element {
  const { state, copy } = useCopy()

  return (
    <button
      type='button'
      onClick={() => {
        copy(prompt)
      }}
      className='press btn btn-primary min-w-32 max-md:w-full'
    >
      {state === 'copied' ? (
        <CheckIcon className='-ml-0.5' />
      ) : (
        <CopyIcon className='-ml-0.5' />
      )}
      <span aria-live='polite'>{labels[state]}</span>
    </button>
  )
}
