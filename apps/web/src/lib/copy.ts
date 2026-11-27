import { useState } from 'react'

export type CopyState = 'idle' | 'copied' | 'failed'

export interface Copy {
  readonly state: CopyState
  readonly copy: (text: string) => void
}

export function useCopy(): Copy {
  const [state, setState] = useState<CopyState>('idle')

  const copy = (text: string): void => {
    setState('copied')
    navigator.clipboard.writeText(text).then(
      () => {
        window.setTimeout(() => {
          setState('idle')
        }, 1600)
      },
      () => {
        setState('failed')
        window.setTimeout(() => {
          setState('idle')
        }, 2400)
      },
    )
  }

  return { state, copy }
}
