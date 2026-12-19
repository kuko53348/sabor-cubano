# Modal live theme

**What:** The framework's `Modal` shell (panel, border, header, footer, overlay, plain-string text) now subscribes to `subscribeTheme` and repaints from the live palette; the subscription is released on unmount/destroy. Explicit color props still win.

**Why:** The dialog shell was created once with token values captured at build time. Widgets inside repainted on a theme change, but the panel itself kept the old white/dark surface until the modal was closed and reopened.

**How to apply:** Theme changes while any Modal is open now update it in place. If a browser still shows the old behavior, it is holding the pre-fix JS in an open tab/cache: reload the page (or close and reopen the app), then rerun `npm run build` so `www/` carries the fix too.

**Updated:** 2026-12-19
