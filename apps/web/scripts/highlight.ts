import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { codeToTokens } from 'shiki'

import { getPrompt } from '../src/lib/prompts.ts'
import { setupIds } from '../src/lib/site.ts'
import { installCommand, managers, usage } from '../src/lib/snippets.ts'
import type { CodeLine } from '../src/lib/snippets.ts'
import { codeThemes } from './code-themes.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const styles = new Map<string, string>()

function styleKey(style: Readonly<Record<string, string>>): string {
  const body = Object.entries(style)
    .filter(([key]) => key.startsWith('--shiki-'))
    .map(([key, value]) => `${key}:${value}`)
    .join(';')

  const existing = styles.get(body)

  if (existing !== undefined) return existing

  const key = String(styles.size)

  styles.set(body, key)

  return key
}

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
      s: styleKey(token.htmlStyle ?? {}),
    })),
  }))
}

const output = {
  usage: {
    next: await tokens(usage.next.code, 'tsx'),
    vite: await tokens(usage.vite.code, 'tsx'),
    tanstack: await tokens(usage.tanstack.code, 'tsx'),
  },
  prompts: Object.fromEntries(
    await Promise.all(
      setupIds.map(
        async (setup) => [setup, await tokens(getPrompt(setup), 'md')] as const,
      ),
    ),
  ),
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

writeFileSync(
  join(root, 'src', 'generated', 'code-tokens.css'),
  [...styles]
    .map(
      ([body, key]) =>
        `[data-sk='${key}'] {\n  ${body.replaceAll(';', ';\n  ')};\n}\n`,
    )
    .join('\n'),
)

process.stdout.write(
  'highlight: wrote src/generated/code-tokens.json and code-tokens.css\n',
)
