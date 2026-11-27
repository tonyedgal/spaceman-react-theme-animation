import { createFileRoute } from '@tanstack/react-router'

import { HomePage } from '@/components/HomePage'
import { site } from '@/lib/site'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: 'en',
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${site.url}/#library`,
      name: site.name,
      alternateName: site.packageName,
      description: site.description,
      url: `${site.url}/`,
      codeRepository: site.github,
      programmingLanguage: ['TypeScript', 'React'],
      runtimePlatform: ['Next.js', 'Vite', 'TanStack Start'],
      license: 'https://opensource.org/licenses/MIT',
      keywords:
        'react theme animation, view transitions, dark mode, theme toggle, color themes, next.js, vite, tanstack start, shadcn',
      author: {
        '@type': 'Person',
        name: site.author.name,
        url: site.author.url,
      },
    },
  ],
}

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: site.title },
      { name: 'description', content: site.description },
      { property: 'og:title', content: site.title },
      { property: 'og:description', content: site.description },
      { property: 'og:url', content: `${site.url}/` },
      { name: 'twitter:title', content: site.title },
      { name: 'twitter:description', content: site.description },
    ],
    links: [{ rel: 'canonical', href: `${site.url}/` }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(structuredData).replaceAll('<', '\\u003c'),
      },
    ],
  }),
  component: HomePage,
})
