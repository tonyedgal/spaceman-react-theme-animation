import * as Dialog from '@radix-ui/react-dialog'
import { clsx } from 'clsx'
import React from 'react'

import { getPrompt } from '@/lib/prompts'
import { frameworks } from '@/lib/site'
import type { FrameworkId } from '@/lib/site'
import { text } from '@/lib/text'

import { Segmented } from '../Segmented'
import { CopyPromptButton } from './CopyPromptButton'
import { SheetHandle } from './SheetHandle'

const frameworkOptions = frameworks.map((item) => ({
  value: item.id,
  label: item.label,
}))

export function PromptPanel({
  phone,
  framework,
  onFrameworkChange,
  onClose,
  onDragStart,
}: Readonly<{
  phone: boolean
  framework: FrameworkId
  onFrameworkChange: (framework: FrameworkId) => void
  onClose: () => void
  onDragStart: (event: Readonly<React.PointerEvent>) => void
}>): React.JSX.Element {
  const prompt = getPrompt(framework)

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
      <div className='flex min-h-0 flex-1 flex-col gap-3 px-5'>
        <Segmented
          label='Framework'
          options={frameworkOptions}
          value={framework}
          onChange={onFrameworkChange}
        />
        <pre
          tabIndex={0}
          aria-label='Prompt'
          className='bg-well text-ink-12 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[var(--radius-container)] p-3 font-mono text-xs leading-5 whitespace-pre-wrap max-md:max-h-[44dvh] md:max-h-80'
        >
          {prompt}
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
