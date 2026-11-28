---
'@space-man/react-theme-animation': patch
---

Add `getThemeScript()` and a Vite plugin at `@space-man/react-theme-animation/vite`. The script applies the saved theme before React runs, so a plain React app does not flash the wrong theme on load. It works with any bundler: put the string in an inline `<script>` at the start of `<head>`. Its defaults match `ViteThemeProvider`, so the script and the provider write the same classes.
