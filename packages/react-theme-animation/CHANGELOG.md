# @space-man/react-theme-animation

## 3.2.1

### Patch Changes

- a142414: `docs/llms.txt` now tells agents to copy ui-theme.dev components from their Markdown pages and connect them to this package's hook, without the ui-theme CLI or `uitheme-web`. Agents also tell the user about tweakcn and shadcn create instead of going there.
- d499b43: The `themeScript()` Vite plugin now runs its `transformIndexHtml` hook with `order: 'post'`. Before, another plugin that prepended a tag to `<head>` put its tag above the theme script. Put `themeScript()` last in `plugins` to keep the theme script first in `<head>`.

## 3.2.0

### Minor Changes

- f8403ea: Remove the `ThemeSwitcher` and `ThemeSelector` components and their prop types. The package no longer needs `motion`, `@radix-ui/react-select` or `clsx`. Build theme controls with the hook, or pick one at ui-theme.dev. Add an API reference to the shipped docs.

### Patch Changes

- 4667107: Fix the Next.js provider leaving both `light` and `dark` on `<html>` after a theme switch. The provider now removes the `light` class that its pre-hydration script writes. With the `system` theme, the script now writes the resolved `light` or `dark` value instead of `system`, so a dark system preference no longer paints light before hydration.
- 2942c44: Ship the setup guides in the package under `docs/`, with a `docs/llms.txt` index and a new guide for Farm, Rsbuild, Rspack, webpack, esbuild, Parcel, Bun and Ionify. Agents can read the docs for the installed version from `node_modules`.
- 8dba986: Add `getThemeScript()` and a Vite plugin at `@space-man/react-theme-animation/vite`. The script applies the saved theme before React runs, so a plain React app does not flash the wrong theme on load. It works with any bundler: put the string in an inline `<script>` at the start of `<head>`. Its defaults match `ViteThemeProvider`, so the script and the provider write the same classes.
- 4064413: Point the npm `homepage` at https://rta.spaceman.sh, describe the package by what it does, and add search keywords for dark mode, color themes, theme toggles and TanStack Start. The setup guides now link to the framework guides at rta.spaceman.sh instead of the removed workspace examples.

## 3.1.0

### Minor Changes

- 104e9bc: Add a `nonce` prop to the hook and every provider. The base, keyframe fallback, logo, and `disableTransitionOnChange` `<style>` elements use it, so transitions work under a nonce-based `style-src` policy. Add `disableTransitionOnChange` to `TanStackThemeProvider` and `SpacemanThemeProvider`. Accept animation names as string literals, such as `'circle'`, for `animationType`.

  Keep circle, triangle, blurred circle, and gradient reveals on the clicked element when the root element is zoomed. Let a rejected theme change retry the same theme. Ignore stale stored themes and color themes in the Next.js and TanStack Start pre-hydration scripts; `TanStackStartThemeScript` accepts `themes` and `colorThemes` for this check. Freeze CSS transitions for palette changes in the Vite and Next.js providers when `disableTransitionOnChange` is set. Remove the transition freeze only after React applies the new theme class, so CSS transitions no longer run in Firefox and WebKit. Write server theme values to storage once, after hydration. Keep the system theme in state and update it from the media query listener.

  Document that `TanStackThemeProvider` defaults `systemThemeMode` to `'css'` and `TanStackStartThemeScript` defaults it to `'js'`.

## 3.0.1

### Patch Changes

- d734c04: Expose `colorThemes` from `useThemeAnimation` and every provider context (Spaceman, Next, Vite and TanStack). The value is the resolved list, so it is `['default']` when the prop is not set, and it is also present before hydration. A theme picker can now read the list from `useTheme()` instead of keeping a second copy.
- 6aec0b5: Remove stale release notes and readiness references from the package README and setup guides.

## 3.0.0

### Major Changes

- e3d1421: Ship ESM only and remove the CommonJS exports. Replace `require()` calls with static `import` or dynamic `import()`.

  Reduce the published package with shared compiled modules, minified JavaScript, and no source maps. Keep all existing ESM entry points, type declarations, built-in controls, and required dependencies. Validate the compiled exports and controls through public package imports.

- 9a21f6e: Require React and React DOM 18 or newer and Motion 12 or newer. Keep Radix Select 2 or newer and the controls' dependencies required. Verify these minimum versions and current peers using extracted npm archives.

  Keep theme updates working when storage reads or writes fail. Match server defaults during hydration before restoring saved browser preferences. Apply ThemeSelector styling, placeholder, and palette-label props and notify provider-backed selector consumers. Deprecate themeLabel because the selector changes palettes.

  Update compatible workspace dependencies, clear the production security findings, and add browser, archive, and security gates to release CI. Document the supported versions, fixed release blockers, and remaining versioning and publisher checks. TypeScript stays on 5.9.3 until the declaration builder supports newer compilers.

