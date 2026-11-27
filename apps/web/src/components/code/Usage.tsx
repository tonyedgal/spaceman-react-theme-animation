import React, { useState } from 'react'

import codeTokens from '@/generated/code-tokens.json'
import { frameworks } from '@/lib/site'
import type { FrameworkId } from '@/lib/site'
import { usage } from '@/lib/snippets'
import { text } from '@/lib/text'

import { ArrowIcon } from '../icons/ArrowIcon'
import { Segmented } from '../Segmented'
import { CodeBlock } from './CodeBlock'

const frameworkOptions = frameworks.map((item) => ({
  value: item.id,
  label: item.label,
}))

export function Usage(): React.JSX.Element {
  const [framework, setFramework] = useState<FrameworkId>('next')
  const { file, code } = usage[framework]
  const current = frameworks.find((item) => item.id === framework)

  return (
    <section aria-labelledby='usage' className='flex flex-col gap-3'>
      <div className='flex items-baseline justify-between gap-4'>
        <h2 id='usage' className='text-ink-12 text-sm'>
          {text.usage}
        </h2>
        {current === undefined ? null : (
          <a
            href={current.guidePath}
            className='text-ink-11 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-12 inline-flex items-center gap-1 text-xs underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline'
          >
            {`${current.label} guide`}
            <ArrowIcon className='size-3' />
          </a>
        )}
      </div>
      <Segmented
        label='Framework'
        options={frameworkOptions}
        value={framework}
        onChange={setFramework}
      />
      <CodeBlock
        tokens={codeTokens.usage[framework]}
        copyText={code}
        copyLabel={`Copy ${file}`}
        caption={file}
        lineNumbers
      />
    </section>
  )
}
