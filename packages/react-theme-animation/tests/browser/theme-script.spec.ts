import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { expect, test, type Page } from '@playwright/test'
import { build, type Plugin } from 'vite'

import { getThemeScript } from '@space-man/react-theme-animation/core'
import { themeScript } from '@space-man/react-theme-animation/vite'

const modeClasses = ['light', 'dark', 'system', 'auto']

async function runScript(
  page: Readonly<Page>,
  code: string,
  stored: Readonly<Record<string, string>> = {},
): Promise<string[]> {
  await page.goto('/bootstrap.html')

  return page.evaluate(
    ([source, values]) => {
      localStorage.clear()

      for (const [key, value] of Object.entries(values))
        localStorage.setItem(key, value)
      const root = document.documentElement
      root.removeAttribute('class')
      const script = document.createElement('script')
      script.textContent = source
      document.head.append(script)
      script.remove()

      return [...root.classList]
    },
    [code, stored] as const,
  )
}

test('a saved dark theme writes the dark class', async ({ page }) => {
  const classes = await runScript(page, getThemeScript(), {
    'vite-theme': 'dark',
  })

  expect(classes).toContain('dark')
  expect(classes).toContain('theme-default')
})

test('system on a dark os writes the dark class', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })

  const classes = await runScript(page, getThemeScript())

  expect(classes.filter((name) => modeClasses.includes(name))).toEqual(['dark'])
})

test('a saved light theme writes no mode class', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })

  const classes = await runScript(page, getThemeScript(), {
    'vite-theme': 'light',
  })

  expect(classes.filter((name) => modeClasses.includes(name))).toEqual([])
})

test('unknown saved values fall back to the defaults', async ({ page }) => {
  const classes = await runScript(
    page,
    getThemeScript({ colorThemes: ['default', 'ocean'] }),
    { 'vite-theme': 'sepia', 'vite-color-theme': 'removed' },
  )

  expect(classes).toContain('theme-default')
  expect(classes).not.toContain('theme-removed')
  expect(classes).not.toContain('sepia')
})

test('the saved color theme class is written', async ({ page }) => {
  const classes = await runScript(
    page,
    getThemeScript({ colorThemes: ['default', 'ocean'] }),
    { 'vite-color-theme': 'ocean' },
  )

  expect(classes).toContain('theme-ocean')
})

test('storage keys with quotes keep the script valid', async ({ page }) => {
  const classes = await runScript(
    page,
    getThemeScript({ storageKey: `a'b"</script>` }),
    { [`a'b"</script>`]: 'dark' },
  )

  expect(classes).toContain('dark')
})

test('the vite provider keeps the classes the script wrote', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => {
    localStorage.setItem('vite-theme', 'system')
  })

  const source = getThemeScript({ colorThemes: ['default', 'ocean', 'rose'] })

  await page.route(/\/\?provider=vite$/, async (route) => {
    const response = await route.fetch()

    const html = (await response.text()).replace(
      '<head>',
      `<head><script>${source}document.documentElement.dataset.before=document.documentElement.className</script>`,
    )

    await route.fulfill({ response, body: html })
  })
  await page.goto('/?provider=vite')
  await page.waitForFunction(() => 'themeFixture' in window)

  const result = await page.evaluate(() => ({
    before: (document.documentElement.dataset.before ?? '').split(' '),
    after: [...document.documentElement.classList],
  }))

  const modes = (names: readonly string[]): string[] =>
    names.filter((name) => modeClasses.includes(name))

  expect(modes(result.before)).toEqual(['dark'])
  expect(modes(result.after)).toEqual(['dark'])
})

test('the vite plugin puts the script first in head with a nonce', async () => {
  const root = await mkdtemp(join(tmpdir(), 'theme-script-'))
  await writeFile(
    join(root, 'index.html'),
    '<!doctype html><html><head><title>t</title></head><body><script type="module" src="/main.js"></script></body></html>',
  )
  await writeFile(join(root, 'main.js'), 'document.title = "ok"')

  const otherPrepend: Plugin = {
    name: 'other-head-prepend',
    transformIndexHtml: () => [
      { tag: 'script', children: 'window.other = 1', injectTo: 'head-prepend' },
    ],
  }

  await build({
    root,
    logLevel: 'silent',
    plugins: [otherPrepend, themeScript({ nonce: 'abc' })],
  })

  const html = await readFile(join(root, 'dist', 'index.html'), 'utf8')
  await rm(root, { recursive: true, force: true })
  const head = html.slice(html.indexOf('<head>') + '<head>'.length)

  expect(head.trimStart()).toMatch(/^<script nonce="abc">/)
  expect(head).toContain(getThemeScript())
})
