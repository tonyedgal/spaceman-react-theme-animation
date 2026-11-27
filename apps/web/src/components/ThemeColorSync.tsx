import { useEffect } from 'react'

import { useTanStackTheme } from '@space-man/react-theme-animation'

const colors = { light: '#f9f9f8', dark: '#0c0c0b' } as const

export function ThemeColorSync(): null {
  const { resolvedTheme, isHydrated } = useTanStackTheme()

  // the os-based theme-color tags are wrong once the visitor picks a theme in the app
  useEffect(() => {
    if (!isHydrated) return

    for (const tag of document.querySelectorAll<HTMLMetaElement>(
      'meta[name="theme-color"]',
    )) {
      tag.content = colors[resolvedTheme]
    }
  }, [resolvedTheme, isHydrated])

  return null
}
