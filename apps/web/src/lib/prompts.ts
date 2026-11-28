import type { FrameworkId } from './site'

const install =
  'Install @space-man/react-theme-animation, motion and @radix-ui/react-select with the project’s package manager. It needs React 18 or newer. If a release-age policy blocks the install, stop and ask me instead of changing it.'

const tailwind =
  "If the app uses Tailwind CSS v4, add `@custom-variant dark (&:is(.dark *));` to the global stylesheet and define the dark values under `.dark`. If it uses the prebuilt ThemeSwitcher or ThemeSelector, also add `@source '../node_modules/@space-man/react-theme-animation/dist';` after `@import 'tailwindcss';`, with the path adjusted to the stylesheet’s folder."

const agentsNote = (doc: string): string =>
  `Add a note to AGENTS.md, creating it if needed: before changing theming, read https://rta.spaceman.sh/llms.txt and https://rta.spaceman.sh${doc}.`

const closing =
  'Run the project’s build and make sure it passes.\n\nWhen you’re done, ask me which transition effect and color themes I’d like.'

const numbered = (steps: readonly string[]): string =>
  steps.map((step, index) => `${index + 1}. ${step}`).join('\n')

const prompts: Record<FrameworkId, string> = {
  next: [
    'Set up @space-man/react-theme-animation in this Next.js project with the App Router.',
    'If the folder is empty, create the project first: npx create-next-app@latest . --yes',
    '',
    numbered([
      install,
      'Create `app/providers.tsx` with `\'use client\'`. Wrap `children` in `NextThemeProvider` from `@space-man/react-theme-animation` with `defaultTheme="system"` and `defaultColorTheme="default"`. Render `<Providers>` inside `<body>` in `app/layout.tsx`, and add `suppressHydrationWarning` to `<html>`. The provider adds its own pre-hydration script, so the page does not flash.',
      tailwind,
      'Add a theme toggle client component. Call `useNextTheme()`, put its `ref` on the button so the transition starts from it, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('/docs/nextjs-setup.md'),
      closing,
    ]),
  ].join('\n'),
  vite: [
    'Set up @space-man/react-theme-animation in this React project with Vite.',
    'If the folder is empty, create the project first: npm create vite@latest . -- --template react-ts',
    '',
    numbered([
      install,
      'In `src/main.tsx`, wrap `<App />` in `ViteThemeProvider` from `@space-man/react-theme-animation` with `defaultTheme="system"` and `defaultColorTheme="default"`.',
      'To stop a flash of the wrong theme on load, add `themeScript()` from `@space-man/react-theme-animation/vite` to the plugins in `vite.config.ts`. It applies the saved theme before React runs. If you change `storageKey`, `colorStorageKey` or `colorThemes` on the provider, pass the same values to `themeScript()`.',
      tailwind,
      'Add a theme toggle component. Call `useViteTheme()`, put its `ref` on the button so the transition starts from it, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('/docs/vite-setup.md'),
      closing,
    ]),
  ].join('\n'),
  tanstack: [
    'Set up @space-man/react-theme-animation in this TanStack Start project.',
    'If the folder is empty, create the project first: npm create @tanstack/start@latest',
    '',
    numbered([
      install,
      'In `src/routes/__root.tsx`, render `<TanStackStartThemeScript defaultTheme="system" systemThemeMode="js" />` first in `<head>`, add `suppressHydrationWarning` to `<html>`, and wrap the body content in `TanStackThemeProvider` with `defaultTheme="system"`, `defaultColorTheme="default"` and `systemThemeMode="js"`. Both come from `@space-man/react-theme-animation`. Pass the same `systemThemeMode` to both so they write the same classes.',
      tailwind,
      'Add a theme toggle component. Call `useTanStackTheme()`, put its `ref` on the button so the transition starts from it, disable the button until `isHydrated` is true, and call `toggleTheme()` on click. You can use the prebuilt `<ThemeSwitcher />` instead.',
      agentsNote('/docs/tanstack-start-setup.md'),
      closing,
    ]),
  ].join('\n'),
}

export function getPrompt(framework: FrameworkId): string {
  return prompts[framework]
}
