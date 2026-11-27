import { useSyncExternalStore } from 'react'

const phoneQuery = '(width < 48rem)'

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(phoneQuery)

  query.addEventListener('change', onChange)

  return () => {
    query.removeEventListener('change', onChange)
  }
}

export function useIsPhone(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(phoneQuery).matches,
    () => false,
  )
}