### Minor Changes

- 74b832d: Unify animated mode and palette changes across the hook and all providers. Add per-call element and CSS-pixel origins while retaining boolean animation bypass arguments. Use a 400 ms default, preserve explicit durations on large displays, and replace the blurred reveal's large filtered masks with a bounded edge feather.

  Add directional clip-path and gradient wipes, triangle reveals, fixed origins, and stationary SVG logos with paired destination assets and automatic sizing. Coordinate rapid requests per document and preserve updates through reduced motion, failed captures, and unsupported animation APIs.

  Clean provider and example code under the shared Oxlint rules. Replace local anti-slop links with the published antislop-plugin and use Oxlint/Oxfmt for workspace and release checks. Add browser, runtime, and public API checks, including selectors that change from pointer to keyboard input. Update transition and contributor guides.

## 2.3.0

### Minor Changes

- 2d4fed2: Introduce TanStack Start support in Spaceman React Theme Animation.
  - Add and document `TanStackThemeProvider` for TanStack Start hydration and SSR-compatible theme flows.
  - Improve initialization behavior to reduce theme flash and hydration mismatch risk.
  - Consolidate release messaging around TanStack Start support as the primary v2.2.0 feature.

## 2.1.0

### Minor Changes

- 22f2368: ---

  ## "@space-man/react-theme-animation": minor
  - Add NextThemeProvider optimized for Next.js and SSR frameworks with pre-hydration script injection
  - Add TanStackThemeProvider optimized for TanStack Start with useHydrated() integration
  - Add ViteThemeProvider optimized for Vite React SPAs with lightweight client-only rendering
  - Revert SpacemanThemeProvider to basic provider without SSR optimizations
  - Add animationOff optional parameter to all theme toggle functions (switchTheme, toggleTheme, toggleLightTheme, toggleDarkTheme)
  - Enable instant theme switching without animations when needed
  - Add toggleLightTheme() function for direct toggle to light theme
  - Add toggleDarkTheme() function for direct toggle to dark theme
  - Add createColorThemeToggle() factory function for creating color theme toggles
  - Add isColorThemeActive() function to check if specific color theme is active
  - Add universal SSR support with pre-hydration script injection in NextThemeProvider
  - Add CSP support via nonce prop for inline script injection
  - Add disablePreHydrationScript prop to opt out of flash prevention
  - Add disableAnimationOnInit prop to skip animation during hydration
  - Add nonce prop (NextThemeProvider only)
  - Add disablePreHydrationScript prop (NextThemeProvider only)
  - Add disableAnimationOnInit prop (NextThemeProvider only)
  - Add disableTransitionOnChange prop (ViteThemeProvider only)
  - Add attribute prop for HTML attribute selection ('class' or 'data-theme')
  - Add globalClassName prop for dark theme class name
  - Add colorThemePrefix prop for color theme class prefix
  - Add storageKey and colorStorageKey props for localStorage customization
  - Add onThemeChange and onColorThemeChange callback props
  - Add Next.js / SSR Setup Guide with App Router, Pages Router, and CSP examples
  - Add TanStack Start Setup Guide with isomorphic rendering patterns
  - Add Vite React SPA Setup Guide with client-side setup and routing examples
  - Restructure README to highlight the v2 release with 66% reduction in verbosity
  - Add Provider Selection Table comparing all framework-specific providers
  - Consolidate API Reference with shared hook interface table
  - SpacemanThemeProvider reverted to basic provider (use NextThemeProvider for SSR)
  - Hook renamed to useNextTheme() when using NextThemeProvider

## 2.2.0

### Minor Changes

- Introduce TanStack Start support in Spaceman React Theme Animation.
  - Add and document `TanStackThemeProvider` for TanStack Start hydration and SSR-compatible theme flows.
  - Improve initialization behavior to reduce theme flash and hydration mismatch risk.
  - Consolidate release messaging around TanStack Start support as the primary v2.2.0 feature.

## 2.1.0

### Minor Changes

## "@space-man/react-theme-animation": minor

