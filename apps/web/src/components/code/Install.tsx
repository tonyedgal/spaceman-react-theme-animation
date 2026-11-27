import React, { useState } from 'react'

import codeTokens from '@/generated/code-tokens.json'
import { installCommand, managers } from '@/lib/snippets'
import type { Manager } from '@/lib/snippets'
import { text } from '@/lib/text'

import { Segmented } from '../Segmented'
import { CodeBlock } from './CodeBlock'

const managerOptions = managers.map((value) => ({ value, label: value }))

export function Install(): React.JSX.Element {
  const [manager, setManager] = useState<Manager>('npm')
  const command = installCommand[manager]

  return (
    <section aria-labelledby='install' className='flex flex-col gap-3'>
      <h2 id='install' className='text-ink-12 text-sm'>
        {text.install}
      </h2>
      <Segmented
        label='Package manager'
        options={managerOptions}
        value={manager}
        onChange={setManager}
      />
      <CodeBlock
        tokens={codeTokens.install[manager]}
        copyText={command}
        copyLabel='Copy install command'
      />
    </section>
  )
}
