import { expect, test, type Page } from '@playwright/test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { NextThemeProvider } from '@space-man/react-theme-animation/react'

const modeClasses = new Set(['light', 'dark', 'system', 'auto', 'day', 'night'])

function nextScript(
  props: Readonly<{
    attribute?: 'class' | 'data-theme'
    value?: Readonly<{ light: string; dark: string }>
  }> = {},
): string {
  const markup = renderToStaticMarkup(
    React.createElement(NextThemeProvider, {
      defaultTheme: 'system',
      ...props,
      // oxlint-disable-next-line react/no-children-prop -- playwright rewrites jsx in specs, which breaks server rendering
      children: null,
    }),
  )

  const match = /<script[^>]*>([\s\S]*?)<\/script>/.exec(markup)

  if (!match) throw new Error('Missing bootstrap script')

  return match[1]
}

async function runScript(
  page: Readonly<Page>,
  code: string,
  stored: Readonly<Record<string, string>> = {},
): Promise<{ modes: string[]; dataTheme: string | null }> {
  await page.goto('/bootstrap.html')

  return page.evaluate(
    ([source, values, known]) => {
      localStorage.clear()

      for (const [key, value] of Object.entries(values))
        localStorage.setItem(key, value)
      const root = document.documentElement
      root.removeAttribute('class')
      root.removeAttribute('data-theme')
      const script = document.createElement('script')
      script.textContent = source
      document.head.append(script)
      script.remove()

      return {
        modes: [...root.classList].filter((name) => known.includes(name)),
        dataTheme: root.getAttribute('data-theme'),
      }
    },
    [code, stored, [...modeClasses]] as const,
  )
}

async function htmlModes(page: Readonly<Page>): Promise<string[]> {
  return page.evaluate(
    (known) =>
      [...document.documentElement.classList].filter((name) =>
        known.includes(name),
      ),
    [...modeClasses],
  )
}

async function settle(page: Readonly<Page>): Promise<void> {
  await page.waitForFunction(
    () =>
      !document.documentElement.hasAttribute('data-spaceman-theme-transition'),
  )
}

test('next script resolves system to dark on a dark os', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })

  expect((await runScript(page, nextScript())).modes).toEqual(['dark'])
  expect(
    (await runScript(page, nextScript({ attribute: 'data-theme' }))).dataTheme,
  ).toBe('dark')
})

test('next script uses the custom value map', async ({ page }) => {
  const code = nextScript({ value: { light: 'day', dark: 'night' } })

  expect((await runScript(page, code, { theme: 'dark' })).modes).toEqual([
    'night',
  ])
  expect((await runScript(page, code, { theme: 'light' })).modes).toEqual([
    'day',
  ])
})

test('next provider keeps exactly one mode class after each switch', async ({
  page,
}) => {
  // the next script writes the light class before hydration
  await page.addInitScript(() => {
    document.documentElement.classList.add('light')
  })
  await page.goto('/?provider=next')
  await page.waitForFunction(() =>
    document.documentElement.classList.contains('theme-default'),
  )

  expect(await htmlModes(page)).toEqual(['light'])

  await page.locator('#ref-toggle').click()
  await settle(page)
  expect(await htmlModes(page)).toEqual(['dark'])

  await page.locator('#ref-toggle').click()
  await settle(page)
  expect(await htmlModes(page)).toEqual(['light'])
})

for (const provider of ['vite', 'tanstack']) {
  test(`${provider} provider writes only the dark class`, async ({ page }) => {
    await page.goto(`/?provider=${provider}`)
    await page.waitForFunction(() =>
      document.documentElement.classList.contains('theme-default'),
    )

    expect(await htmlModes(page)).toEqual([])

    await page.locator('#ref-toggle').click()
    await settle(page)
    expect(await htmlModes(page)).toEqual(['dark'])
  })
}
