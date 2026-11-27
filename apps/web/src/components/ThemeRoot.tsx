import { Outlet } from '@tanstack/react-router'
import React from 'react'

import { useEffectChoice } from '@/lib/effect'
import { colorThemes } from '@/lib/site'
import {
  TanStackThemeProvider,
  ThemeAnimationType,
} from '@space-man/react-theme-animation'

import { ThemeColorSync } from './ThemeColorSync'

const logos = { logoLight: '/logo-light.svg', logoDark: '/logo-dark.svg' }

export function ThemeRoot(): React.JSX.Element {
  const { effect } = useEffectChoice()
  const logo = effect === ThemeAnimationType.SVG_LOGO ? logos : {}

  return (
    <TanStackThemeProvider
      themes={['light', 'dark', 'system']}
      colorThemes={[...colorThemes]}
      defaultTheme='dark'
      defaultColorTheme='default'
      systemThemeMode='js'
      animationType={effect}
      duration={450}
      {...logo}
    >
      <ThemeColorSync />
      <Outlet />
    </TanStackThemeProvider>
  )
}
