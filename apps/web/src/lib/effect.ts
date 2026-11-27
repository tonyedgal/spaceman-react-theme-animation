import { createContext, use } from 'react'

import { ThemeAnimationType } from '@space-man/react-theme-animation'

export interface Effect {
  readonly type: ThemeAnimationType
  readonly label: string
}

export const effects: readonly Effect[] = [
  { type: ThemeAnimationType.CIRCLE, label: 'Circle' },
  { type: ThemeAnimationType.BLUR_CIRCLE, label: 'Blur' },
  { type: ThemeAnimationType.SLIDE, label: 'Slide' },
  { type: ThemeAnimationType.CLIP_PATH, label: 'Wipe' },
  { type: ThemeAnimationType.POLYGON_GRADIENT, label: 'Gradient' },
  { type: ThemeAnimationType.TRIANGLE, label: 'Triangle' },
  { type: ThemeAnimationType.SVG_LOGO, label: 'Logo' },
]

export interface EffectState {
  readonly effect: ThemeAnimationType
  readonly setEffect: (effect: ThemeAnimationType) => void
}

export const EffectContext = createContext<EffectState | null>(null)

export function useEffectChoice(): EffectState {
  const value = use(EffectContext)

  if (value === null) throw new Error('useEffectChoice needs EffectProvider')

  return value
}
