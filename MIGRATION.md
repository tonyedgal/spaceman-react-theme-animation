# Migration

## 3.2: No UI components

The package no longer ships `ThemeSwitcher` or `ThemeSelector`, and it no longer needs `motion` or `@radix-ui/react-select`.

1. Remove the `ThemeSwitcher` and `ThemeSelector` imports.
2. Build a control with the provider hook, or pick one at [ui-theme.dev](https://www.ui-theme.dev/docs/components). Keep this package as the theme library.
3. Remove the Tailwind `@source` line for this package.
4. Remove `motion` and `@radix-ui/react-select` if nothing else in the app uses them.

## Planned v3: ESM only

The next release removes CommonJS exports. Use static `import` in ESM code.
For a CommonJS application, use dynamic `import()` from an async function:

```js
async function readServerTheme(themeCookie, colorCookie) {
  const { buildServerThemeData } =
    await import('@space-man/react-theme-animation/tanstack')
  return buildServerThemeData(themeCookie, colorCookie)
}
```

Update TypeScript module settings to match the application framework.
Do not rely on a removed `.cjs` entry.

Both controls and their required dependencies remain. Existing ESM import paths
remain. Compiled modules share code, JavaScript is minified, and source maps are
not included. Animated helpers also accept per-call options while retaining
boolean bypass arguments. See the [transition guide](packages/react-theme-animation/docs/theme-transitions.md).

Upgrade React and React DOM to at least 18, Motion to at least 12, and Radix Select to at least 2. React 17 and Motion 11 are no longer supported. Keep all required peers installed.

Storage failures no longer prevent theme updates. Without usable storage, the theme lasts for the current page. The hook exposes server defaults during hydration, then restores saved browser preferences.

`ThemeSelector` now applies styling, placeholder, and palette-label props. Its callback also runs when a provider owns the state. Remove duplicate side effects if the same callback is passed to both the provider and the selector. `themeLabel` is deprecated; use `ThemeSwitcher` for mode selection.

## Server-only imports

Use `/tanstack` for server cookie helpers and `/core` for server-safe utilities.
The root entry also imports React controls and Motion. Do not import the root
entry from a Next React Server Component for a server-only helper.

```ts
import { buildServerThemeData } from '@space-man/react-theme-animation/tanstack'
import { resolveThemeForServer } from '@space-man/react-theme-animation/core'
```

## Root Imports

Version 2 standardizes public imports on the package root:

```tsx
import { ThemeProvider, useTheme } from '@space-man/react-theme-animation'
```

Prefer root imports for client APIs. Keep server helpers on their server-safe subpaths.

For Next.js App Router, keep provider and hook imports inside client components. The recommended
shape is a local `app/providers.tsx` file with `'use client'` that imports `ThemeProvider` from the
package root, then a server `app/layout.tsx` that renders `<Providers>`.

## What Changed

The package keeps compatibility subpath exports, but they are no longer the documented primary API.

Use this:

```tsx
import {
  NextThemeProvider,
  TanStackThemeProvider,
  ViteThemeProvider,
  ThemeSwitcher,
  ThemeSelector,
  useThemeAnimation,
  buildServerThemeData,
} from '@space-man/react-theme-animation'
```

Instead of older patterns like:

```tsx
import { useThemeAnimation } from '@space-man/react-theme-animation/react'
import { buildServerThemeData } from '@space-man/react-theme-animation/tanstack'
```

## Compatibility

These subpath exports still exist for migration safety:

- `@space-man/react-theme-animation/react`
- `@space-man/react-theme-animation/core`
- `@space-man/react-theme-animation/tanstack`

The subpaths remain supported in v3. `/core` and `/tanstack` also keep server-only code separate from the controls.

## Recommended Update

1. Change imports to `@space-man/react-theme-animation`.
2. Keep behavior the same.
3. Keep server-only helpers on `/core` or `/tanstack`.
