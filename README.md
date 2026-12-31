# Sienna Accessibility Widget (NX1X fork)

[![CI](https://github.com/NX1X/Sienna-Accessibility-Widget/actions/workflows/ci.yml/badge.svg)](https://github.com/NX1X/Sienna-Accessibility-Widget/actions/workflows/ci.yml)
[![Security](https://github.com/NX1X/Sienna-Accessibility-Widget/actions/workflows/security.yml/badge.svg)](https://github.com/NX1X/Sienna-Accessibility-Widget/actions/workflows/security.yml)
[![Release](https://img.shields.io/github/v/release/NX1X/Sienna-Accessibility-Widget?label=release)](https://github.com/NX1X/Sienna-Accessibility-Widget/releases/latest)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
[![Stars](https://img.shields.io/github/stars/NX1X/Sienna-Accessibility-Widget?style=flat&logo=github&label=stars)](https://github.com/NX1X/Sienna-Accessibility-Widget/stargazers)
[![Downloads](https://img.shields.io/github/downloads/NX1X/Sienna-Accessibility-Widget/total?label=downloads)](https://github.com/NX1X/Sienna-Accessibility-Widget/releases)
[![Views](https://img.shields.io/endpoint?url=https%3A%2F%2Fhits.dwyl.com%2FNX1X%2FSienna-Accessibility-Widget.json%3Fcolor%3Dblue&label=views)](https://hits.dwyl.com/NX1X/Sienna-Accessibility-Widget)

![Sienna banner](banner.png)

An accessibility menu for websites. You host one script file and a font folder.
The widget has no runtime dependencies, sends no data and loads nothing from
other hosts.

This is an independent open source fork of
[Sienna 2.1.0](https://github.com/bennyluk/Sienna-Accessibility-Widget) by Benny
Luk, the last MIT release. The original author does not run or endorse this
fork. See [License](#license).

> A widget helps visitors adjust a page. It does not make a website conform to
> WCAG or to an accessibility law. The website itself must be accessible too.

## Features

- **Profiles:** Seizure Safe, Blind, Visually Impaired, ADHD Friendly,
  Cognitive & Learning and Motor Impaired.
- **Text:** font size, font weight, line height, letter spacing, dyslexia font,
  and highlights for titles and links.
- **Colors:** dark, light and high contrast, saturation, monochrome, and filters
  for protanopia, deuteranopia and tritanopia.
- **Navigation:** screen reader (browser speech), page structure, reading guide,
  super focus and big cursor.
- **Media:** stop animations, hide images and image tooltips.
- **Languages:** English and Hebrew, with a right-to-left menu for Hebrew. The
  other translations in the menu come from the original project. This fork does
  not check them.

## Install

### From a release

1. Download `sienna-accessibility-<version>.zip` from the
   [latest release](https://github.com/NX1X/Sienna-Accessibility-Widget/releases/latest).
2. Unzip it into a public folder of your website, for example `/vendor/sienna/`.
   Keep the `fonts/` folder next to `sienna.js`.
3. Add the script to your pages:

   ```html
   <script src="/vendor/sienna/sienna.js" defer></script>
   ```

### From npm

The package `@nx1x/sienna-accessibility-widget` has the same files as the zip.

1. Install it with the exact version:

   ```bash
   npm install --save-exact @nx1x/sienna-accessibility-widget
   ```

2. Copy `sienna.js` and the `fonts/` folder from
   `node_modules/@nx1x/sienna-accessibility-widget/dist/` to a public folder of
   your website. Do this in your build, so an update also reaches the website.
3. Add the script tag from the section above.

`import "@nx1x/sienna-accessibility-widget"` also starts the widget, but only in a
browser. Put the `data-asw-*` options on the `<html>` element in that case. The
widget then does not know its own URL, so the dyslexia font does not load.

### Not the original npm package

Do not use the npm package `sienna-accessibility` or its jsDelivr URL in place of
these files. They serve the original author's later releases, which have a
proprietary license.

If the script runs from another origin than the page, serve the fonts with an
`Access-Control-Allow-Origin` header for the origin of the page.

### Options

Set the options as attributes on the script tag:

| Attribute | Values | Default |
|---|---|---|
| `data-asw-lang` | A language code, for example `he` | The `lang` of the page, then the browser language |
| `data-asw-position` | `bottom-left`, `bottom-right`, `bottom-center`, `top-left`, `top-right`, `top-center`, `center-left`, `center-right` | `bottom-left` |
| `data-asw-offset` | `x,y` in pixels, for example `20,20` | `20,20` |

For example, a Hebrew menu on the right side:

```html
<script src="/vendor/sienna/sienna.js" data-asw-lang="he" data-asw-position="bottom-right" defer></script>
```

The visitor's own choice of language wins on the next visits. To change the
language from code, call `window.SiennaPlugin.changeLanguage("he")`.

## Used in

- [nx1xlab.dev](https://nx1xlab.dev) and other NX1X project sites, for example
  [YT-DLP Studio](https://studio.nx1xlab.dev)
- Coming soon:
  [FlipTheScript Labs](https://github.com/FlipTheScriptCommunity/flipthescript-labs)

## Stored data

The widget saves its settings in `localStorage` under the key
`asw-user-settings`. Only if `localStorage` throws does it use a cookie
named `__Host-asw-user-settings`. The cookie has these attributes:

- `Max-Age=31536000` (365 days), `Path=/` and `SameSite=Lax`.
- `Secure` on `https:` pages and other secure contexts (such as
  `http://localhost`).
- The value is the settings JSON, encoded with `encodeURIComponent`.

The `__Host-` prefix makes the browser refuse the cookie without `Secure`,
with a `Domain`, or with another `Path`. So a sibling subdomain cannot set
it. On a plain `http:` page that is not a secure context, the browser
refuses the cookie, and the settings are lost when the page reloads or
closes.

Releases up to 2.1.0-nx1x.1 used a cookie named `asw-user-settings`. If the
new cookie is missing, the widget reads the old one once, writes its
settings under the new name and deletes the old one. The delete works only
for an old cookie without a `Domain` attribute, as earlier releases wrote
it. The new cookie always wins over the old one.

The widget checks the stored settings before it uses them. It keeps only a
known language, a known profile, known tools with on/off values, a known
contrast filter and a font size from 0.1 to 2. It drops everything else.

## Development

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm run build      # Writes dist/
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to send a change or a translation.
Report vulnerabilities as [SECURITY.md](SECURITY.md) describes.

## Releases

| File | What it is |
|---|---|
| `sienna-accessibility-<version>.zip` | Everything a website needs: the widget, the fonts and the licenses |
| `nx1x-sienna-accessibility-widget-<version>.tgz` | The npm package, the same file that goes to npm |
| `sienna.js` | The widget only, the minified UMD bundle |
| `*.sha256` | SHA-256 checksums, in `sha256sum` format |
| `LICENSE`, `LICENSE-MIT`, `NOTICE` | The license texts and notices |

To check a download:

```bash
gh release download v3.0.0 -R NX1X/Sienna-Accessibility-Widget
sha256sum -c -- *.sha256
```

Versions follow [Semantic Versioning](https://semver.org/) from 3.0.0.
[CHANGELOG.md](CHANGELOG.md) explains the scheme and the older version names.

Releases from 3.0.0 have a build provenance attestation. To check it:

```bash
gh attestation verify sienna.js -R NX1X/Sienna-Accessibility-Widget
```

### Cutting a release

1. Create a branch from `main`.
2. Set the version:
   `npm version <version> --no-git-tag-version --ignore-scripts`.
3. In `CHANGELOG.md`, give the version its own section with the changes.
4. Open a pull request. Merge it when CI passes.
5. Update your local `main`: `git switch main && git pull --ff-only`.
6. Tag that commit: `git tag -a v<version> -m "v<version>"`.
7. Push only the tag: `git push origin v<version>`.
8. Open Actions > Release and wait for the run to pass.
9. On npmjs.com, open Staged Packages. Check the version and approve it with 2FA.
   This step applies only if the repository variable `NPM_PUBLISH` is `true`.

The npm package may hold only the files that `scripts/check-package.js` lists. CI
and the release stop on any other file, and gitleaks scans the packed content.

If the run fails before the release exists, fix the cause and start the workflow
by hand for the same tag. Tags and published releases cannot change. If a tag is
wrong, use the next version number.

## License

- This fork and its changes: [Apache-2.0](LICENSE), Copyright 2026 NX1X.
- The original Sienna code: [MIT](LICENSE-MIT), Copyright 2025 Benny Luk. It
  stays under MIT.
- The OpenDyslexic font: [SIL OFL 1.1](fonts/OpenDyslexic-OFL.txt), Copyright
  2019 Abbie Gonzalez.

If you share the widget, keep all three license files and [NOTICE](NOTICE). The
bundle has them.
