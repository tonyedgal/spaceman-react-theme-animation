---
'@space-man/react-theme-animation': patch
---

The `themeScript()` Vite plugin now runs its `transformIndexHtml` hook with `order: 'post'`. Before, another plugin that prepended a tag to `<head>` put its tag above the theme script. Put `themeScript()` last in `plugins` to keep the theme script first in `<head>`.
