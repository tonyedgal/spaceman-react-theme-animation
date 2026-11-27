import { site } from './site'
import type { FrameworkId } from './site'

export const managers = ['npm', 'pnpm', 'yarn', 'bun'] as const

export type Manager = (typeof managers)[number]

export const installCommand = {
  npm: `npm i ${site.packageName}`,
  pnpm: `pnpm add ${site.packageName}`,
  yarn: `yarn add ${site.packageName}`,
  bun: `bun add ${site.packageName}`,
} satisfies Record<Manager, string>

export interface Snippet {
  readonly file: string
  readonly code: string
}

export const usage = {
  next: {
    file: 'app/providers.tsx',
    code: `'use client'

import { ThemeProvider } from '${site.packageName}'

export function Providers({ children }) {
  return (
    <ThemeProvider defaultTheme='system' animationType='circle'>
      {children}
    </ThemeProvider>
  )
}`,
  },
  vite: {
    file: 'src/main.tsx',
    code: `import { ViteThemeProvider } from '${site.packageName}'

createRoot(document.getElementById('root')!).render(
  <ViteThemeProvider defaultTheme='system' animationType='circle'>
    <App />
  </ViteThemeProvider>,
)`,
  },
  tanstack: {
    file: 'src/routes/__root.tsx',
    code: `import {
  TanStackStartThemeScript,
  TanStackThemeProvider,
} from '${site.packageName}'

<html lang='en' suppressHydrationWarning>
  <head>
    <TanStackStartThemeScript systemThemeMode='js' />
    <HeadContent />
  </head>
  <body>
    <TanStackThemeProvider systemThemeMode='js' animationType='circle'>
      <Outlet />
    </TanStackThemeProvider>
  </body>
</html>`,
  },
} satisfies Record<FrameworkId, Snippet>

export const swatches = {
  default: { hue: 255, chroma: 0.16 },
  caffeine: { hue: 55, chroma: 0.11 },
  mono: { hue: 0, chroma: 0 },
  supabase: { hue: 155, chroma: 0.15 },
  mocha: { hue: 30, chroma: 0.09 },
  perpetuity: { hue: 195, chroma: 0.1 },
} as const

export interface CodeToken {
  readonly k: string
  readonly c: string
  readonly s: Readonly<Record<string, string | undefined>>
}

export interface CodeLine {
  readonly k: string
  readonly t: readonly CodeToken[]
}

export const demoCode = {
  effects: {
    file: 'providers.tsx',
    code: `<ThemeProvider
  animationType='blur-circle'
  duration={450}
>
  {children}
</ThemeProvider>

// circle · blur-circle · slide
// clip-path · polygon-gradient
// triangle · svg-logo`,
  },
  colors: {
    file: 'providers.tsx',
    code: `<ThemeProvider
  colorThemes={['default', 'caffeine']}
>

const { switchColorTheme } = useTheme()

switchColorTheme('caffeine', {
  element: event.currentTarget,
})`,
  },
  origin: {
    file: 'tap-anywhere.tsx',
    code: `const { switchTheme } = useTheme()

onClick={(event) =>
  switchTheme('dark', {
    origin: {
      x: event.clientX,
      y: event.clientY,
    },
  })
}`,
  },
  hook: {
    file: 'theme-state.tsx',
    code: `const {
  theme,
  resolvedTheme,
  colorTheme,
  switchTheme,
  switchColorTheme,
  toggleTheme,
  ref, // on the trigger
} = useTheme()`,
  },
} satisfies Record<string, Snippet>

export type DemoCodeId = keyof typeof demoCode
