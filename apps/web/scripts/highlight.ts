import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { codeToTokens, createCssVariablesTheme } from 'shiki'

import { installCommand, managers, usage } from '../src/lib/snippets.ts'
import type { CodeLine } from '../src/lib/snippets.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const theme = createCssVariablesTheme({
  name: 'spaceman',
  variablePrefix: '--code-',
  variableDefaults: {},
  fontStyle: true,
})

async function tokens(code: string, lang: 'tsx' | 'bash'): Promise<CodeLine[]> {
  const result = await codeToTokens(code, { lang, theme })

  return result.tokens.map((line, lineIndex) => ({
    k: `l${lineIndex}`,
    t: line.map((token, tokenIndex) => ({
      k: `l${lineIndex}t${tokenIndex}`,
      c: token.content,
      v: token.color ?? '',
    })),
  }))
}

const output = {
  usage: {
    next: await tokens(usage.next.code, 'tsx'),
    vite: await tokens(usage.vite.code, 'tsx'),
    tanstack: await tokens(usage.tanstack.code, 'tsx'),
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
