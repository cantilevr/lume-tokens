# lume-tokens

lume's design tokens: the values every app, email and later native app takes its look from, built with
Style Dictionary. It holds no components. Its own docs are under `docs/`.

## Setup

After cloning, run `git config core.hooksPath .githooks` once, so format, lint and types are checked
before every commit and commitlint checks every commit message, and `pnpm install`. Installing
`@cantilevr/lume-tokens` elsewhere needs a token with `read:packages` for `npm.pkg.github.com`.
