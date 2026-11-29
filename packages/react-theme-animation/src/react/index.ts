export { useThemeAnimation } from './hooks/use-theme-animation'

export {
  SpacemanThemeProvider,
  useSpacemanTheme,
} from './components/SpacemanThemeProvider'

export {
  NextThemeProvider,
  ThemeProvider,
  useNextTheme,
  useTheme,
} from './components/NextThemeProvider'

export {
  TanStackStartThemeScript,
  TanStackThemeProvider,
  useTanStackTheme,
} from './components/TanStackThemeProvider'

export { ViteThemeProvider, useViteTheme } from './components/ViteThemeProvider'

export type {
  ColorTheme,
  SlideDirection,
  SystemThemeMode,
  Theme,
  UseThemeAnimationProps,
  UseThemeAnimationReturn,
} from '../core/types'

export { ThemeAnimationType } from '../core/types'

export {
  getSystemTheme,
  injectBaseStyles,
  prefersReducedMotion,
  resolveTheme,
  resolveThemeForServer,
  supportsViewTransitions,
} from '../core/utils/animations'

export type {
  AnimationPosition,
  ColorThemeToggle,
  ThemeAnimationOptions,
  ThemeAnimationTypeInput,
  ThemeLogoOptions,
  ThemeTransitionInput,
  ThemeTransitionOptions,
  TransitionDirection,
} from '../core/types'

export { TRANSITION_DIRECTIONS } from '../core/types'

export { preloadThemeLogo } from '../core/logo'

export { useHydrated } from './hooks/use-hydrated'