- Add NextThemeProvider optimized for Next.js and SSR frameworks with pre-hydration script injection
- Add TanStackThemeProvider optimized for TanStack Start with useHydrated() integration
- Add ViteThemeProvider optimized for Vite React SPAs with lightweight client-only rendering
- Revert SpacemanThemeProvider to basic provider without SSR optimizations
- Add animationOff optional parameter to all theme toggle functions (switchTheme, toggleTheme, toggleLightTheme, toggleDarkTheme)
- Enable instant theme switching without animations when needed
- Add toggleLightTheme() function for direct toggle to light theme
- Add toggleDarkTheme() function for direct toggle to dark theme
- Add createColorThemeToggle() factory function for creating color theme toggles
- Add isColorThemeActive() function to check if specific color theme is active
- Add universal SSR support with pre-hydration script injection in NextThemeProvider
- Add CSP support via nonce prop for inline script injection
- Add disablePreHydrationScript prop to opt out of flash prevention
- Add disableAnimationOnInit prop to skip animation during hydration
- Add nonce prop (NextThemeProvider only)
- Add disablePreHydrationScript prop (NextThemeProvider only)
- Add disableAnimationOnInit prop (NextThemeProvider only)
- Add disableTransitionOnChange prop (ViteThemeProvider only)
- Add attribute prop for HTML attribute selection ('class' or 'data-theme')
- Add globalClassName prop for dark theme class name
- Add colorThemePrefix prop for color theme class prefix
- Add storageKey and colorStorageKey props for localStorage customization
- Add onThemeChange and onColorThemeChange callback props
- Add Next.js / SSR Setup Guide with App Router, Pages Router, and CSP examples
- Add TanStack Start Setup Guide with isomorphic rendering patterns
- Add Vite React SPA Setup Guide with client-side setup and routing examples
- Restructure README to highlight v2.1 features with 66% reduction in verbosity
- Add Provider Selection Table comparing all framework-specific providers
- Consolidate API Reference with shared hook interface table
- SpacemanThemeProvider reverted to basic provider (use NextThemeProvider for SSR)
- Hook renamed to useNextTheme() when using NextThemeProvider

## 2.0.0

### Major Changes

- 33abc9f: ## Spaceman React Theme Animation v2
  - Add a functions to direct toggle between different color themes
  - Update Vite Theme Provider to handle theme toggling and persistence
  - Add function to manage and check active themes
  - Add functions to toggle light and dark themes directly

## 1.1.1

### Patch Changes

- 61afead: Fix `SlideDirection` not being exported in `src/index.ts`
  - Added `SlideDirection` to the export list in `src/index.ts` to ensure it is available for external use.
  - Optimized GIFs in the README for better performance and visual quality.

## 1.1.0

### Minor Changes

- fe43109: Add slide animation to theme animation hook
  - Add slide animation options to the theme animation hook.
  - Add SlideDirection prop to the theme animation hook.
  - Update documentation to reflect new slide animation features.

## 1.0.4

### Patch Changes

- a54a5fe: Add a `ViteThemeProvider` and fix `Themeswitcher` component
  - This commit introduces a new `ViteThemeProvider` component that centralizes theme management for the `ThemeSelector` and `ThemeSwitcher` components in vite react SPAs.
  - It also fixes the `Themeswitcher` component to ensure it works correctly with motion library.

## 1.0.3

### Patch Changes

- daf14b0: Setup Prettier formatter in the project
  - This commit adds Prettier configuration and a GitHub Action to check formatting.

## 1.0.2

### Patch Changes

- cc37368: Fix hydration errors in Next.js
  - Ensure `SpacemanThemeProvider` only renders children after the component has mounted

## 1.0.1

### Patch Changes

- ea09895: Update documentation
  - Create a seperate `getting-started.md` guide for better clarity
  - Add detailed usage examples for `SpacemanThemeProvider`, `ThemeSwitcher`, and `ThemeSelector`
  - Include advanced configuration options and TypeScript support details
  - Ensure all examples are up-to-date with the latest API changes
  - Add an sample next.js app to demonstrate usage

- 96a65da: Initial release of @space-man/react-theme-animation with smooth view transition animations, multi-theme support, and comprehensive TypeScript support.

  Features:
  - 🎨 Smooth view transition animations for theme switching
  - 🌓 Multi-theme support (light, dark, system)
  - 🎯 Color theme variants
  - 🪝 Powerful useThemeAnimation hook
  - 🧩 Ready-to-use ThemeSwitcher and ThemeSelector components
  - 🎛️ Centralized state management with SpacemanThemeProvider
  - 🔄 State synchronization between components
  - 🔧 Full TypeScript support
