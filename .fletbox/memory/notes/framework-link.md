# Framework link (symlink vs registry copy)

**What:** `node_modules/flet-box` must be a symlink to `../../framework/flet-box`.
A plain `npm install` re-copies the published package over it.

**Why:** the bundle failed with `No matching export ... for import "BottomBar"`
because the registry copy 1.2.2 only ships `BottomNavigation.js`, while the
local framework has the improved `BottomBar` (action-only tabs, pill indicator).
The app consumes the local framework; fixes go in its repo, never in node_modules.

**How to apply:** after any install, run `npm link flet-box` and check
`ls -ld node_modules/flet-box` shows a symlink. Run `npm run build` to confirm.
