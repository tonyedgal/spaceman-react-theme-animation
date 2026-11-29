export const site = {
  name: 'Spaceman React Theme Animation',
  shortName: 'Spaceman',
  url: 'https://rta.spaceman.sh',
  title: 'Spaceman React Theme Animation: animated dark mode for React',
  description:
    'Animated theme switching for React with the View Transitions API. Dark mode, color themes and no-flash setups for Next.js, TanStack Start and Vite.',
  packageName: '@space-man/react-theme-animation',
  github: 'https://github.com/tonyedgal/spaceman-react-theme-animation',
  guidesRepo: 'https://github.com/tonyedgal/spaceman-rta-framework-guides',
  npm: 'https://www.npmjs.com/package/@space-man/react-theme-animation',
  author: {
    name: 'Tony Edgal',
    url: 'https://x.com/TonyEdgal',
    handle: '@TonyEdgal',
  },
} as const

export type FrameworkId = 'next' | 'vite' | 'tanstack'

export interface Framework {
  readonly id: FrameworkId
  readonly label: string
  readonly guidePath: string
  readonly docPath: string
  readonly summary: string
  readonly kind: 'framework' | 'spa'
}

export const frameworks: readonly Framework[] = [
  {
    id: 'next',
    label: 'Next.js',
    guidePath: '/guides/next/',
    docPath: '/docs/nextjs-setup.md',
    summary: 'App Router setup',
    kind: 'framework',
  },
  {
    id: 'tanstack',
    label: 'TanStack Start',
    guidePath: '/guides/tanstack/',
    docPath: '/docs/tanstack-start-setup.md',
    summary: 'Root route setup',
    kind: 'framework',
  },
  {
    id: 'vite',
    label: 'Vite',
    guidePath: '/guides/vite/',
    docPath: '/docs/vite-setup.md',
    summary: 'Single-page app setup',
    kind: 'spa',
  },
]

export type BuildToolId =
  | 'farm'
  | 'rsbuild'
  | 'rspack'
  | 'webpack'
  | 'esbuild'
  | 'parcel'
  | 'bun'
  | 'ionify'

export type SetupId = FrameworkId | BuildToolId

export interface BuildTool {
  readonly id: BuildToolId
  readonly label: string
}

export const buildTools: readonly BuildTool[] = [
  { id: 'farm', label: 'Farm' },
  { id: 'rsbuild', label: 'Rsbuild' },
  { id: 'rspack', label: 'Rspack' },
  { id: 'webpack', label: 'webpack' },
  { id: 'esbuild', label: 'esbuild' },
  { id: 'parcel', label: 'Parcel' },
  { id: 'bun', label: 'Bun' },
  { id: 'ionify', label: 'Ionify' },
]

export const setupIds: readonly SetupId[] = [
  ...frameworks.map((item) => item.id),
  ...buildTools.map((item) => item.id),
]

export const colorThemes = [
  'default',
  'caffeine',
  'mono',
  'supabase',
  'mocha',
  'perpetuity',
] as const

export type ColorThemeName = (typeof colorThemes)[number]

export const colorThemeLabels: Record<ColorThemeName, string> = {
  default: 'Sand',
  caffeine: 'Caffeine',
  mono: 'Mono',
  supabase: 'Supabase',
  mocha: 'Mocha',
  perpetuity: 'Perpetuity',
}
