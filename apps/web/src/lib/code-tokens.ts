import raw from '@/generated/code-tokens.json'

import type { FrameworkId } from './site'
import type { CodeLine, DemoCodeId, Manager } from './snippets'

type Group<Key extends string> = Readonly<Record<Key, readonly CodeLine[]>>

interface CodeTokens {
  readonly usage: Group<FrameworkId>
  readonly demos: Group<DemoCodeId>
  readonly prompts: Group<FrameworkId>
  readonly install: Group<Manager>
}

export const codeTokens: CodeTokens = raw
