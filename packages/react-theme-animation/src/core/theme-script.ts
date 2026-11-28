import {
  serializeScriptList,
  serializeScriptValue,
} from '../react/components/serialize-script-value'
import type { ColorTheme, Theme } from './types'

export interface ThemeScriptOptions {
  readonly storageKey?: string
  readonly colorStorageKey?: string
  readonly defaultTheme?: Theme
  readonly defaultColorTheme?: ColorTheme
  readonly themes?: readonly Theme[]
  readonly colorThemes?: readonly ColorTheme[]
  readonly globalClassName?: string
  readonly colorThemePrefix?: string
}

// the defaults match ViteThemeProvider so the script and the provider write the same classes
export function getThemeScript({
  storageKey = 'vite-theme',
  colorStorageKey = 'vite-color-theme',
  defaultTheme = 'system',
  defaultColorTheme = 'default',
  themes = ['light', 'dark', 'system'],
  colorThemes = ['default'],
  globalClassName = 'dark',
  colorThemePrefix = 'theme-',
}: ThemeScriptOptions = {}): string {
  const theme = serializeScriptValue(defaultTheme)
  const colorTheme = serializeScriptValue(defaultColorTheme)
  const dark = serializeScriptValue(globalClassName)

  return `(function(){try{var d=document.documentElement;var t=localStorage.getItem(${serializeScriptValue(storageKey)})||${theme};if(${serializeScriptList(themes)}.indexOf(t)<0)t=${theme};var c=localStorage.getItem(${serializeScriptValue(colorStorageKey)})||${colorTheme};if(${serializeScriptList(colorThemes)}.indexOf(c)<0)c=${colorTheme};var r=t==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t;d.classList.remove(${dark},'system','auto');if(r==='dark')d.classList.add(${dark});d.style.colorScheme=r;d.classList.add(${serializeScriptValue(colorThemePrefix)}+c);}catch(e){}})();`
}
