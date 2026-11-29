# API Reference

Requires React and React DOM 18 or newer.

## Imports

Import everything from the package root:

```tsx
import {
  NextThemeProvider,
  TanStackThemeProvider,
  ViteThemeProvider,
  useThemeAnimation,
} from '@space-man/react-theme-animation'
```

The root is the client API. Use `/tanstack` for server cookie helpers and `/core` for server utilities such as `getThemeScript()`.

## Providers

| Provider                | Use it for                 | Setup guide                                         |
| ----------------------- | -------------------------- | --------------------------------------------------- |
| `NextThemeProvider`     | Next.js and other SSR apps | [Next.js](nextjs-setup.md)                          |
| `TanStackThemeProvider` | TanStack Start             | [TanStack Start](tanstack-start-setup.md)           |
| `ViteThemeProvider`     | Single-page apps           | [Vite](vite-setup.md), [others](spa-build-tools.md) |
| `SpacemanThemeProvider` | Any other React app        | This page                                           |

Every provider accepts `nonce` and `disableTransitionOnChange`.

## Shared Hook Return

Each provider's hook returns the same values.

| Property                 | Type                                                                    | Description                               |
| ------------------------ | ----------------------------------------------------------------------- | ----------------------------------------- |
| `theme`                  | `Theme`                                                                 | The saved mode: light, dark or system     |
| `colorTheme`             | `ColorTheme`                                                            | The palette key                           |
| `resolvedTheme`          | `'light' \| 'dark'`                                                     | The mode the page shows                   |
| `systemTheme`            | `'light' \| 'dark'`                                                     | The OS preference                         |
| `ref`                    | `RefObject<HTMLButtonElement \| null>`                                  | Put it on the button that starts a switch |
| `setTheme`               | `(theme: Theme) => void`                                                | Set the mode with no animation            |
| `setColorTheme`          | `(colorTheme: ColorTheme) => void`                                      | Set the palette with no animation         |
| `switchTheme`            | `(theme: Theme, options?: ThemeTransitionInput) => Promise<void>`       | Set the mode with an animation            |
| `switchColorTheme`       | `(colorTheme: string, options?: ThemeTransitionInput) => Promise<void>` | Set the palette with an animation         |
| `toggleTheme`            | `(options?: ThemeTransitionInput) => Promise<void>`                     | Switch between light and dark             |
| `toggleLightTheme`       | `(options?: ThemeTransitionInput) => Promise<void>`                     | Switch to light                           |
| `toggleDarkTheme`        | `(options?: ThemeTransitionInput) => Promise<void>`                     | Switch to dark                            |
| `toggleColorTheme`       | `ColorThemeToggle`                                                      | Go to the next palette                    |
| `createColorThemeToggle` | `(colorTheme: string) => ColorThemeToggle`                              | Make a handler for one palette            |
| `isColorThemeActive`     | `(colorTheme: string) => boolean`                                       | Check the current palette                 |
| `switchThemeFromElement` | `(theme: Theme, element: HTMLButtonElement) => Promise<void>`           | Animate from a given element              |

## General Provider

```tsx
import {
  SpacemanThemeProvider,
  useSpacemanTheme,
} from '@space-man/react-theme-animation'

export function App() {
  return (
    <SpacemanThemeProvider defaultTheme='system' defaultColorTheme='default'>
      <ThemeToggle />
    </SpacemanThemeProvider>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme, ref } = useSpacemanTheme()

  return (
    <button ref={ref} onClick={() => toggleTheme()}>
      {theme === 'light' ? 'Dark' : 'Light'}
    </button>
  )
}
```

## See Also

- [Theme transitions](theme-transitions.md)
