import { createRootRoute } from '@tanstack/react-router'

import { AppRoot } from '@/components/AppRoot'
import { RootDocument } from '@/components/RootDocument'
import { site } from '@/lib/site'
import { verificationTags } from '@/lib/verification'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content:
          'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content',
      },
      { name: 'author', content: site.author.name },
      { name: 'color-scheme', content: 'light dark' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: `${site.url}/og.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: site.author.handle },
      { name: 'twitter:image', content: `${site.url}/og.png` },
      {
        name: 'theme-color',
        content: '#f9f9f8',
        media: '(prefers-color-scheme: light)',
      },
      {
        name: 'theme-color',
        content: '#0c0c0b',
        media: '(prefers-color-scheme: dark)',
      },
      ...verificationTags(),
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  shellComponent: RootDocument,
  component: AppRoot,
})
