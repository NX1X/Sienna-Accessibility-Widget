# Changelog

All notable changes to this copy of Sienna are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Version scheme

From 3.0.0, this fork has its own versions, by
[Semantic Versioning](https://semver.org/):

- **Major:** a change that can break a website that uses the widget.
- **Minor:** a new feature.
- **Patch:** a fix.

Earlier releases had the form `2.1.0-nx1x.<n>`. There, `2.1.0` was the version of
the original Sienna, and `<n>` counted the releases of this fork.

The code is still based on Sienna 2.1.0, the last release of the original author
under the MIT license. The versions of this fork have no relation to the npm
package `sienna-accessibility`. All npm releases from 2.2.0 on have a proprietary
license. Do not take code or files from them.

## [Unreleased]

## [3.2.0] - 2027-01-01

### Added

- The npm package `@nx1x/sienna-accessibility-widget`, with the widget, the fonts
  and the licenses. It has no dependencies and no install scripts. The release
  has the same package as a `.tgz` file.
- CI and the release check the content of the npm package: only listed files, no
  source maps, no paths of home folders and no secrets.

### Changed

- The build writes the browser bundle to `dist/sienna.js` and copies the fonts to
  `dist/fonts/`. Before, the bundle was `dist/sienna-accessibility.umd.js`.

## [3.1.0] - 2026-12-31

### Changed

- The default branch is now `main`.
- The language list of the menu changed. A visitor with a saved language that is
  not in the list gets the language of the page, or English.
- eslint 10.16.0 to 10.17.0 and typescript-eslint 8.74.0 to 8.76.0. These are the
  newest releases that are at least 14 days old.
- The views badge in the README uses hits.dwyl.com.

### Fixed

- The HTML minifier of the build also accepts `--!>` as the end of a comment, as
  browsers do (CodeQL `js/bad-tag-filter`). The templates have no such comment.

## [3.0.0] - 2026-12-31

The first release with the fork's own version number. It has no breaking changes
from 2.1.0-nx1x.3.

### Changed

- New version scheme. Semver reads `2.1.0-nx1x.<n>` as a pre-release, so update
  tools could skip those versions.

### Fixed

- The `aria-label` of the profile buttons now follows a language change while the
  menu is open. Before, it kept the language of the first render.

## [2.1.0-nx1x.3] - 2026-12-31

The first release under Apache-2.0.

### Added

- Right-to-left menu and Page Structure panel for Hebrew. Before, the menu was
  right-to-left only if the page itself was.
- Hebrew text for the language selector, the screen reader messages and the
  message about image tooltips on mobile devices.
- The old language code `iw` now selects Hebrew.
- The OpenDyslexic font files in `fonts/`, and a zip bundle in each release with
  the widget, the fonts and the licenses.
- `NOTICE`, `SECURITY.md` and `CONTRIBUTING.md`.
- A security workflow: gitleaks and zizmor. CodeQL and dependency review run
  when the repository is public.
- Build provenance attestations for releases from a public repository.

### Changed

- The license of this fork is now Apache-2.0. The original Sienna code stays
  under MIT, in `LICENSE-MIT`. Earlier releases stay under MIT.
- The header of `sienna.js` has the full MIT text and both copyright notices.
- `package.json` and the README point to this repository.
- eslint 10.13.0 to 10.16.0 and typescript-eslint 8.72.1 to 8.74.0. These
  are the newest releases that are at least 14 days old. The lock file
  also moves `@eslint/config-array` to 0.23.7 and `semver` to 7.8.6. The
  update itself did not change the built `sienna.js`.

### Fixed

- Screen readers now get the names of the menu buttons in the menu language.
  Before, `aria-label` stayed in English.
- The menu button has its translated name before the menu opens the first time.
- Simplified Chinese and Serbian (Cyrillic) can be selected again. Before, the
  menu changed to English.
- The screen reader messages use a voice of the menu language, if the browser
  has one.
- The Hebrew name of the Motor Impaired profile had a typing error.

### Security

- `minimatch` override 11.0.10 to 11.0.25. It fixes GHSA-p9q2-3w37-w9wr and four
  other advisories. `brace-expansion` moves to 5.1.6 and
  `@isaacs/nonrecursive-glob-match` to 1.1.14. 11.0.25 is 6 days old and skips
  the 14-day cooldown, because it is a security fix. Development tools only.
- `minimatch` override 11.0.1 to 11.0.10. It fixes GHSA-cf2h-pxjq-68xw
  (high, fixed in 11.0.7), GHSA-c859-jr93-m5j4 (medium, fixed in 11.0.8)
  and GHSA-3924-r96c-gp9w (low, fixed in 11.0.10). 11.0.10 was published
  on 2026-11-30, 13 days before this change. It skips the 14-day cooldown
  because it is a security fix. It pulls in
  `@isaacs/nonrecursive-glob-match` 1.1.0 (from 1.0.3).
- `cross-spawn` 7.0.6 to 7.1.2 in the lock file. It fixes
  GHSA-m6qr-m48x-3xhh (high), GHSA-ghv9-86vm-4v8m and GHSA-w3gc-668g-rf8f.
  All three affect Windows only. 7.1.2 is the newest 7.x release.
- Both are development tools only. The released `sienna.js` contains
  neither. Lint, typecheck and build pass, and `npm audit` reports 0
  findings.

## [2.1.0-nx1x.2] - 2026-11-01

Fixes from the security review of 2026-11-01 (L19 to L22).

### Security

- Stored settings are now checked before use (L19). A new
  `sanitizeSettings()` keeps only a `lang` from the language list, an
  `activeProfile` from the profile list, on/off tool states, a `contrast`
  that is a known filter and a `fontSize` from 0.1 to 2 (else 1). It drops
  all other keys. Before, a stored `activeProfile` with a quote (`x"]`)
  made an invalid CSS selector, and the menu did not open. A stored
  `fontSize` of 500 was used as it was: in Chrome, a 32px heading became
  10000px high.
- The menu now finds the active profile button by `dataset.key`. The stored
  value is no longer put into a CSS selector.
- A bad cookie no longer stops the widget. Before, one cookie on the page
  with bad percent-encoding (for example `%E0%A4%A`) threw a `URIError`
  when `localStorage` was not available, and the widget did not start. Each
  cookie is now decoded on its own. A value that does not decode or parse
  gives empty settings.
- The fallback cookie is now `__Host-asw-user-settings`, with
  `Max-Age=31536000` (365 days), `Path=/`, `SameSite=Lax`, and `Secure` on
  secure pages (L20). The value is encoded with `encodeURIComponent`. The
  `__Host-` prefix stops a sibling subdomain from setting the cookie.
  On a plain `http:` page that is not a secure context, the browser
  refuses this cookie.
- The release workflow now stops if the tag commit is not on `master`
  (L21). Before, any `v*-nx1x.*` tag on any commit could publish a
  release.
- Renovate no longer merges npm updates by itself (L22). Every npm package
  runs in the release job before or during the build, so each one can
  change `sienna.js`. GitHub Actions updates still merge by themselves.
- `minimatch` 11.0.1 through an npm override (GHSA-g3hv-75wg-m249, CVE-2026-118764, published 2026-10-30). eslint and typescript-eslint still declare minimatch 10, which has no fix. Lint, typecheck and build pass with 11.0.1, and `npm audit` reports 0 findings. Development tools only; the released `sienna.js` does not contain minimatch. Remove the override when both declare a fixed minimatch.

### Changed

- The widget reads the old `asw-user-settings` cookie once, writes its
  settings to `__Host-asw-user-settings` and deletes the old cookie.
- The release bundle has no source map and no `sourceMappingURL` comment.
  No map was published, so the comment pointed at nothing. `npm run watch`
  still writes a source map.
- The magnifier builds its copy of the page at most once per animation
  frame. Before, it copied the whole page on each scroll and resize event.
  The copy no longer has `iframe`, `script`, `video`, `audio`, `object` or
  `embed` elements, so embedded frames and media do not load again in it.
  The magnifier is still not in the menu.
- The font size label in the menu shows a rounded value, for example
  `110%` instead of `110.00000000000001%`.

## [2.1.0-nx1x.1] - 2026-11-01

The source is now upstream 2.1.0 (MIT), commit
`8948ff67b66fb102eabd7650c860f24ef3294578`. That commit is the source of npm
`sienna-accessibility` 2.1.0. Its `LICENSE` is MIT. The 26 upstream commits
`e574c32..8948ff67` are merged in with their history. All changes of
`2.0.1-nx1x.1` stay on top. `2.0.1-nx1x.1` was never released.

### Added (from upstream 2.1.0)

- Accessibility profiles: Seizure Safe, Blind, Visually Impaired, ADHD
  Friendly, Cognitive & Learning and Motor Impaired. A profile turns on a
  set of tools. Turning it off clears all settings.
- A working screen reader. It uses the browser's `speechSynthesis` and
  reads the clicked element aloud.
- Hide Images, Image Tooltips, Page Structure and Super Focus.
- A Magnifier tool in the source. Upstream 2.1.0 does not show it in the
  menu, and this copy does not either.
- `aria-pressed` and `aria-label` on the menu buttons.
- New locale strings, and a restyled menu.

### Changed (from upstream 2.1.0)

- Stop Animations also sets `animation: none`, and all its rules are
  `!important`.
- Big Cursor and Reading Guide stay off on touch devices.
- Reset also stops the screen reader.

### Changed

- The `homepage` in `package.json`, and so the bundle header, is now the
  upstream repository. Before, it was `accessibility-widget.pages.dev`.
- The cookie fallback now lasts 365 days, as in upstream 2.1.0. Before, it
  was a session cookie. The cookie is still only used when `localStorage`
  throws.
- `index.html` is removed. It only redirected to
  `accessibility-widget.pages.dev`.

### Fixed

- The screen reader, Super Focus and Magnifier added a new set of event
  listeners each time any setting changed, and could not remove the old
  ones. After the screen reader was turned off, clicks were still cancelled
  and read aloud. Image Tooltips added its listeners to each image again.
  Each tool now keeps one set of listeners.
- The selected profile lost its highlight after a page reload.
- The Reset and Close icons in the menu header and the font size `+` and
  `-` controls were `<div>` elements. Enter and Space did nothing, and the
  header Reset icon could not get keyboard focus. They are now
  `<button>` elements. The `+` and `-` controls lost `aria-pressed`,
  because they are not toggles.
- `aria-pressed` kept the value of the first render. It now follows the
  button state, and Reset sets it to `false`.
- Page Structure put heading text, link text and `aria-label` values from
  the page into its list as HTML. Markup in that text was parsed, so a
  page with untrusted headings or links (for example user comments) could
  run script through it. The text is now set as text.
- The "Visit link" button in Page Structure opened the link with
  `window.open(url, '_blank')`, without `noopener`. It now passes
  `noopener,noreferrer`, and shows only for `http:` and `https:` links.
- Type errors and lint findings in the upstream 2.1.0 code.
  `npm run typecheck` and `npm run lint` report no problems.

### Removed

- The debug `console.log` calls in `renderFilter.ts` and the
  `console.error` call in `speech.ts`.

### Kept from 2.0.1-nx1x.1

- The dyslexia font loads from `fonts/` next to the widget script, not
  from `website-widgets.pages.dev`.
- The footer link goes to the upstream repository, with
  `rel="noopener noreferrer"`. The menu button is a `<button>`.
- The language-change fix, strict TypeScript, the ES2020 target and
  `"private": true`.
- `scripts/minify-html.js` instead of `html-minifier`.

## [2.0.1-nx1x.1] - Unreleased

First release of this copy. The source is upstream 2.0.1 (MIT), commit
`e574c32`.

### Changed

- The dyslexia font now loads from a `fonts/` folder next to the widget
  script: `fonts/OpenDyslexic-Regular.woff2`, with
  `fonts/OpenDyslexic-Regular.woff` as fallback. Before, it loaded from
  `website-widgets.pages.dev`, a third-party host. If the script URL is
  unknown (ES module or inline script), no font file loads and the fallback
  fonts apply.
- The footer link in the menu now goes to the upstream repository,
  <https://github.com/bennyluk/Sienna-Accessibility-Widget>, with
  `rel="noopener noreferrer"`. Before, it went to
  `accessibility-widget.pages.dev`.
- The floating menu button is now a `<button>` element. Before, it was a
  link to `accessibility-widget.pages.dev` with `role="button"`. The link
  target was never used, because the click handler cancels navigation.
- TypeScript target is ES2020 (was ES5, which TypeScript 6 deprecates).
  esbuild now uses the same target. The bundle output does not change from
  this: the source already uses ES2020 syntax.
- The bundle now starts with `"use strict"`, because the TypeScript config
  now uses strict mode. The source is ES modules, which are strict anyway.
- `package.json` is marked `private`, so `npm publish` cannot run by mistake.
- `eslint.config.js` is now `eslint.config.mjs`. This stops the Node.js
  warning about the module type. The lint rules do not change.

### Fixed

- A language change before the menu was first opened (from the `lang`
  attribute observer or `window.SiennaPlugin.changeLanguage`) threw a
  `TypeError` and did not translate the widget. It now applies.
- All TypeScript errors. `npm run typecheck` passes in strict mode.

### Removed

- `src/tools/screenReader.ts`. It was an unfinished screen reader: every
  function returned at once and nothing imported the file. This also
  removes the four lint warnings.

### Added

- `npm run typecheck` (`tsc -p .`) and a typecheck step in CI.
- `typescript` 6.0.3 as an explicit dev dependency. It was already
  installed as a peer dependency of `typescript-eslint`.
