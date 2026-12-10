# SPA Build Tools Setup Guide

Requires React and React DOM 18 or newer.

Set up `@space-man/react-theme-animation` in a React single-page app built with Farm, Rsbuild, Rspack, webpack, esbuild, Parcel, Bun or Ionify. For Vite, read [Vite setup](./vite-setup.md).

Every build tool uses the same provider and the same no-flash script. Only the way the script gets into `index.html` changes.

## Installation

```bash
npm install @space-man/react-theme-animation
```

## Provider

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

`ViteThemeProvider` works with any bundler. The name comes from the first SPA setup it supported.

## Theme Toggle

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

## Prevent The Flash On Load

A single-page app paints `index.html` before React runs. Without a script, a saved dark theme shows light for a moment. `getThemeScript()` returns a script that reads the saved theme and writes the same classes as `ViteThemeProvider`. Put it in an inline `<script>` first in `<head>`.

If you change `storageKey`, `colorStorageKey`, `themes` or `colorThemes` on the provider, pass the same values to `getThemeScript()` or `themeScript()`.

### Farm

Farm runs Vite plugins. Add `themeScript()` to `vitePlugins`:

```ts
// farm.config.ts
import { defineConfig } from '@farmfe/core'
import { themeScript } from '@space-man/react-theme-animation/vite'

export default defineConfig({
  compilation: { input: { index: './index.html' } },
  plugins: ['@farmfe/plugin-react'],
  vitePlugins: [themeScript()],
})
```

If you add other Vite plugins, put `themeScript()` last in `vitePlugins`.

### Rsbuild

Pass the script in `html.tags`, first in `<head>`:

```ts
// rsbuild.config.ts
import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { getThemeScript } from '@space-man/react-theme-animation/core'

export default defineConfig({
  plugins: [pluginReact()],
  html: {
    template: './index.html',
    tags: [
      { tag: 'script', children: getThemeScript(), head: true, append: false },
    ],
  },
})
```

### Rspack

Put the script first in the `templateContent` of `HtmlRspackPlugin`:

```js
// rspack.config.mjs
import { rspack } from '@rspack/core'
import { getThemeScript } from '@space-man/react-theme-animation/core'

export default {
  entry: './src/main.tsx',
  plugins: [
    new rspack.HtmlRspackPlugin({
      templateContent: `<!doctype html>
<html lang="en">
  <head>
    <script>${getThemeScript()}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
    }),
  ],
}
```

### webpack

Put the script first in the `templateContent` of `html-webpack-plugin`:

```js
// webpack.config.mjs
import HtmlWebpackPlugin from 'html-webpack-plugin'
import { getThemeScript } from '@space-man/react-theme-animation/core'

export default {
  entry: './src/main.tsx',
  plugins: [
    new HtmlWebpackPlugin({
      templateContent: `<!doctype html>
<html lang="en">
  <head>
    <script>${getThemeScript()}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
    }),
  ],
}
```

### Parcel, Bun and Ionify

These tools build from `index.html`. Write that file from a template before each build. Add a marker first in the template's `<head>`:

```html
<!-- index.template.html -->
<!doctype html>
<html lang="en">
  <head>
    <!-- theme-script -->
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./src/main.tsx"></script>
  </body>
</html>
```

```js
// scripts/html.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { getThemeScript } from '@space-man/react-theme-animation/core'

const template = readFileSync('index.template.html', 'utf8')

writeFileSync(
  'index.html',
  template.replace(
    '<!-- theme-script -->',
    `<script>${getThemeScript()}</script>`,
  ),
)
```

Run the script before the dev server and the build:

```json
{
  "scripts": {
    "dev": "node scripts/html.mjs && parcel index.html",
    "build": "node scripts/html.mjs && parcel build index.html"
  }
}
```

For Bun, use `bun ./index.html` and `bun build ./index.html --outdir dist`. For Ionify, use `ionify dev` and `ionify build`. Add `index.html` to `.gitignore`.

Parcel 2 needs package exports turned on to resolve the package's subpaths. Add this to the root `package.json`:

```json
{
  "@parcel/resolver-default": { "packageExports": true }
}
```

### esbuild

esbuild does not write HTML. Write `dist/index.html` in the build script, from the same template as above:

```js
// build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import * as esbuild from 'esbuild'
import { getThemeScript } from '@space-man/react-theme-animation/core'

mkdirSync('dist', { recursive: true })

writeFileSync(
  'dist/index.html',
  readFileSync('index.template.html', 'utf8').replace(
    '<!-- theme-script -->',
    `<script>${getThemeScript()}</script>`,
  ),
)

await esbuild.build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  outdir: 'dist',
})
```

In this template, the module script points at the built file: `<script type="module" src="./main.js"></script>`.

### Any other tool

Put this tag first in `<head>` of the HTML the tool serves:

```ts
import { getThemeScript } from '@space-man/react-theme-animation/core'

const tag = `<script>${getThemeScript()}</script>`
```

## Script Options

The defaults match `ViteThemeProvider`.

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

The Vite plugin `themeScript()` also takes `nonce` for a Content Security Policy.

## Check The Setup

1. Switch to dark and reload. The page must load dark, with no light frame.
2. Toggle the theme. `<html>` must hold one mode class at a time.

## Reference Examples

Each build tool has a working app in the [build tool examples](https://github.com/tonyedgal/spaceman-rta-framework-guides/tree/main/apps).

## See Also

- [Vite setup](./vite-setup.md) for provider props, color themes and common issues
- [Theme transitions](./theme-transitions.md)
