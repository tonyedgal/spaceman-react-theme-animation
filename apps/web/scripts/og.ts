import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'

interface Node {
  readonly type: string
  readonly key: null
  readonly props: Readonly<Record<string, string | number | Style | Child>>
}

type Style = Readonly<Record<string, string | number>>

type Child = Node | string | readonly (Node | string)[]

const require = createRequire(import.meta.url)

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const font = readFileSync(
  require.resolve('@fontsource/inter/files/inter-latin-500-normal.woff'),
)

const ink = {
  ground: '#0c0c0b',
  card: '#191918',
  faint: '#7c7b74',
  secondary: '#b5b3ad',
  strong: '#eeeeec',
  light: '#f9f9f8',
}

function h(
  type: string,
  props: Readonly<Record<string, string | number | Style>>,
  ...children: readonly (Node | string)[]
): Node {
  return { type, key: null, props: { ...props, children } }
}

function helmet(size: number): Node {
  return h(
    'svg',
    { width: size, height: size, viewBox: '0 0 32 32' },
    h('circle', { cx: 16, cy: 16, r: 14, fill: ink.strong }),
    h('rect', { x: 8, y: 10, width: 16, height: 10, rx: 5, fill: ink.card }),
    h('circle', { cx: 20, cy: 14, r: 1.5, fill: ink.strong }),
  )
}

const og = h(
  'div',
  {
    style: {
      width: 1200,
      height: 630,
      display: 'flex',
      background: ink.ground,
      fontFamily: 'Inter',
      position: 'relative',
      overflow: 'hidden',
    },
  },
  h('div', {
    style: {
      position: 'absolute',
      right: -520,
      top: -135,
      width: 900,
      height: 900,
      borderRadius: 900,
      background: ink.light,
      display: 'flex',
    },
  }),
  h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        width: 720,
      },
    },
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: 16 } },
      helmet(44),
      h('span', { style: { color: ink.strong, fontSize: 28 } }, 'spaceman'),
      h(
        'span',
        { style: { color: ink.faint, fontSize: 28 } },
        '/ react theme animation',
      ),
    ),
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: 24 } },
      h(
        'div',
        {
          style: {
            display: 'flex',
            flexWrap: 'wrap',
            fontSize: 64,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: ink.secondary,
          },
        },
        'Animated ',
        h('span', { style: { color: ink.strong } }, 'theme switching'),
        ' for React.',
      ),
      h(
        'div',
        { style: { fontSize: 28, color: ink.faint, display: 'flex' } },
        'Next.js · Vite · TanStack Start',
      ),
    ),
  ),
)

const touchIcon = h(
  'div',
  {
    style: {
      width: 180,
      height: 180,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: ink.ground,
    },
  },
  helmet(132),
)

async function render(
  node: Node,
  width: number,
  height: number,
  file: string,
): Promise<void> {
  const svg = await satori(node, {
    width,
    height,
    fonts: [{ name: 'Inter', data: font, weight: 500, style: 'normal' }],
  })

  const png = new Resvg(svg, { fitTo: { mode: 'width', value: width } })
    .render()
    .asPng()

  writeFileSync(join(root, 'public', file), png)
}

await render(og, 1200, 630, 'og.png')

await render(touchIcon, 180, 180, 'apple-touch-icon.png')

process.stdout.write('og: wrote og.png and apple-touch-icon.png\n')
