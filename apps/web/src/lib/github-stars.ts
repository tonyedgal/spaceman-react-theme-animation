import { environmentManager, queryOptions } from '@tanstack/react-query'
import { z } from 'zod'

import { site } from './site'

const repo = site.github.replace('https://github.com/', '')

const storageKey = `github-stars:${repo}`

const freshFor = 60 * 60 * 1000

const compact = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

class GitHubError extends Error {
  public readonly status: number

  public constructor(status: number) {
    super(`GitHub responded with ${String(status)}`)
    this.status = status
  }
}

const cachedStars = z.object({ count: z.number(), at: z.number() })

const repoResponse = z.object({ stargazers_count: z.number() })

type CachedStars = z.infer<typeof cachedStars>

function readCache(): CachedStars | undefined {
  try {
    const parsed = cachedStars.safeParse(
      JSON.parse(localStorage.getItem(storageKey) ?? ''),
    )

    return parsed.success ? parsed.data : undefined
  } catch {
    return undefined
  }
}

function writeCache(count: number): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ count, at: Date.now() }))
  } catch {
    // storage can be blocked; the count still shows for this visit
  }
}

async function fetchStars(signal: Readonly<AbortSignal>): Promise<number> {
  const cached = readCache()

  if (cached !== undefined && Date.now() - cached.at < freshFor)
    return cached.count

  const response = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  })

  if (!response.ok) {
    if (cached !== undefined) return cached.count

    throw new GitHubError(response.status)
  }

  const { stargazers_count: count } = repoResponse.parse(await response.json())

  writeCache(count)

  return count
}

export function formatCount(count: number): string {
  return compact.format(count).toLowerCase()
}

export const starsQuery = queryOptions({
  queryKey: ['github-stars', repo],
  queryFn: async ({ signal }) => fetchStars(signal),
  staleTime: freshFor,
  // a finite gc timer on the server keeps the prerender process alive
  gcTime: environmentManager.isServer() ? Infinity : 24 * freshFor,
  refetchOnWindowFocus: false,
  retry: (failures, error) =>
    !(error instanceof GitHubError && [403, 404].includes(error.status)) &&
    failures < 1,
})
