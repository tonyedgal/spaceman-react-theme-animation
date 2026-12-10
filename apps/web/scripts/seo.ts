import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { frameworks, site } from '../src/lib/site.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const publicDir = join(root, 'public')

const docsSource = join(root, '..', '..', 'packages', 'react-theme-animation')

function lastCommitDate(paths: readonly string[]): string | undefined {
  try {
    const output = execFileSync(
      'git',
      ['log', '-1', '--format=%cI', '--', ...paths],
      { cwd: root, encoding: 'utf8' },
    ).trim()

    return output === '' ? undefined : output
  } catch {
    return undefined
  }
}

const homeDate = lastCommitDate(['src', join(docsSource, 'README.md')])

const urls = [
  { loc: `${site.url}/`, lastmod: homeDate },
  ...frameworks.map((item) => ({
    loc: `${site.url}${item.guidePath}`,
    lastmod: undefined,
  })),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, lastmod }) =>
      `  <url>\n    <loc>${loc}</loc>${lastmod === undefined ? '' : `\n    <lastmod>${lastmod}</lastmod>`}\n  </url>`,
  )
  .join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`

const docs = [
  ['README.md', 'readme.md'],
  ['docs/nextjs-setup.md', 'nextjs-setup.md'],
  ['docs/vite-setup.md', 'vite-setup.md'],
  ['docs/tanstack-start-setup.md', 'tanstack-start-setup.md'],
  ['docs/spa-build-tools.md', 'spa-build-tools.md'],
  ['docs/theme-transitions.md', 'theme-transitions.md'],
  ['docs/api-reference.md', 'api-reference.md'],
] as const

mkdirSync(join(publicDir, 'docs'), { recursive: true })

for (const [from, to] of docs) {
  copyFileSync(join(docsSource, from), join(publicDir, 'docs', to))
}

const readme = readFileSync(join(docsSource, 'README.md'), 'utf8')

const versionMatch = /"version":\s*"([^"]+)"/.exec(
  readFileSync(join(docsSource, 'package.json'), 'utf8'),
)

const version = versionMatch?.[1] ?? 'latest'

const llms = `# ${site.name}

> ${site.description}

Package: \`${site.packageName}\` (version ${version}, ESM only, React 18 or newer).

Install with \`npm i ${site.packageName}\`, then pick the provider for your framework:

- Next.js: \`NextThemeProvider\` in a \`'use client'\` providers file, hook \`useNextTheme\`.
- TanStack Start: \`TanStackStartThemeScript\` in \`<head>\` and \`TanStackThemeProvider\`, hook \`useTanStackTheme\`.
- Single-page app (Vite): \`ViteThemeProvider\`, hook \`useViteTheme\`. Add \`themeScript()\` from \`${site.packageName}/vite\` to stop the flash on load. Other build tools: ${site.guidesRepo}
- Any React app: \`SpacemanThemeProvider\`, hook \`useSpacemanTheme\`.

Put the hook's \`ref\` on the toggle button so the transition starts from it. The providers add the \`dark\` class to \`<html>\` and a \`theme-<name>\` class for color themes.

## Setup guides

${frameworks
  .map(
    (item) =>
      `- [${item.label} setup](${site.url}${item.docPath}): full setup, props and common issues`,
  )
  .join('\n')}
- [Other SPA build tools setup](${site.url}/docs/spa-build-tools.md): Farm, Rsbuild, Rspack, webpack, esbuild, Parcel, Bun and Ionify
- [Theme transitions](${site.url}/docs/theme-transitions.md): the seven effects, origins, durations and SVG logos
- [API reference](${site.url}/docs/api-reference.md): imports, providers and the shared hook

## Components and themes

The package ships no UI components. Pick theme controls at https://www.ui-theme.dev/docs/components and keep @space-man/react-theme-animation as the theme library, or build a control with the hook. Copy a control's source from its Markdown page (add .mdx to the URL). Do not run the ui-theme CLI or install uitheme-web; replace its imports with this package's hook. Tell the user they can make color themes at https://tweakcn.com or https://ui.shadcn.com/create.

## Example apps

${frameworks
  .map((item) => `- [${item.label} guide](${site.url}${item.guidePath})`)
  .join('\n')}
- [Source of the guides](${site.guidesRepo})

## Links

- [GitHub](${site.github})
- [npm](${site.npm})
`

writeFileSync(join(publicDir, 'sitemap.xml'), sitemap)

writeFileSync(join(publicDir, 'robots.txt'), robots)

writeFileSync(join(publicDir, 'llms.txt'), llms)

writeFileSync(join(publicDir, 'llms-full.txt'), `${llms}\n---\n\n${readme}`)

process.stdout.write(
  `seo: ${urls.length} sitemap urls, ${docs.length} docs, llms.txt\n`,
)
