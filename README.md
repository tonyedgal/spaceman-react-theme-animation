# spaceman-react-theme-animation

Monorepo for `@space-man/react-theme-animation` and its example apps.

## Documentation

- [Package README](./packages/react-theme-animation/README.md) - installation, release notes, API overview, and package usage
- [Next.js / SSR Setup Guide](./packages/react-theme-animation/docs/nextjs-setup.md) - Next.js App Router, Pages Router, SSR, and `NextThemeProvider` / `useNextTheme`
- [TanStack Start Setup Guide](./packages/react-theme-animation/docs/tanstack-start-setup.md) - cookie-based SSR and pre-hydration script setups
- [Vite React SPA Setup Guide](./packages/react-theme-animation/docs/vite-setup.md) - client-side setup and Vite provider usage
- [Contributing Guide](./CONTRIBUTING.md) - monorepo structure, development workflow, and verification commands
- [Security Policy](./SECURITY.md) - private vulnerability reporting guidance
- [Support Guide](./SUPPORT.md) - issue reporting and support expectations
- [Migration Guide](./MIGRATION.md) - root-import migration notes and compatibility paths
- [Theme Transitions](./packages/react-theme-animation/docs/theme-transitions.md) - effects, origins, logos, and lifecycle
- [Releasing Guide](./RELEASING.md) - release flow and local provenance verification

## Package

- [`packages/react-theme-animation`](./packages/react-theme-animation/) - published package source

## Website

- [`apps/web`](./apps/web/) - the [rta.spaceman.sh](https://rta.spaceman.sh) website, built with TanStack Start and deployed to Cloudflare

## Framework Guides

The framework guides live in [spaceman-rta-framework-guides](https://github.com/tonyedgal/spaceman-rta-framework-guides):

- [Next.js guide](https://rta.spaceman.sh/guides/next/)
- [Vite guide](https://rta.spaceman.sh/guides/vite/)
- [TanStack Start guide](https://rta.spaceman.sh/guides/tanstack/)

## Development

```bash
pnpm install
pnpm build
```
