import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { codeToTokens } from 'shiki'

import { getPrompt } from '../src/lib/prompts.ts'
import {
  demoCode,
  installCommand,
  managers,
  usage,
} from '../src/lib/snippets.ts'
import type { CodeLine } from '../src/lib/snippets.ts'
import { codeThemes } from './code-themes.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

async function tokens(
  code: string,
  lang: 'tsx' | 'bash' | 'md',
): Promise<CodeLine[]> {
  const result = await codeToTokens(code, {
    lang,
    themes: codeThemes,
    defaultColor: false,
  })

  return result.tokens.map((line, lineIndex) => ({
    k: `l${lineIndex}`,
    t: line.map((token, tokenIndex) => ({
      k: `l${lineIndex}t${tokenIndex}`,
      c: token.content,
      s: Object.fromEntries(
        Object.entries(token.htmlStyle ?? {}).filter(([key]) =>
          key.startsWith('--shiki-'),
        ),
      ),
    })),
  }))
}

const output = {
  usage: {
    next: await tokens(usage.next.code, 'tsx'),
    vite: await tokens(usage.vite.code, 'tsx'),
    tanstack: await tokens(usage.tanstack.code, 'tsx'),
  },
  demos: {
    effects: await tokens(demoCode.effects.code, 'tsx'),
    colors: await tokens(demoCode.colors.code, 'tsx'),
    origin: await tokens(demoCode.origin.code, 'tsx'),
    hook: await tokens(demoCode.hook.code, 'tsx'),
  },
  prompts: {
    next: await tokens(getPrompt('next'), 'md'),
    vite: await tokens(getPrompt('vite'), 'md'),
    tanstack: await tokens(getPrompt('tanstack'), 'md'),
  },
  install: Object.fromEntries(
    await Promise.all(
      managers.map(
        async (manager) =>
          [manager, await tokens(installCommand[manager], 'bash')] as const,
      ),
    ),
  ),
}

writeFileSync(
  join(root, 'src', 'generated', 'code-tokens.json'),
  `${JSON.stringify(output)}\n`,
)

process.stdout.write('highlight: wrote src/generated/code-tokens.json\n')
