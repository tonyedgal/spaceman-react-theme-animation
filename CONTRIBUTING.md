# Contributing

This guide tells you how to set up the repository, check a change and open a pull request.

## Requirements

- Node.js 22 or newer.
- pnpm. Use the version in the root `packageManager` field.

## Repository

The repository is a pnpm workspace. Turborepo runs the tasks. Changesets manages releases.

| Path                                  | Contents                                    |
| ------------------------------------- | ------------------------------------------- |
| `packages/react-theme-animation`      | The published package                       |
| `packages/react-theme-animation/docs` | The setup guides. They ship in the package. |
| `apps/web`                            | The rta.spaceman.sh website                 |

The example apps live in a separate repository, [spaceman-rta-framework-guides](https://github.com/tonyedgal/spaceman-rta-framework-guides). Add or change an example app there.

## Set up

1. Clone the repository.

   ```bash
   git clone https://github.com/tonyedgal/spaceman-react-theme-animation.git
   cd spaceman-react-theme-animation
   ```

2. Install the dependencies.

   ```bash
   pnpm install
   ```

3. Build the package. The browser tests and the website import the built files.

   ```bash
   pnpm --filter @space-man/react-theme-animation build
   ```

## Run

```bash
pnpm --filter web dev
```

The website runs on port 3010. The browser test fixture runs on port 4187.

## Check a change

Run the checks for the code you changed.

```bash
pnpm --filter @space-man/react-theme-animation typecheck
pnpm --filter @space-man/react-theme-animation test
pnpm --filter @space-man/react-theme-animation test:browser
pnpm --filter web build
pnpm lint
pnpm format:check
```

Run the packed package check when you change exports, dependencies or shipped files:

```bash
pnpm --filter @space-man/react-theme-animation exec node scripts/check-packed-package.mjs
```

## Docs

Edit the guides in `packages/react-theme-animation/docs`. The website copies them at build time. Do not edit the copies in `apps/web/public/docs`.

When you change behavior, update the guide for that behavior in the same pull request. Write in the style of short sentences, active voice and one term for one idea.

## Changesets

Add a changeset when a change affects the published package.

- Use a patch for every change, including new features: `pnpm changeset:patch`.
- Use a minor only for a breaking change: `pnpm changeset:feature`. Add a step to `MIGRATION.md`.
- Do not publish a major version. Version 3 is the last major.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org). Examples:

- `feat(next): add root ThemeProvider alias`
- `fix(tanstack): sync server color theme updates`
- `docs: rewrite the package README`

## Pull requests

Keep each pull request to one change. In the description, include:

- what changed;
- any change to the API or behavior;
- the checks you ran.

## Dependencies

- The package needs React and React DOM 18 or newer.
- TypeScript stays on 5.9.
- The repository uses a release-age policy for new packages. Do not turn it off.
