# lume-tokens docs

The values lume's look is made of, and nothing else: no components, no copy, nothing about lume's data.
Each app owns its components and builds them on these values; branding changes the values only.

## How it's built

| Part | Choice |
|---|---|
| Tool | Style Dictionary 4 |
| Source | `tokens/*.json`, in the W3C design tokens format: colours in hex, sizes in px |
| CSS names | Each token's `$extensions["com.cantilevr.css"]`: its `name`, and a `selector` when it isn't set on `:root`. The touch height is its own token, `size.control-touch`, on `--control-height` under `[data-pointer="touch"]` |
| Outputs | `tokens.css`, CSS variables under shadcn's names, for the web apps; a TypeScript module with hex colours and px sizes, for the emails and later React Native |
| Package | `@cantilevr/lume-tokens`, from GitHub Packages |
| Committed | The source only; the build makes the outputs |
| Scripts | `pnpm build` writes the outputs to `dist/`; `pnpm test` builds them and checks them against the table below |

```json
{ "color": { "primary": { "$value": "#171717", "$type": "color" } } }
```

## The tokens

shadcn's neutral theme, light only, in hex.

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
| `radius.base` | `--radius` | `10px` |
| `size.control` | `--control-height` | `36px`; `44px` under `[data-pointer="touch"]` |
| `font.sans` | `--font-sans` | `"Geist Variable", ui-sans-serif, system-ui, sans-serif` |

- `size.control` is every control's least height: 36px with a mouse, 44px on touch.
- The TypeScript module exports `color`, `radius`, `size` and `font`, each token under its name in
  camelCase: `color.primaryForeground`, `color.sidebarAccentForeground`, `radius.base`, `font.sans`.
  `size.control` is `36px` and `size.controlTouch` is `44px`. Values are strings: hex colours, px
  sizes, the font stack as written above.
- Geist is loaded by each app; an email shows the system font, since email clients don't load it.
- Dark mode isn't defined; branding will set it.

## Using it

| Where | How |
|---|---|
| A web app | `@import "@cantilevr/lume-tokens/tokens.css";` before its own Tailwind theme, which maps the variables as shadcn's `index.css` does |
| The emails | `import { color } from "@cantilevr/lume-tokens"`, in `lume-api/emails/` |

## Versions

A label on the pull request, required by CI (see `lume-backlog`'s Development lifecycle): a token removed
or renamed is `major`; one added, or a value changed on purpose, is `minor`; a wrong value fixed is
`patch`; nothing published changed is `no-release`.
