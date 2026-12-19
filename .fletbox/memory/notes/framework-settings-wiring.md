# Framework settings wiring

**What:** the app runs on flet-box 1.2.2 and consumes the framework through the
local symlink. Theme/accent/background/language/icons/bottom-bar/sidebar all
repaint live. Framework fixes made during this pass (all in the framework repo,
uncommitted):

- `Modal.js` dialog shell subscribes to `subscribeTheme` and resolves default
  tokens live, so the open modal repaints with the theme (see
  `modal-live-theme.md`).
- Chrome bars (`AppBar`, `BottomBar`, `CollapsibleSideBar`, `Drawer`) use
  palette tokens (`colors.glass`, `colors.info`, `color-mix`) instead of
  hardcoded rgba/neon values.
- `SettingsScreen` gained `showAppBarTheme` (this app passes `false`), and
  its modals use `ariaLabel`; `ariaLabel` is now registered in
  `translateProps.js` (was an UNKNOWN prop -> runtime warning).
- `FLETBOX_VERSION` added to `src/index.d.ts`; snippets cover the uiPrefs
  helpers, `FLETBOX_VERSION` and `ariaLabel`.

**Why:** the dialog stayed stale until reopened and the framework's own
`npm test` + regression browser suite caught the missing registry/type/snippet
entries.

**How to apply:** rebuild `www/` after any framework change; if the framework
gates fail on a prop/export, fix the registry/type/snippets in the framework,
never `node_modules`.
**Updated:** 2026-12-19
