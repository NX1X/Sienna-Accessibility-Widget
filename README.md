# 👩‍🦽 Sienna: Accessibility Widget for Websites

![Banner Image](banner.png)

[![GitHub license](https://img.shields.io/github/license/bennyluk/Sienna-Accessibility-Widget)](https://github.com/bennyluk/Sienna-Accessibility-Widget/blob/master/LICENSE)
[![GitHub release](https://img.shields.io/github/v/release/bennyluk/Sienna-Accessibility-Widget)](https://github.com/bennyluk/Sienna-Accessibility-Widget/releases)
[![GitHub issues](https://img.shields.io/github/issues/bennyluk/Sienna-Accessibility-Widget)](https://github.com/bennyluk/Sienna-Accessibility-Widget/issues)

Sienna: accessibility widget for websites. easy to install, just copy and paste the plugin. Fast performance with lightweight plugin (~30kb).

## About this copy

This repository is a copy of
[bennyluk/Sienna-Accessibility-Widget](https://github.com/bennyluk/Sienna-Accessibility-Widget)
under the MIT licence. The source is upstream 2.0.1. Changes are listed in
[CHANGELOG.md](CHANGELOG.md), with the version scheme.

Do not take code or files from npm `sienna-accessibility` 2.2.0 or later.
Those releases have a proprietary licence.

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
`asw-user-settings`. Only if `localStorage` throws does it use a cookie with
the same name, `path=/`, with no expiry date. That is a session cookie: the
browser deletes it when the session ends.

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
stops if the tag does not match the `package.json` version, if
`CHANGELOG.md` has no section for the version, or if the release exists
already. It never replaces published files.

### Cutting a release

1. Create a branch from `master`.
2. Set the new version, for example:
   `npm version 2.0.1-nx1x.2 --no-git-tag-version --ignore-scripts`.
   This changes `package.json` and `package-lock.json`. Follow the version
   scheme in `CHANGELOG.md`.
3. In `CHANGELOG.md`, give the version its own section,
   `## [2.0.1-nx1x.2] - YYYY-MM-DD`, with the changes.
4. Open a pull request. Merge it when CI passes.
5. Update your local `master`: `git switch master && git pull --ff-only`.
6. Create the tag on that commit: `git tag -a v2.0.1-nx1x.2 -m "v2.0.1-nx1x.2"`.
7. Push only the tag: `git push origin v2.0.1-nx1x.2`.
8. Open Actions > Release and wait for the run to pass.

If the run fails before the release exists, fix the cause, then start the
workflow by hand for the same tag. If the tag itself is wrong, delete it
(`git push origin :refs/tags/<tag>`) and tag again.

### Verifying the file

Download both files and check the checksum:

```bash
gh release download v2.0.1-nx1x.2 -R NX1X/Sienna-Accessibility-Widget -p 'sienna.js*'
sha256sum -c sienna.js.sha256      # Prints "sienna.js: OK"
```

The first line of `sienna.js` names the version, for example
`Sienna Accessibility Widget v2.0.1-nx1x.2`. It must match the tag.

The versions have a `-nx1x.<n>` suffix, which semver reads as a
pre-release. Tools such as Renovate may skip pre-release versions by
default. A consumer that updates through Renovate may need
`ignoreUnstable: false` for this dependency. This is not verified yet.

## 🎉 Getting Started
[View Demo](https://accessibility-widget.pages.dev)

[Install the plugin quickly with just a copy and paste](https://accessibility-widget.pages.dev/#setup)

## 🚀 Features

✅ **Multilingual Support**: Supports multiple languages to ensure a seamless user experience for all users.

✅ **Dyslexia Font**:  Dyslexia font to make reading easier for dyslexic users.

✅ **Adjustable Font Size and Highlighting Text**: Users can easily adjust the font size and highlight text to their liking, making it easier to read content.

✅ **Color Adjustments, Contrast, Saturation, and Monochrome**: Allows users to customize the color scheme of your website, making it easier for them to read and navigate.

✅ **Reading Guide, Stop Animations, and Big Cursor**: Helpful tools like a reading guide, the ability to stop animations, and a big cursor to make browsing your website easier for users with visual impairments.

## 📌 TODO

- Accessibility Profiles
- Screen Reader
- Voice Navigation
- Position of Button
- Inject Icon in code
- Support More Languages

## 🤝 Contributing
We welcome contributions from anyone who is interested in improving this. If you would like to contribute, please fork the repository and submit a pull request. ❤️

## 🎓 License
Sienna is released under the MIT License