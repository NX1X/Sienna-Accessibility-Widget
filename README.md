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