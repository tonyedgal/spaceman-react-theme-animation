import type { BuildToolId, FrameworkId, SetupId } from './site'

const install =
  'Install @space-man/react-theme-animation, motion and @radix-ui/react-select with the project’s package manager. It needs React 18 or newer. If a release-age policy blocks the install, stop and ask me instead of changing it.'

const tailwind =
  "If the app uses Tailwind CSS v4, add `@custom-variant dark (&:is(.dark *));` to the global stylesheet and define the dark values under `.dark`. If it uses the prebuilt ThemeSwitcher or ThemeSelector, also add `@source '../node_modules/@space-man/react-theme-animation/dist';` after `@import 'tailwindcss';`, with the path adjusted to the stylesheet’s folder."

const docs = 'node_modules/@space-man/react-theme-animation/docs'

const readDocs = (file: string): string =>
  `Before you change code, read \`${docs}/${file}\`. It matches the installed version. Open \`${docs}/llms.txt\` only if you need another topic.`

const agentsNote = (file: string): string =>
  `Add a note to AGENTS.md, creating it if needed: before changing theming, read \`${docs}/llms.txt\` and \`${docs}/${file}\`.`

const closing =
  'Run the project’s build and make sure it passes.\n\nWhen you’re done, ask me which transition effect and color themes I’d like.'

const numbered = (steps: readonly string[]): string =>
  steps.map((step, index) => `${index + 1}. ${step}`).join('\n')

const frameworkPrompts: Record<FrameworkId, string> = {
  next: [
    'Set up @space-man/react-theme-animation in this Next.js project with the App Router.',
    'If the folder is empty, create the project first: npx create-next-app@latest . --yes',
    '',
    numbered([
      install,
      readDocs('nextjs-setup.md'),
      'Create `app/providers.tsx` with `\'use client\'`. Wrap `children` in `NextThemeProvider` from `@space-man/react-theme-animation` with `defaultTheme="system"` and `defaultColorTheme="default"`. Render `<Providers>` inside `<body>` in `app/layout.tsx`, and add `suppressHydrationWarning` to `<html>`. The provider adds its own pre-hydration script, so the page does not flash.',
      tailwind,
      'Add a theme toggle client component. Call `useNextTheme()`, put its `ref` on the button so the transition starts from it, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('nextjs-setup.md'),
      closing,
    ]),
  ].join('\n'),
  vite: [
    'Set up @space-man/react-theme-animation in this React project with Vite.',
    'If the folder is empty, create the project first: npm create vite@latest . -- --template react-ts',
    '',
    numbered([
      install,
      readDocs('vite-setup.md'),
      'In `src/main.tsx`, wrap `<App />` in `ViteThemeProvider` from `@space-man/react-theme-animation` with `defaultTheme="system"` and `defaultColorTheme="default"`.',
      'To stop a flash of the wrong theme on load, add `themeScript()` from `@space-man/react-theme-animation/vite` to the plugins in `vite.config.ts`. It applies the saved theme before React runs. If you change `storageKey`, `colorStorageKey` or `colorThemes` on the provider, pass the same values to `themeScript()`.',
      tailwind,
      'Add a theme toggle component. Call `useViteTheme()`, put its `ref` on the button so the transition starts from it, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('vite-setup.md'),
      closing,
    ]),
  ].join('\n'),
  tanstack: [
    'Set up @space-man/react-theme-animation in this TanStack Start project.',
    'If the folder is empty, create the project first: npm create @tanstack/start@latest',
    '',
    numbered([
      install,
      readDocs('tanstack-start-setup.md'),
      'In `src/routes/__root.tsx`, render `<TanStackStartThemeScript defaultTheme="system" systemThemeMode="js" />` first in `<head>`, add `suppressHydrationWarning` to `<html>`, and wrap the body content in `TanStackThemeProvider` with `defaultTheme="system"`, `defaultColorTheme="default"` and `systemThemeMode="js"`. Both come from `@space-man/react-theme-animation`. Pass the same `systemThemeMode` to both so they write the same classes.',
      tailwind,
      'Add a theme toggle component. Call `useTanStackTheme()`, put its `ref` on the button so the transition starts from it, disable the button until `isHydrated` is true, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('tanstack-start-setup.md'),
      closing,
    ]),
  ].join('\n'),
}

const htmlScript =
  'add a `scripts/html.mjs` that reads `index.template.html`, replaces a `<!-- theme-script -->` marker placed first in `<head>` with `<script>${getThemeScript()}</script>`, and writes `index.html`. Import `getThemeScript` from `@space-man/react-theme-animation/core`. Run the script before the dev server and the build in `package.json`, and add `index.html` to `.gitignore`.'

const scriptSteps: Record<BuildToolId, [name: string, step: string]> = {
  farm: [
    'Farm',
    'add `themeScript()` from `@space-man/react-theme-animation/vite` to `vitePlugins` in `farm.config.ts`.',
  ],
  rsbuild: [
    'Rsbuild',
    "add `{ tag: 'script', children: getThemeScript(), head: true, append: false }` to `html.tags` in `rsbuild.config.ts`. Import `getThemeScript` from `@space-man/react-theme-animation/core`.",
  ],
  rspack: [
    'Rspack',
    'put `<script>${getThemeScript()}</script>` first in `<head>` in the `templateContent` of `HtmlRspackPlugin` in `rspack.config.mjs`. Import `getThemeScript` from `@space-man/react-theme-animation/core`.',
  ],
  webpack: [
    'webpack',
    'put `<script>${getThemeScript()}</script>` first in `<head>` in the `templateContent` of `html-webpack-plugin` in `webpack.config.mjs`. Import `getThemeScript` from `@space-man/react-theme-animation/core`.',
  ],
  esbuild: [
    'esbuild',
    'write `dist/index.html` in the build script from `index.template.html`, replacing a `<!-- theme-script -->` marker placed first in `<head>` with `<script>${getThemeScript()}</script>`. Import `getThemeScript` from `@space-man/react-theme-animation/core`.',
  ],
  parcel: [
    'Parcel',
    `${htmlScript} Also add \`"@parcel/resolver-default": { "packageExports": true }\` to the root \`package.json\` so Parcel resolves the package subpaths.`,
  ],
  bun: ['Bun', htmlScript],
  ionify: ['Ionify', htmlScript],
}

const spaPrompt = (tool: BuildToolId): string => {
  const [name, step] = scriptSteps[tool]

  return [
    `Set up @space-man/react-theme-animation in this React single-page app built with ${name}.`,
    '',
    numbered([
      install,
      readDocs('spa-build-tools.md'),
      'In the app entry, like `src/main.tsx`, wrap `<App />` in `ViteThemeProvider` from `@space-man/react-theme-animation` with `defaultTheme="system"` and `defaultColorTheme="default"`. The provider works with any build tool.',
      `To stop a flash of the wrong theme on load, ${step} The script applies the saved theme before React runs. If you change \`storageKey\`, \`colorStorageKey\` or \`colorThemes\` on the provider, pass the same values to the script.`,
      tailwind,
      'Add a theme toggle component. Call `useViteTheme()`, put its `ref` on the button so the transition starts from it, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('spa-build-tools.md'),
      closing,
    ]),
  ].join('\n')
}

const isFramework = (setup: SetupId): setup is FrameworkId =>
  setup === 'next' || setup === 'vite' || setup === 'tanstack'

export function getPrompt(setup: SetupId): string {
  return isFramework(setup) ? frameworkPrompts[setup] : spaPrompt(setup)
}
