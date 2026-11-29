import * as Dialog from '@radix-ui/react-dialog'
import { clsx } from 'clsx'
import React from 'react'

import { codeTokens } from '@/lib/code-tokens'
import { getPrompt } from '@/lib/prompts'
import type { SetupId } from '@/lib/site'
import { text } from '@/lib/text'

import { CopyPromptButton } from './CopyPromptButton'
import { SetupPicker } from './SetupPicker'
import { SheetHandle } from './SheetHandle'

export function PromptPanel({
  phone,
  setup,
  onSetupChange,
  onClose,
  onDragStart,
}: Readonly<{
  phone: boolean
  setup: SetupId
  onSetupChange: (setup: SetupId) => void
  onClose: () => void
  onDragStart: (event: Readonly<React.PointerEvent>) => void
}>): React.JSX.Element {
  const prompt = getPrompt(setup)

  return (
    <>
      {phone ? (
        <SheetHandle onClose={onClose} onDragStart={onDragStart} />
      ) : null}
      <header
        className={clsx(
          'flex flex-col gap-1 px-5',
          phone ? 'touch-none pb-4' : 'pt-5 pb-4',
        )}
        onPointerDown={(event) => {
          if (phone) onDragStart(event)
        }}
      >
        <Dialog.Title className='text-ink-12 text-base'>
          {text.dialogTitle}
        </Dialog.Title>
        <Dialog.Description className='text-ink-11 text-sm'>
          {text.dialogDescription}
        </Dialog.Description>
      </header>
      <div className='flex min-h-0 flex-1 flex-col gap-3 px-5 max-md:overflow-y-auto max-md:overscroll-contain'>
        <SetupPicker value={setup} onChange={onSetupChange} />
        <pre
          data-code=''
          tabIndex={0}
          aria-label='Prompt'
          className='rounded-container max-md:max-h-prompt min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 font-mono text-xs leading-5 break-words whitespace-pre-wrap max-md:min-h-40 max-md:flex-none md:max-h-80'
        >
          {codeTokens.prompts[setup].map((line) => (
            <span key={line.k} className='block min-h-5'>
              {line.t.map((token) => (
                <span key={token.k} data-sk={token.s}>
                  {token.c}
                </span>
              ))}
            </span>
          ))}
        </pre>
      </div>
      <footer className='flex gap-2 px-5 pt-4 pb-5 max-md:flex-col-reverse max-md:pb-2'>
        <Dialog.Close className='press btn btn-secondary max-md:w-full md:mr-auto'>
          {text.close}
        </Dialog.Close>
        <CopyPromptButton prompt={prompt} />
      </footer>
    </>
  )
}
