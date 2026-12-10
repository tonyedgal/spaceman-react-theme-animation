import { useEffect } from 'react'

// palettes use oklch, which the browser chrome may not read as a theme-color
function toRgb(color: string): string | undefined {
  const context = document.createElement('canvas').getContext('2d')

  if (!context) return undefined

  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)

  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data

  return `rgb(${red}, ${green}, ${blue})`
}

export function ThemeColorSync(): null {
  // the os-based theme-color tags are wrong once the visitor picks a mode or a palette
  useEffect(() => {
    const root = document.documentElement

    const sync = (): void => {
      const color = toRgb(getComputedStyle(root).backgroundColor)

      if (color === undefined) return

      for (const tag of document.querySelectorAll<HTMLMetaElement>(
        'meta[name="theme-color"]',
      )) {
        tag.content = color
      }
    }

    sync()

    const observer = new MutationObserver(sync)

    observer.observe(root, { attributes: true, attributeFilter: ['class'] })

    return (): void => {
      observer.disconnect()
    }
  }, [])

  return null
}
