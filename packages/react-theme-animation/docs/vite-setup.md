# Vite React SPA Setup Guide

Version 3 requires React and React DOM >=18, Motion >=12, and Radix Select >=2.

Complete guide for using `@space-man/react-theme-animation` in Vite-based React single-page applications.

This package ships ESM only. Use `import` for library APIs. See the [migration guide](../../../MIGRATION.md) for CommonJS applications.

## Installation

```bash
npm install @space-man/react-theme-animation
```

## Recommended Imports

Import everything from the package root:

```tsx
import {
  ViteThemeProvider,
  useViteTheme,
} from '@space-man/react-theme-animation'
```

## When To Use This Provider

Use `ViteThemeProvider` when you need:

- client-side theme persistence in a SPA
- animated view-transition theme switching
- optional transition disabling during theme changes
- multi-theme color variants without SSR-specific setup

## Basic Setup

```tsx
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { ViteThemeProvider } from '@space-man/react-theme-animation'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ViteThemeProvider defaultTheme='system' defaultColorTheme='default'>
      <App />
    </ViteThemeProvider>
  </React.StrictMode>,
)
```

## Prevent The Flash On Load

A single-page app paints `index.html` before React runs. Without a script, a saved dark theme shows light for a moment. Add the theme script to the start of `<head>`. It reads the saved theme and writes the same classes as `ViteThemeProvider`, before the first paint.

### Vite

Add the plugin to `vite.config.ts`:

```ts
import react from '@vitejs/plugin-react'
import { themeScript } from '@space-man/react-theme-animation/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), themeScript()],
})
```

### Other bundlers

`getThemeScript()` returns the script as a string. Put it in an inline `<script>` at the start of `<head>`:

```ts
import { getThemeScript } from '@space-man/react-theme-animation/core'

const html = `<script>${getThemeScript()}</script>`
```

- **Rsbuild:** pass it in `html.tags`.
- **Rspack and webpack:** put it in the `templateContent` of `HtmlRspackPlugin` or `html-webpack-plugin`.
- **Farm:** add `themeScript()` to `vitePlugins`.
- **Parcel, esbuild, Bun and Ionify:** write `index.html` from a template before the build.

