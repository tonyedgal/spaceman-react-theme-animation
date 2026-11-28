# Spaceman React Theme Animation

**Read [AGENTS.md](AGENTS.md) first.** It holds the rules for coding, testing,
human communication, and commits. This file describes the project.

Spaceman React Theme Animation is a TypeScript monorepo for an animated theme
library and its website. The published library is
`@space-man/react-theme-animation`. The website workspace is `web`; it serves
rta.spaceman.sh.

## Stack

- pnpm workspaces and Turborepo. Use the pnpm version in the root
  `packageManager` field.
- Library: TypeScript, React, the View Transitions API, tsup, and Playwright.
  Peer dependencies are `react`, `react-dom`, `motion`, and
  `@radix-ui/react-select`.
- Website: TanStack Start, fully prerendered, Tailwind CSS v4, Motion, Radix
  Dialog, and Shiki at build time.
- oxlint with the antislop plugin and the root `oxlint.config.ts`. oxfmt
  controls formatting.

## Project structure

```text
packages/react-theme-animation/    # Published @space-man/react-theme-animation
  src/core/                        # Transitions, logo, types, and animation utilities
  src/react/components/            # Providers, pre-hydration scripts, ThemeSwitcher, ThemeSelector
  src/react/hooks/                 # useThemeAnimation, storage, and transition helpers
  src/tanstack/                    # TanStack Start server helpers
  tests/browser/                   # Playwright fixture and specs
  tests/types/                     # Consumer type contracts
  scripts/                         # Packed package and subpath import checks
  docs/                            # Setup guides for Next.js, Vite and TanStack Start
apps/web/                          # rta.spaceman.sh landing page
  src/components/                  # One component per file
  src/lib/                         # Site data, text, prompts, and snippets
  scripts/                         # SEO, OG image, highlight, and postbuild scripts
.changeset/                        # Pending package release notes
```

The setup guides live in a separate repository,
`spaceman-rta-framework-guides`. They deploy to rta.spaceman.sh/guides/.

## Common commands

Run these from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm --filter @space-man/react-theme-animation build
pnpm --filter @space-man/react-theme-animation typecheck
pnpm --filter @space-man/react-theme-animation test
pnpm --filter @space-man/react-theme-animation test:types
pnpm --filter @space-man/react-theme-animation test:unit
pnpm --filter @space-man/react-theme-animation test:browser
pnpm --filter web dev
pnpm --filter web build
pnpm --filter web typecheck
pnpm lint
pnpm format:check
```

The library browser fixture uses `http://127.0.0.1:4187`. The website dev
server uses port 3010; `pnpm --filter web preview` uses port 3011. Check for an
existing server before starting another server. Build the library before
testing a consumer: the browser fixture and the website import the built
entry points from `dist`.

## Public API

- Imports are flat. Consumers import everything from
  `@space-man/react-theme-animation`. The subpaths `/core`, `/react`, and
  `/tanstack` exist; do not move documented imports to them.
- Each framework has its own provider and hook:
  - Next.js: `ThemeProvider` / `useTheme`, also exported as
    `NextThemeProvider` / `useNextTheme`.
  - Vite and plain React apps: `ViteThemeProvider` / `useViteTheme`.
  - TanStack Start: `TanStackStartThemeScript` with `TanStackThemeProvider` /
    `useTanStackTheme`.
  - `SpacemanThemeProvider` / `useSpacemanTheme` is the general provider.
- Check a prop against the published type declarations before documenting it.
  Only the Next.js provider accepts `nonce` and `disableTransitionOnChange`.
- Changing exports needs a Changeset and a packed package check.

## Theme and animation contracts

- Keep light/dark mode and color themes distinct. Mode classes are `light`,
  `dark`, and `system`. Color themes use `.theme-<name>` and
  `.theme-<name>.dark`.
- The pre-hydration script and the provider must write the same classes for the
  same state. After any switch, `<html>` holds exactly one mode class. Use
  next-themes as the reference for this contract.
- `TanStackThemeProvider` defaults `systemThemeMode` to `'css'`, and
  `TanStackStartThemeScript` defaults it to `'js'`. Examples pass the same value
  to both.
- Preserve storage behavior, hydration, reduced motion, interrupted transitions,
  and error cleanup when changing the transition path.
- Read the official View Transitions documentation before animation changes.
  Inspect actual browser behavior, including high DPI displays.
- Animation origins use viewport-relative CSS pixels. Use the clicked element
  or an explicit origin. Do not multiply DOM rectangles by `devicePixelRatio`.

## Website work

- Every route is prerendered. The site deploys as a static-assets-only
  Cloudflare Worker on the free plan. Do not add server functions or Worker
  code that runs per request.
- `wrangler.jsonc` binds the custom domain rta.spaceman.sh. The guide Workers
  own the `rta.spaceman.sh/guides/*` routes; the landing build excludes
  `/guides/` from prerendering. `public/_redirects` handles bare guide paths.
- `scripts/seo.ts` writes the sitemap, `robots.txt`, `llms.txt`,
  `llms-full.txt`, and `public/docs/*.md` from the package docs. Edit the
  package docs, not the generated copies.
- `scripts/highlight.ts` writes Shiki tokens to `src/generated/`. Keep Shiki out
  of browser imports.
- The design follows the tactile rules: an oklch ink scale per palette, one
  primary action, concentric corners (outer radius = inner radius + padding),
  and 44pt touch targets on phones.
- The Get started modal is a centered dialog on desktop and a draggable bottom
  sheet on phones. Its prompts live in `src/lib/prompts.ts`; the guides
  repository keeps a matching copy.
- Check new UI at 320px, 375px and desktop widths in both themes.

## Verification and releases

Use the browser suite for rendered theme behavior. Test both transition
directions, reduced motion, origins, and cleanup. The Playwright projects cover
Chromium at several pixel ratios, WebKit, and Firefox. Save repeatable visual
evidence when checking animation appearance. State any manual testing that
remains.

Run the checks relevant to the change. Run `pnpm lint` and `pnpm format:check`
before pushing, and distinguish existing findings from failures introduced by
the task. Do not silence lint errors or edit generated files to hide a failure.

Version 3 is the last major release. Do not publish a major version.

- Use a patch for every change, including new features: `pnpm changeset:patch`.
- Use a minor only for a breaking change: `pnpm changeset:feature`. Add a
  `MIGRATION.md` step for each breaking change.
- Do not use `pnpm changeset:breaking`.

Keep separate features in separate Changeset files. Do not hand-edit generated versions or changelogs.
Follow [RELEASING.md](RELEASING.md) to publish.

Follow the `/auto-commit` workflow in [AGENTS.md](AGENTS.md). Keep commits scoped
and preserve stashes. Push and publish only within the human's explicit
authorization.
