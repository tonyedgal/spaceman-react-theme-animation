import { useQuery } from '@tanstack/react-query'
import React from 'react'

import { formatCount, starsQuery } from '@/lib/github-stars'
import { site } from '@/lib/site'
import { text } from '@/lib/text'

import { GitHubIcon } from './icons/GitHubIcon'

export function GitHubStars(): React.JSX.Element {
  const { data } = useQuery(starsQuery)

  const label =
    data === undefined
      ? text.githubLabel
      : `${text.githubLabel}, ${String(data)} ${text.stars}`

  return (
    <a
      href={site.github}
      aria-label={label}
      className='press btn btn-secondary px-2.5 max-md:h-11'
    >
      <GitHubIcon />
      <span className='text-ink-11 min-w-7 text-center tabular-nums'>
        {data === undefined ? text.empty : formatCount(data)}
      </span>
    </a>
  )
}
