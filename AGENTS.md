# AGENTS.md

Instructions for AI coding agents installing and using **cattle-care-ui** in another repository.

## Install

```sh
npm install cattle-care-ui react react-dom
```

`react` and `react-dom` are peer dependencies (`^19.0.0`). If the target project is on an older
React major, do not force-install — flag the version mismatch to the user instead of proceeding.

## Wire it up

1. Import the compiled stylesheet **once**, in the app's root entry point (e.g. `main.tsx`,
   `App.tsx`, or a root layout file). Do this before any of the app's own global stylesheets if
   the app defines CSS custom properties with the same names as this library's tokens
   (`--text-primary`, `--border`, `--brand-main`, etc. — see `src/styles/tokens.css` in this repo
   for the full token list) so precedence is intentional rather than accidental:
   ```ts
   import 'cattle-care-ui/style.css';
   ```
2. Import components as named exports from the package root — there are no subpath imports per
   component:
   ```tsx
   import { Button, Tabs, Card } from 'cattle-care-ui';
   ```
3. No bundler configuration is required for this package. All CSS Modules used internally are
   pre-compiled into the single stylesheet from step 1 — do **not** add `*.module.css` loader
   config on the consumer's account of this package; that's only relevant if the consumer's own
   app code separately uses CSS Modules.

## Components available

Import names match the ones re-exported from `src/index.ts` in this repo: `Button`, `Card`, `Tag`,
`Toolbar`, `ToolbarAdaptive`, `Checkbox`, `RadioButton`, `TextField`, `Menu`, `MenuDivider`, `MenuItem`,
`HighlightText`, `FilterSection`, `UiElementsSidebar`, `Tabs`, `Skeleton`, `VideoCard`, `PhotoPreview`, `Modal`, `ConfirmDialog`, plus utility functions
`formatDuration`, `formatDurationHMS`. Check each component's props via the generated `.d.ts` types
(editor autocomplete/hover) rather than guessing — the published package includes full TypeScript
declarations.

## Font requirement

Components assume the **Inter** variable font is loaded by the consuming app (not bundled with
this package). Load the full weight range so intermediate `font-weight` values render correctly:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
```

## Sizing (rem)

Component sizes (spacing, control heights, radii, font sizes) are in `rem`, assuming the default
`html` font size of 16px (`1rem = 16px`). The library never sets `font-size` on `html`; the
consuming app owns that. Leave it at the browser default (or `100%`) so user font-size settings keep
working. To scale the whole UI (e.g. larger on wide screens), change `html { font-size }` in
percent, not px. Hairlines (`1px` and below) and `@media`/`@container` breakpoints stay in `px`.

Control heights step up one size on phones (viewport `<= 640px`) through the tokens alone, so
consumers need no extra code:

| Token | Desktop | Phone |
| --- | --- | --- |
| `--control-height-xs` | 20px (13px text) | 28px (15px text) |
| `--control-height-sm` | 28px | 36px |
| `--control-height-base` | 36px | 44px |
| `--control-height-lg` | 44px | 56px |

Size your own controls with these tokens rather than fixed heights so they stay aligned.

## Dark theme

Set `data-theme="dark"` on `<html>` (or any ancestor) to switch every token to its dark value; remove
it (or use `"light"`) for the default theme. The library does not follow `prefers-color-scheme` on
its own — the consuming app decides when to switch. Dark values live in the `[data-theme='dark']`
block of `src/styles/tokens.css`. Interaction rule: hover is lighter, pressed is darker than hover —
use the `--press-*` tokens for `:active` backgrounds (a stronger translucent brand tint reads lighter
on dark, so never use `--brand-main-NN` for pressed). Use tokens, never hardcoded colours, in new component CSS.

## Known limitation

This library's design tokens are plain, unprefixed CSS custom properties (`--text-primary`,
`--border`, `--brand-main`, ...) declared at `:root`. If the consuming app already defines global
variables with the same names, whichever stylesheet is imported last wins for those names — there
is no namespacing. If a collision causes visibly wrong theming, check import order first before
assuming a bug.

Scrollbars are also styled globally (`*` selector in `scrollbars.css`): thin, and visible only while
the scroll container is hovered. Add the `scrollbar-default` class to an element to opt out.

## Do not

- Do not vendor/copy component source files into the consuming repo instead of installing the
  package — that defeats the point of having a shared, versioned design system and causes drift.
- Do not modify `node_modules/cattle-care-ui` directly to "fix" something — if a component has a
  bug or is missing a variant/prop, make that change in this repo (`cattle-care-ui`) and publish a
  new version instead.
- Do not guess prop names or shapes — read the `.d.ts` types or the corresponding `.stories.tsx`
  file in this repo for real usage examples.
