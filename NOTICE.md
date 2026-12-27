# NOTICE

LBC Ultra (version 3.0.0) is a modified version of **Nanobrowser**, an open-source
AI web-automation Chrome extension.

- Upstream project: Nanobrowser — https://github.com/nanobrowser/nanobrowser
- Upstream licence: Apache License, Version 2.0 (see `LICENSE`, retained unchanged)
- This fork: https://github.com/LBCinchub/nanobrowser

## Modifications

This work has been modified from the upstream Nanobrowser code. Changes made for
LBC Ultra include, among others:

- Rebranding of user-visible names and strings from "Nanobrowser" to "LBC Ultra"
  (extension name and locales, side panel and settings UI, agent prompt identity,
  notifications, and Markdown export headings), and replacement of the extension
  icons with the LBC logo.
- Analytics (anonymous daily ping and usage counts) default to **off**; they send
  nothing unless the user turns them on in Settings → Privacy.
- A seeded default provider preset, "LBC Ultra (Astra)" (OpenAI-compatible,
  `https://lbchub.site/functions/lbcUltraChat/v1`, model `gpt-6.3-astra`), set as
  the default model on fresh installs. No API key or secret is shipped in code:
  the provider's key field takes the user's own lbchub.site session token, stored
  only in the user's browser like any other provider key. The welcome flow does
  not count this seeded model as ready until that token is stored, and offers
  the token field on its model step.
- Links that pointed at the upstream website, privacy page, store listings and
  uninstall feedback form now point at lbchub.site (or are removed), so LBC Ultra
  users are not sent to Nanobrowser's pages.
- Version bumped to 3.0.0.
- The developer test panel, checks and scenarios are excluded from the
  product/store build (autorun development builds only).
- `LICENSE.txt` and `NOTICE.txt` ship inside the extension package.
- Brand icons are generated at build time from
  `scripts/generate-brand-assets.mjs` so the repository alone
  reproduces the shipped zip.

References to Nanobrowser that remain in the code are intentional: attribution
(this file, the About page, and `LICENSE`), migration of data left by the old
Nanobrowser v0.2, and internal storage keys kept for compatibility.

Each modified upstream text file carries a per-file header comment,
"Modified by LBC (2026) from Nanobrowser, Apache-2.0", in that file's comment
syntax. The modified files below cannot carry a header comment — JSON has no
comment syntax, and the images are binary — so they are listed here instead.
All of them were likewise modified by LBC (2026) from Nanobrowser under
Apache-2.0 (rebranding, version, and LBC strings/icons):

- `package.json`
- `public/_locales/en/messages.json`
- `public/_locales/zh_CN/messages.json`
- `public/_locales/zh_TW/messages.json`
- `src/ui/locales/en.json`
- `src/ui/locales/zh_CN.json`
- `src/ui/locales/zh_TW.json`
- `public/brand/logo-horizontal.png`
- `public/icon-128.png`
- `public/icon-32.png`

## Licence

LBC Ultra is distributed under the Apache License, Version 2.0. See `LICENSE`
for the full text. Nanobrowser is a trademark/name of its respective owners;
this fork is not affiliated with or endorsed by the Nanobrowser project.