Each setup is a working app in the [build tool examples](https://github.com/tonyedgal/spaceman-rta-framework-guides/tree/main/apps).

### Options

Pass the same values to the script and the provider. The defaults match `ViteThemeProvider`.

| Option              | Default                       |
| ------------------- | ----------------------------- |
| `storageKey`        | `'vite-theme'`                |
| `colorStorageKey`   | `'vite-color-theme'`          |
| `defaultTheme`      | `'system'`                    |
| `defaultColorTheme` | `'default'`                   |
| `themes`            | `['light', 'dark', 'system']` |
| `colorThemes`       | `['default']`                 |
| `globalClassName`   | `'dark'`                      |
| `colorThemePrefix`  | `'theme-'`                    |

The Vite plugin also takes `nonce` for a Content Security Policy.

## Theme Toggle Example

```tsx
import { useViteTheme } from '@space-man/react-theme-animation'

export function ThemeToggle() {
  const { theme, toggleTheme, ref } = useViteTheme()

  return (
    <button ref={ref} onClick={() => toggleTheme()}>
      {theme === 'light' ? 'Dark' : 'Light'}
    </button>
  )
}
```

## Color Theme Example

```tsx
import { useViteTheme } from '@space-man/react-theme-animation'

export function ColorThemeButtons() {
  const { createColorThemeToggle, isColorThemeActive, colorTheme } =
    useViteTheme()

  return (
    <div>
      <button
        onClick={createColorThemeToggle('blue')}
        className={isColorThemeActive('blue') ? 'active' : ''}
      >
        Blue
      </button>
      <button
        onClick={createColorThemeToggle('green')}
        className={isColorThemeActive('green') ? 'active' : ''}
      >
        Green
      </button>
      <span>Current color: {colorTheme}</span>
    </div>
  )
}
```

## Provider Props

| Prop                        | Type                      | Default                       |
| --------------------------- | ------------------------- | ----------------------------- |
| `defaultTheme`              | `Theme`                   | `'system'`                    |
| `defaultColorTheme`         | `ColorTheme`              | `'default'`                   |
| `themes`                    | `Theme[]`                 | `['light', 'dark', 'system']` |
| `colorThemes`               | `ColorTheme[]`            | `['default']`                 |
| `animationType`             | `ThemeAnimationType`      | `CIRCLE`                      |
| `duration`                  | `number`                  | `400`                         |
| `attribute`                 | `'class' \| 'data-theme'` | `'class'`                     |
| `disableTransitionOnChange` | `boolean`                 | `false`                       |
| `storageKey`                | `string`                  | `'vite-theme'`                |
| `colorStorageKey`           | `string`                  | `'vite-color-theme'`          |
| `globalClassName`           | `string`                  | `'dark'`                      |
| `colorThemePrefix`          | `string`                  | `'theme-'`                    |
| `nonce`                     | `string`                  | -                             |

## Disable CSS Transitions During Theme Change

`disableTransitionOnChange` temporarily injects a style tag that disables CSS transitions during a theme switch.

```tsx
<ViteThemeProvider defaultTheme='system' disableTransitionOnChange>
  <App />
</ViteThemeProvider>
```

This helps prevent mixed transition artifacts when the app already uses CSS transitions heavily.

## Custom Animation Configuration

```tsx
import {
  ThemeAnimationType,
  ViteThemeProvider,
} from '@space-man/react-theme-animation'
;<ViteThemeProvider
  defaultTheme='system'
  defaultColorTheme='blue'
  themes={['light', 'dark', 'system']}
  colorThemes={['default', 'blue', 'green', 'purple']}
  animationType={ThemeAnimationType.BLUR_CIRCLE}
  duration={750}
  storageKey='my-vite-theme'
  colorStorageKey='my-vite-color-theme'
>
  <App />
</ViteThemeProvider>
```

## Complete Example

```tsx
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  ThemeAnimationType,
  ViteThemeProvider,
} from '@space-man/react-theme-animation'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ViteThemeProvider
      defaultTheme='system'
      defaultColorTheme='default'
      colorThemes={['default', 'blue', 'green', 'purple']}
      animationType={ThemeAnimationType.CIRCLE}
      duration={500}
      disableTransitionOnChange
    >
      <App />
    </ViteThemeProvider>
  </React.StrictMode>,
)
```

```tsx
// src/App.tsx
import { useViteTheme } from '@space-man/react-theme-animation'

export default function App() {
  const { theme, toggleTheme, ref } = useViteTheme()

  return (
    <div>
      <button ref={ref} onClick={() => toggleTheme()}>
        {theme === 'light' ? 'Dark' : 'Light'}
      </button>
    </div>
  )
}
```

## CSS Setup

Define your CSS variables in your global stylesheet:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
}

.theme-blue {
  --primary: 221.2 83.2% 53.3%;
}

.theme-blue.dark {
  --primary: 217.2 91.2% 59.8%;
}
```

## Common Issues

### Theme Resets On Reload

Blocked `localStorage` reads use the configured defaults. Failed writes still update the mode and palette for the current page. Preferences cannot survive a reload while persistence is blocked.

### Animations Not Running

Check:

1. browser support for the View Transitions API
2. whether the triggering element has the returned `ref`
3. whether reduced motion is enabled in the OS/browser

### Theme Change Looks Too Busy

If your app already has a lot of CSS transitions, try enabling `disableTransitionOnChange`.

## Reference Example

- [Vite guide](https://github.com/tonyedgal/spaceman-rta-framework-guides/tree/main/apps/example-vite) ([live](https://rta.spaceman.sh/guides/vite/))

## See Also

- [Next.js / SSR Setup](./nextjs-setup.md)
- [TanStack Start Setup](./tanstack-start-setup.md)
- [Package README](../README.md)

See [Theme transitions](theme-transitions.md) for the shared animation settings and per-call options.
