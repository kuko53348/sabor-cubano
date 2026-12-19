# Status

The handover file. Rewrite these lines as you work.

**Doing:** nothing in flight.

**Done and verified:** 276 Cuban recipes from the APK as local data + photos;
welcome at `/` (photo background + card, "Entrar a la cocina" → `/home`);
home, recipes (search + category modal from a button), recipe detail
(checklist, favourite), favourites, settings; no AppBar — bottom bar with a
Menú tab that opens the drawer, sidebar on wide screens; no `/about` (Ajustes
carries About). App surfaces 24, tile/thumb 20, pills 999. Own icon + splash
with blurred recipe photo at opacity 0.05. Language defaults to Spanish and
switches live. Framework fixes: Modal live repaint, chrome palette tokens,
`showAppBarTheme`, `ariaLabel` registry, `FLETBOX_VERSION` type + snippets.
`npm run verify` → 0 errors, 3 warnings (white hero text on photo scrim),
3 review items (list empty-state notes). `npm run build` → 550.6 KB single
app.js. Framework `npm test` green; regression browser suite 290 OK.

**Not done / half-done:** the 3 contrast warnings are intentional (white text
on the dark scrim over a photo); the remaining review notes are empty/loading
states for lists. Background preset labels in Ajustes are still English.

**Next:** visual pass on desktop (sidebar) width and the wide hero, if asked.

**Blocked:** none.

**Updated:** 2026-12-19 · Modal shell repaints live on theme changes; framework
gates green; reload old tabs before testing.