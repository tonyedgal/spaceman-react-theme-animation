import { clsx } from 'clsx'
import React, { useId, useState } from 'react'

import { buildTools, frameworks } from '@/lib/site'
import type { SetupId } from '@/lib/site'
import { text } from '@/lib/text'

import { ChevronIcon } from '../icons/ChevronIcon'
import { SetupOption } from './SetupOption'

export function SetupPicker({
  value,
  onChange,
}: Readonly<{
  value: SetupId
  onChange: (value: SetupId) => void
}>): React.JSX.Element {
  const name = useId()
  const panelId = useId()
  const selectedTool = buildTools.find((tool) => tool.id === value)
  const [open, setOpen] = useState(selectedTool !== undefined)

  return (
    <fieldset className='flex min-w-0 flex-col gap-2'>
      <legend className='sr-only'>{text.setup}</legend>
      <div className='grid grid-cols-3 gap-2 max-md:grid-cols-1'>
        {frameworks.map((item) => (
          <SetupOption
            key={item.id}
            name={name}
            value={item.id}
            label={item.label}
            checked={item.id === value}
            onSelect={onChange}
          />
        ))}
      </div>
      <button
        type='button'
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((current) => !current)
        }}
        className='rounded-control tracking-control text-ink-11 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-12 flex h-9 items-center gap-2 px-1 text-xs transition-colors duration-150 ease-out max-md:h-11 max-md:text-sm'
      >
        <span>{text.otherBuildTools}</span>
        {selectedTool !== undefined && !open ? (
          <span className='text-ink-12'>{selectedTool.label}</span>
        ) : null}
        <ChevronIcon
          className={clsx(
            'ml-auto size-4 transition-transform duration-150 ease-out',
            open && 'rotate-180',
          )}
        />
      </button>
      {open ? (
        <div id={panelId} className='grid grid-cols-4 gap-2 max-md:grid-cols-2'>
          {buildTools.map((tool) => (
            <SetupOption
              key={tool.id}
              name={name}
              value={tool.id}
              label={tool.label}
              checked={tool.id === value}
              onSelect={onChange}
            />
          ))}
        </div>
      ) : null}
    </fieldset>
  )
}
