import { getThemeScript } from '../core/theme-script'
import type { ThemeScriptOptions } from '../core/theme-script'

export type { ThemeScriptOptions } from '../core/theme-script'

export interface ThemeScriptPluginOptions extends ThemeScriptOptions {
  readonly nonce?: string
}

export interface ThemeScriptTag {
  readonly tag: 'script'
  readonly attrs: Readonly<Record<string, string>>
  readonly children: string
  readonly injectTo: 'head-prepend'
}

export interface ThemeScriptPlugin {
  readonly name: string
  readonly transformIndexHtml: {
    readonly order: 'post'
    readonly handler: () => ThemeScriptTag[]
  }
}

export function themeScript({
  nonce,
  ...options
}: ThemeScriptPluginOptions = {}): ThemeScriptPlugin {
  const children = getThemeScript(options)
  const attrs: Record<string, string> = nonce === undefined ? {} : { nonce }

  return {
    name: 'spaceman-theme-script',
    transformIndexHtml: {
      order: 'post',
      handler: () => [
        { tag: 'script', attrs, children, injectTo: 'head-prepend' },
      ],
    },
  }
}
