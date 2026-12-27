<!-- Modified by LBC (2026) from Nanobrowser, Apache-2.0 -->

# Chrome Web Store submission — LBC Ultra v3.0.0

Single purpose: a user-directed AI agent in a side panel that reads and
acts on tabs the user assigns, only on the user's instruction, with
approval before final submit/send/delete/upload actions and a Stop
control. Based on Apache-2.0 Nanobrowser; `LICENSE.txt` and
`NOTICE.txt` ship inside the package.

## Permission justifications (paste-ready)
- `debugger`: "Core function: the user-directed agent reads page
  structure and performs click/type/scroll actions in tabs the user
  assigns, via the DevTools protocol. Without it the agent cannot
  reliably see or act on pages. Tasks run only on user instruction,
  final actions need approval, and Stop detaches immediately."
- Host `<all_urls>`: "The user can assign tasks on any site, which
  cannot be known in advance; access is used only for the assigned
  task tab. This is the extension's single purpose."
- `tabs` / `webNavigation`: open, navigate and track task tabs and
  page loads for the requested job.
- `scripting`: inject bundled helpers to read/act on assigned pages;
  no remotely hosted code.
- `sidePanel`: the chat interface beside the page.
- `storage` / `unlimitedStorage`: local settings, task history and
  agent state in the user's Chrome.
- `alarms` / `offscreen` / `contextMenus`: keep long tasks alive,
  background processing, and asking LBC Ultra about a selection.
- Optional `tabGroups` / `notifications` / `downloads` /
  `downloads.open`: only if the user enables those features.

## Data disclosure
Page content/DOM and screenshots of assigned tabs are sent to the
model provider the user configured (seeded default: LBC Ultra (Astra)
via lbchub.site, authenticated with the user's own lbchub.site
session token; no secret ships in the extension). Conversations,
settings and keys stay in local browser storage. Analytics are off
by default. Privacy: https://lbchub.site/privacy

## Reviewer note
"LBC Ultra is a user-directed browser agent in a side panel, based on
the Apache-2.0 Nanobrowser project (licence/attribution included in
the package as LICENSE.txt/NOTICE.txt). Sign in at lbchub.site, give
a goal, watch it work in the assigned tab, approve before any final
post/submit/send/purchase, Stop anytime. Test account/instructions:
[add before submitting]."

## Pre-submit checklist
- [ ] Live-test in Chrome: Astra round-trip, estimate to ready
      preview, visible mouse, tab discipline, Stop, approval gate.
- [ ] Privacy page at lbchub.site/privacy matches v3 data flows.
- [ ] Screenshots from real v3 UI (1280x800): side-panel chat, task
      running, approval prompt, Stop, settings.
- [ ] Reviewer test account/instructions added above.
- [ ] Upload this zip only (not v2.x); Unlisted first.
