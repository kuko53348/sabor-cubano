# Generations

The log of every `npm run verify` run in this app, newest last. One row per
run: when it happened, whether the gates were green, which gates failed and
which codes they reported.

A **generation** is a run of consecutive failing rows that ends at the first
green one — the rows before it are the corrections that were needed. A green
row that follows a green row is a generation that needed none.

**The north metric** is the share of generations whose *first* run was green:
the code that passed the gate with no correction at all. It is measured by
`npm run metrics`, which also prints the three failures that recurred most
often and the rule each one should belong to. That list is the loop: a code
that keeps coming back and has no rule behind it is a rule that has not been
written yet.

## Gate defects

A code listed here was reported by the gate, not by the code it checked. The
window is the first and the last day it accounts for, so the runs inside it
count as passed and never feed the rule loop: that is the framework's debt,
not a correction this app needed. `Fixed` empty (`—`) means the defect is
still open. A run after `Fixed` counts again — a defect that comes back is
this app's finding until the window is reopened. Remove a row to hand its
findings back.

| Code | Seen | Fixed | Where |
| --- | --- | --- | --- |

| When | Project | Result | Gates | Codes |
| --- | --- | --- | --- | --- |
| 2026-12-19T16:40:04.688Z | sabor-cubano | ✗ | format, types, ui | FORMAT_NEEDED, TYPE_ERROR, OFF_SCALE_SPACING, OFF_SCALE_TYPE, OFF_SCALE_RADIUS, RAW_COLOR |
| 2026-12-19T16:40:16.021Z | sabor-cubano | ✗ | format, types, ui | FORMAT_NEEDED, TYPE_ERROR, OFF_SCALE_SPACING, OFF_SCALE_TYPE, OFF_SCALE_RADIUS, RAW_COLOR |
| 2026-12-19T16:41:04.273Z | sabor-cubano | ✗ | format, types, ui | FORMAT_NEEDED, TYPE_ERROR, RAW_COLOR, OFF_SCALE_TYPE |
| 2026-12-19T16:41:37.799Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:42:59.596Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:46:55.983Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:48:20.209Z | sabor-cubano | ✗ | ui | LOW_CONTRAST |
| 2026-12-19T16:48:35.355Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:49:48.247Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:52:07.118Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:53:34.503Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:54:07.891Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:54:48.830Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:55:26.808Z | sabor-cubano | ✗ | ui | OFF_SCALE_SPACING, OFF_SCALE_TYPE |
| 2026-12-19T16:55:35.182Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T16:58:17.451Z | sabor-cubano | ✗ | ui | OFF_SCALE_RADIUS, OFF_SCALE_SPACING |
| 2026-12-19T16:58:27.109Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:00:16.218Z | sabor-cubano | ✗ | ui | OFF_SCALE_SPACING |
| 2026-12-19T17:00:45.266Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:16:10.696Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:17:10.563Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:17:15.218Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:19:18.103Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:24:34.190Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:25:11.503Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:37:26.450Z | sabor-cubano | ✗ | api, types, surface | UNKNOWN_PROP, TYPE_ERROR, INVENTED_PROP |
| 2026-12-19T17:37:35.949Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:43:53.281Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:55:15.735Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T17:55:34.409Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:12:45.120Z | sabor-cubano | ✗ | types | TYPE_ERROR |
| 2026-12-19T18:13:00.759Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:17:09.572Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:19:01.816Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:24:18.467Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:25:58.957Z | sabor-cubano | ✗ | ui | OFF_SCALE_SPACING |
| 2026-12-19T18:26:05.544Z | sabor-cubano | ✗ | ui | OFF_SCALE_SPACING |
| 2026-12-19T18:26:14.455Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:29:02.629Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:30:25.133Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:31:28.420Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:33:34.841Z | sabor-cubano | ✗ | ui | LOW_CONTRAST |
| 2026-12-19T18:33:41.926Z | sabor-cubano | ✗ | ui | LOW_CONTRAST |
| 2026-12-19T18:37:06.056Z | sabor-cubano | ✗ | ui | LOW_CONTRAST |
| 2026-12-19T18:37:12.274Z | sabor-cubano | ✗ | ui | LOW_CONTRAST |
| 2026-12-19T18:37:34.925Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:43:39.195Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:55:57.392Z | sabor-cubano | ✗ | format, ui | FORMAT_NEEDED, OFF_SCALE_SPACING |
| 2026-12-19T18:56:03.950Z | sabor-cubano | ✗ | format, ui | FORMAT_NEEDED, OFF_SCALE_SPACING |
| 2026-12-19T18:56:13.819Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:57:00.034Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T18:59:50.876Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T19:01:45.150Z | sabor-cubano | ✓ | — | — |
| 2026-12-19T19:01:55.326Z | sabor-cubano | ✓ | — | — |
