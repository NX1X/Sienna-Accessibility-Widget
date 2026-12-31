# Contributing

Bug reports, translations and pull requests are welcome.

1. Fork the repository and create a branch from `master`.
2. Run `npm ci --ignore-scripts`.
3. Make your change. Add a line under `[Unreleased]` in `CHANGELOG.md`.
4. Run `npm run lint`, `npm run typecheck` and `npm run build`.
5. Open a pull request.

## Translations

Each language has one file in `src/locales/`. The keys are the English texts in
`en.json`. A missing key shows the English text. For a language that is written
from right to left, also add its code to `src/i18n/direction.ts`.

## License of contributions

Contributions are licensed under Apache-2.0, as section 5 of the
[license](LICENSE) says.

**Do not copy code or files from npm `sienna-accessibility` 2.2.0 or later.**
Those releases have a proprietary license.
