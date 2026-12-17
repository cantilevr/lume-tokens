# lume-tokens docs

The values lume's look is made of, and nothing else: no components, no copy, nothing about lume's data.
Each app owns its components and builds them on these values; branding changes the values only.

## How it's built

| Part | Choice |
|---|---|
| Runtime | Node 26, `26.x` in `package.json`'s `engines`, which CI and the release read through setup-node's `node-version-file` |
| Tool | Style Dictionary 4 |
| Source | `tokens/*.json`, in the W3C design tokens format: colours in hex, sizes in rem (the border width in px, a 1px hairline as in Tailwind's theme), and Tailwind's own forms for line heights (ratios) and letter spacing (em), which those tokens carry without a `$type`, since the format's types don't allow them |
| CSS names | Each token's `$extensions["com.cantilevr.css"]`: its `name`, a `selector` when it isn't set on `:root`, `"media": true` to also declare it as `@custom-media <name> (min-width: <value>)`, since a media query can't read a variable, and a `query` to also set it on `:root` under `@media <query>`. The touch height is its own token, `size.control-touch`, on `--control-height` under `[data-pointer="touch"]` and under `@media (pointer: coarse)` |
| Outputs | `tokens.css`, CSS variables under shadcn's and Tailwind's theme names and the breakpoints' `@custom-media`, for the web apps; a TypeScript module with the same values as strings, for the emails and later React Native; `tailwind.js`, a Tailwind plugin that sets `screens` from the `breakpoint` tokens |
| Package | `@cantilevr/lume-tokens`, from GitHub Packages |
| Committed | The source only; the build makes the outputs |
| Scripts | `pnpm build` writes the outputs to `dist/`; `format`, `format:check`, `lint` and `typecheck` check the repo |
| Checks | Prettier's defaults with a 100-character line; ESLint with typescript-eslint, type-aware on the TypeScript files so `@typescript-eslint/no-deprecated` fails lint on any deprecated API: a dependency bump that deprecates one we use brings its migration; `tsc` |

```json
{ "color": { "primary": { "$value": "#171717", "$type": "color" } } }
```

## The tokens

shadcn's neutral theme, light only, in hex; the steps of spacing, type, the column, the breakpoint
and the border width the site designs use (lume-designs `src/site/Pages.tsx`); and the `sm`
breakpoint Console's components use. They take the values of Tailwind's default theme, in its units
and under its theme names, so that in Console and Cellar the tokens' values are the ones Tailwind
would give. Sizes are in rem so they follow the reader's font size; px below is at a 16px root.

| Token | CSS variable | Value |
|---|---|---|
| `color.background` | `--background` | `#ffffff` |
| `color.foreground` | `--foreground` | `#0a0a0a` |
| `color.card`, `color.popover` | `--card`, `--popover` | `#ffffff` |
| `color.card-foreground`, `color.popover-foreground` | `--card-foreground`, `--popover-foreground` | `#0a0a0a` |
| `color.primary` | `--primary` | `#171717` |
| `color.primary-foreground` | `--primary-foreground` | `#fafafa` |
| `color.secondary`, `color.muted`, `color.accent` | `--secondary`, `--muted`, `--accent` | `#f5f5f5` |
| `color.secondary-foreground`, `color.accent-foreground` | `--secondary-foreground`, `--accent-foreground` | `#171717` |
| `color.muted-foreground` | `--muted-foreground` | `#737373` |
| `color.destructive` | `--destructive` | `#e7000b` |
| `color.border`, `color.input` | `--border`, `--input` | `#e5e5e5` |
| `color.ring` | `--ring` | `#a1a1a1` |
| `color.sidebar` | `--sidebar` | `#fafafa` |
| `color.sidebar-foreground` | `--sidebar-foreground` | `#0a0a0a` |
| `color.sidebar-primary` | `--sidebar-primary` | `#171717` |
| `color.sidebar-primary-foreground` | `--sidebar-primary-foreground` | `#fafafa` |
| `color.sidebar-accent` | `--sidebar-accent` | `#f5f5f5` |
| `color.sidebar-accent-foreground` | `--sidebar-accent-foreground` | `#171717` |
| `color.sidebar-border` | `--sidebar-border` | `#e5e5e5` |
| `color.sidebar-ring` | `--sidebar-ring` | `#a1a1a1` |
| `radius.base` | `--radius` | `0.625rem` (10px) |
| `border-width.default` | `--default-border-width` | `1px` |
| `size.control` | `--control-height` | `2.25rem` (36px); `2.75rem` (44px) under `[data-pointer="touch"]` and under `@media (pointer: coarse)` |
| `font.sans` | `--font-sans` | `"Geist Variable", ui-sans-serif, system-ui, sans-serif` |
| `spacing.base` | `--spacing` | `0.25rem` (4px) |
| `spacing.1`, `spacing.1.5`, `spacing.2`, `spacing.3`, `spacing.4` | `--spacing-1`, `--spacing-1\.5`, `--spacing-2`, `--spacing-3`, `--spacing-4` | `0.25rem`, `0.375rem`, `0.5rem`, `0.75rem`, `1rem` (4–16px) |
| `spacing.5`, `spacing.6`, `spacing.8`, `spacing.10` | `--spacing-5`, `--spacing-6`, `--spacing-8`, `--spacing-10` | `1.25rem`, `1.5rem`, `2rem`, `2.5rem` (20–40px) |
| `text.xs`, `text.xs-line-height` | `--text-xs`, `--text-xs--line-height` | `0.75rem`, `calc(1 / 0.75)` |
| `text.sm`, `text.sm-line-height` | `--text-sm`, `--text-sm--line-height` | `0.875rem`, `calc(1.25 / 0.875)` |
| `text.base`, `text.base-line-height` | `--text-base`, `--text-base--line-height` | `1rem`, `calc(1.5 / 1)` |
| `text.lg`, `text.lg-line-height` | `--text-lg`, `--text-lg--line-height` | `1.125rem`, `calc(1.75 / 1.125)` |
| `text.xl`, `text.xl-line-height` | `--text-xl`, `--text-xl--line-height` | `1.25rem`, `calc(1.75 / 1.25)` |
| `text.2xl`, `text.2xl-line-height` | `--text-2xl`, `--text-2xl--line-height` | `1.5rem`, `calc(2 / 1.5)` |
| `text.3xl`, `text.3xl-line-height` | `--text-3xl`, `--text-3xl--line-height` | `1.875rem`, `calc(2.25 / 1.875)` |
| `font-weight.semibold` | `--font-weight-semibold` | `600` |
| `leading.relaxed` | `--leading-relaxed` | `1.625` |
| `tracking.tight` | `--tracking-tight` | `-0.025em` |
| `container.3xl` | `--container-3xl` | `48rem` (768px) |
| `breakpoint.sm` | `--breakpoint-sm`, and `@custom-media --breakpoint-sm` | `40rem` (640px); `(min-width: 40rem)` |
| `breakpoint.md` | `--breakpoint-md`, and `@custom-media --breakpoint-md` | `48rem` (768px); `(min-width: 48rem)` |

- `size.control` is every control's least height: 36px with a mouse, 44px on touch. `@media (pointer:
  coarse)` gives the touch height without JavaScript, for lume-cellar's pages; Console also sets
  `data-pointer` on `<html>` from the same media query.
- `spacing.base` is the step Tailwind multiplies; the `spacing.<n>` steps are `n` times it, set
  explicitly because lume-site's lint refuses `calc()`. `--spacing-1\.5` is the name Tailwind gives
  the `1.5` step.
- `container.3xl` is the column the site's pages are set in; `breakpoint.md` is where they widen.
  `breakpoint.sm` isn't in the site designs: Console's components use it (shadcn's alert dialog, the
  sidebar's rail, `repeated-rows`).
- `tailwind.js` default-exports a plain plugin object, `{ handler() {}, config: { theme: { extend: {
  screens } } } }`, with each `breakpoint` token under its name, so the package depends on nothing
  from Tailwind. Tailwind writes `sm:` and `md:` from its theme when it compiles and reads neither a
  variable nor `@custom-media` there: `@tailwindcss/vite` and `@tailwindcss/postcss` resolve
  `@custom-media` only in a production build. The plugin sets them in the dev server and the tests
  as in a build, `max-*:` included, and a breakpoint added here reaches every app that takes it.
- `border-width.default` is the width of a plain border: the width Tailwind's `border` and `divide`
  take when its theme sets no `--default-border-width`, as its default theme doesn't.
- The TypeScript module exports `borderWidth`, `breakpoint`, `color`, `container`, `font`,
  `fontWeight`, `leading`, `radius`, `size`, `spacing`, `text` and `tracking`, each group and each
  token under its name in camelCase: `color.primaryForeground`, `color.sidebarAccentForeground`,
  `radius.base`, `font.sans`, `text.smLineHeight`, `fontWeight.semibold`; a name that isn't an
  identifier is a quoted key: `spacing["1.5"]`, `container["3xl"]`, `text["2xlLineHeight"]`.
  `size.control` is `2.25rem`, `size.controlTouch` is `2.75rem` and `borderWidth.default` is
  `1px`. Values are strings, as tokens.css writes them: hex colours, rem sizes (the border width
  in px), the font stack as written above, `"600"`, `"calc(1 / 0.75)"`. Sizes are rem here too, so
  the module and tokens.css never disagree; an email client that doesn't read rem is the emails'
  to handle.
- Geist is loaded by each app; an email shows the system font, since email clients don't load it.
- Dark mode isn't defined; branding will set it.

## Using it

| Where | How |
|---|---|
| A web app | `@import "@cantilevr/lume-tokens/tokens.css";` before its own Tailwind theme, which maps the variables as shadcn's `index.css` does |
| A web app's breakpoints, with Tailwind | `@plugin "@cantilevr/lume-tokens/tailwind";` in its CSS, after `@import "tailwindcss";` |
| The emails | `import { color } from "@cantilevr/lume-tokens"`, in `lume-api/emails/` |

## Versions

A label on the pull request, required by CI (see `lume-backlog`'s Development lifecycle): a token removed
or renamed is `major`; one added, or a value changed on purpose, is `minor`; a wrong value fixed is
`patch`; nothing published changed is `no-release`.

## Comments

`lume-backlog`'s Engineering conventions (doc-7, Comments) set the rule: a comment is written only
for what the code doesn't say, such as a non-obvious constraint, a measured reason for an unusual
choice, or a pointer to the doc that explains it. No narrating, no comment that restates the line
below it, no doc block added for its own sake, no section banners; long reasoning goes in a doc, and
the comment points to it.

Here, as agreed in LUME-279:

- A unit and a script's usage are things the code doesn't say, so they stay.
- Doc comments follow the same rule.
- No comment says where a value came from or why the code changed; that belongs in the pull request,
  or in these docs when it is a reason they lack.
- A comment that is removed but held a reason or a constraint these docs lack moves it here.
- Generated code is left as it is.
- Review checks this, not lint.

## Checks and releases

| Workflow | Runs on | Does |
|---|---|---|
| `check.yml` | Every pull request, and a push to `main` | Install, build, format check, lint, type check |
| `version.yml` | Every pull request, and a label added or removed | Fails without exactly one of `major`, `minor`, `patch`, `no-release`; into an integration branch, comments the version merging it releases |
| `release.yml` | A pull request merged into any base but `main`; or run by hand with an integration branch and a bump | Publishes the build at the next version and creates its GitHub release, which tags the merge commit, or the branch's head when run by hand |
| `commitlint.yml`, `renovate-config.yml`, `report-task-status.yml` | Pull requests | Commit rules, Renovate's config, the task's status (doc-6, doc-7) |

- `scripts/version.sh` computes the version from the label and the latest release: the first release is
  0.1.0, then the label's bump; `no-release` releases nothing. The version is set only in the published
  package, never committed.
- Nothing runs on a push to `main`, so landing a milestone never releases.
- After an integration branch rebases onto `main`, its head is rebuilt by running `release.yml` by
  hand (doc-6, Tasks with no milestone) with the branch and a bump, `patch`, `minor` or `major`, in
  place of the label: it versions, publishes and tags the head as a merge would, and its release notes
  read `Rebuild of <branch> at <short sha> (<bump>)`. It takes only an integration branch: a name of
  the form `<a>/<b>`, not starting `lume-`, `refs/` nor `renovate/`, that exists on `origin`; it
  checks out the head it found there, and refuses anything else before building. It also refuses a
  head that already carries a `v*` tag, since it is released. A run that fails partway is recovered
  with "Re-run failed jobs" on that run, not by running the workflow again.
- Renovate labels its pull requests `no-release`; one that changes the build's output is relabelled.
