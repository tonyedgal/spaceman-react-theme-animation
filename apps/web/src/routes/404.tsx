import { createFileRoute } from '@tanstack/react-router'

import { NotFoundPage } from '@/components/NotFoundPage'
import { site } from '@/lib/site'

export const Route = createFileRoute('/404')({
  head: () => ({
    meta: [
      { title: `Page not found · ${site.name}` },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: NotFoundPage,
})
