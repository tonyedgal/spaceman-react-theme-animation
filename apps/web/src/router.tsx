import { createRouter } from '@tanstack/react-router'

import { routeTree } from './routeTree.gen'

export const getRouter = (): ReturnType<
  typeof createRouter<typeof routeTree>
> =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
  })
