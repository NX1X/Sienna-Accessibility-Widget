# Security Policy

## Supported versions

Only the latest release gets security fixes.

## Report a vulnerability

**Do not open a public issue for a vulnerability.**

1. Go to [Security > Advisories](https://github.com/NX1X/Sienna-Accessibility-Widget/security/advisories).
2. Click **Report a vulnerability**.
3. Describe the problem, the affected version and the steps to reproduce it.

If you cannot use GitHub, contact the maintainer through
[nx1xlab.dev](https://nx1xlab.dev).

This is a small project with one maintainer, so there is no fixed response time.

## Scope

This policy covers the code and the releases of this repository. It does not
cover the npm package `sienna-accessibility` or sienna.app. Those belong to the
original author.

## Security measures

- The widget sends no data and loads nothing from other hosts.
- Each release has SHA-256 checksums.
- GitHub Actions and container images are pinned by commit SHA or digest.
- CI runs gitleaks, zizmor, CodeQL, dependency review and `npm audit`.
