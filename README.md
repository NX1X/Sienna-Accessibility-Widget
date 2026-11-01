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
`asw-user-settings`. Only if `localStorage` throws does it use a cookie with
the same name and `path=/`. The cookie expires after 365 days.

### Local checks

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm run build      # Writes dist/
```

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
