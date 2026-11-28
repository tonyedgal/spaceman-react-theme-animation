---
'@space-man/react-theme-animation': patch
---

Fix the Next.js provider leaving both `light` and `dark` on `<html>` after a theme switch. The provider now removes the `light` class that its pre-hydration script writes. With the `system` theme, the script now writes the resolved `light` or `dark` value instead of `system`, so a dark system preference no longer paints light before hydration.
