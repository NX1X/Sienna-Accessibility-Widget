# 👩‍🦽 Sienna: Accessibility Widget for Websites

![Banner Image](banner.png)

[![License](https://img.shields.io/github/license/bennyluk/Sienna-Accessibility-Widget)](https://github.com/bennyluk/Sienna-Accessibility-Widget/blob/master/LICENSE)
[![Version](https://img.shields.io/github/v/release/bennyluk/Sienna-Accessibility-Widget)](https://github.com/bennyluk/Sienna-Accessibility-Widget/releases)
[![jsDelivr](https://data.jsdelivr.com/v1/package/npm/sienna-accessibility/badge)](https://www.jsdelivr.com/package/npm/sienna-accessibility)

**Sienna** is a lightweight accessibility widget that helps make websites more usable for everyone, including users with visual impairments, dyslexia, and other accessibility needs.

Install it in seconds with a simple copy-paste. No dependencies. No setup headaches.

## About this copy

This repository is a copy of
[bennyluk/Sienna-Accessibility-Widget](https://github.com/bennyluk/Sienna-Accessibility-Widget)
under the MIT licence. The source is upstream 2.1.0, commit
`8948ff67b66fb102eabd7650c860f24ef3294578`. Changes are listed in
[CHANGELOG.md](CHANGELOG.md), with the version scheme.

Do not take code or files from npm `sienna-accessibility` 2.2.0 or later.
Those releases have a proprietary licence. The unpinned jsDelivr URL in
"Quick Install" below serves the newest npm release, so it serves one of
those releases. Use the `sienna.js` file from a release of this repository
instead.

### Dyslexia font

The widget loads the dyslexia font from a `fonts/` folder next to the
widget script. It loads nothing from other hosts. Put these two files there:

- `fonts/OpenDyslexic-Regular.woff2`
- `fonts/OpenDyslexic-Regular.woff`

Both come from <https://github.com/antijingoist/opendyslexic>, folder
`compiled/`, under the SIL Open Font License 1.1. If the widget runs from
another origin than the fonts, serve them with an
`Access-Control-Allow-Origin` header for that origin.

### Stored data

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

### Local checks

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm run build      # Writes dist/
```

## Releases

Each GitHub release of this repository has three files:

| File | What it is |
|---|---|
| `sienna.js` | The widget, the minified UMD bundle (`dist/sienna-accessibility.umd.js`) |
| `sienna.js.sha256` | The SHA-256 checksum of `sienna.js`, in `sha256sum` format |
| `LICENSE` | The MIT licence text |

`.github/workflows/release.yml` builds them when a tag `v*` is pushed. You
can also start it by hand (Actions > Release > Run workflow) for a tag that
exists. It runs lint, typecheck and build, then creates the release. It
stops if the tag commit is not on `master`, if the tag does not match the
`package.json` version, if
`CHANGELOG.md` has no section for the version, or if the release exists
already. It never replaces published files.

### Cutting a release

1. Create a branch from `master`.
2. Set the new version, for example:
   `npm version 2.1.0-nx1x.2 --no-git-tag-version --ignore-scripts`.
   This changes `package.json` and `package-lock.json`. Follow the version
   scheme in `CHANGELOG.md`.
3. In `CHANGELOG.md`, give the version its own section,
   `## [2.1.0-nx1x.2] - YYYY-MM-DD`, with the changes.
4. Open a pull request. Merge it when CI passes.
5. Update your local `master`: `git switch master && git pull --ff-only`.
6. Create the tag on that commit: `git tag -a v2.1.0-nx1x.2 -m "v2.1.0-nx1x.2"`.
7. Push only the tag: `git push origin v2.1.0-nx1x.2`.
8. Open Actions > Release and wait for the run to pass.

If the run fails before the release exists, fix the cause, then start the
workflow by hand for the same tag. If the tag itself is wrong, delete it
(`git push origin :refs/tags/<tag>`) and tag again.

### Verifying the file

Download both files and check the checksum:

```bash
gh release download v2.1.0-nx1x.2 -R NX1X/Sienna-Accessibility-Widget -p 'sienna.js*'
sha256sum -c sienna.js.sha256      # Prints "sienna.js: OK"
```

The first line of `sienna.js` names the version, for example
`Sienna Accessibility Widget v2.1.0-nx1x.2`. It must match the tag.

The versions have a `-nx1x.<n>` suffix, which semver reads as a
pre-release. Tools such as Renovate may skip pre-release versions by
default. A consumer that updates through Renovate may need
`ignoreUnstable: false` for this dependency. This is not verified yet.

---

## 🚀 Live Demo

👉 https://accessibility-widget.pages.dev  

---

## ⚡ Quick Install (CDN)

Add Sienna to your website using jsDelivr:
```html
<script src="https://cdn.jsdelivr.net/npm/sienna-accessibility"></script>
```
That’s it. The widget will automatically initialize.

---

## 💡 Why Sienna?

- ⚡ Lightweight: fast load, minimal impact
- 🧩 Plug & play: no configuration required
- 🌍 Multilingual support
- ♿ Improves accessibility instantly
- 🎯 Focused on real usability, not bloat

---

## ✨ Features

✅ **Screen Reader Support**  
Optimized for screen readers to make your website fully accessible to visually impaired users.

✅ **Dyslexia-Friendly Font**  
Improve readability for users with dyslexia

✅ **Adjustable Font Size & Text Highlighting**  
Customize text for better visibility and focus

✅ **Color Controls (Contrast, Saturation, Monochrome)**  
Adapt your site’s visuals for different accessibility needs

✅ **Reading Guide & Focus Tools**  
Help users stay oriented while reading

✅ **Stop Animations**  
Reduce motion for users sensitive to animations

✅ **Big Cursor**  
Increase cursor visibility for easier navigation


## 🛠 Roadmap

- CSF-friendly improvements
- More customization options

## 📄 License

MIT License: free to use, modify, and distribute
