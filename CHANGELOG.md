# Changelog

All notable changes to this copy of Sienna are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Version scheme

Versions have the form `<upstream base>-nx1x.<n>`:

- `<upstream base>` is the upstream MIT release that the source is based on.
  Today it is `2.0.1`. It can never be higher than `2.1.0`, the last upstream
  release under the MIT licence.
- `nx1x.<n>` counts the releases of this copy on that base, from 1.

Examples: `2.0.1-nx1x.1`, then `2.0.1-nx1x.2`. If the MIT source of upstream
2.1.0 is merged in, the next release is `2.1.0-nx1x.1`.

The `-nx1x` suffix means a version from this repository is never the same
string as an npm release of `sienna-accessibility`. All npm releases from
2.2.0 on have a proprietary licence. Do not take code or files from them.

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
