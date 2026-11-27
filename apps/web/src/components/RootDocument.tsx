import { HeadContent, Scripts } from '@tanstack/react-router'
import React from 'react'

import { colorThemes } from '@/lib/site'
import { TanStackStartThemeScript } from '@space-man/react-theme-animation'

export function RootDocument({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang='en' className='dark' suppressHydrationWarning>
      <head>
        <TanStackStartThemeScript
          defaultTheme='dark'
          systemThemeMode='js'
          colorThemes={[...colorThemes]}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
