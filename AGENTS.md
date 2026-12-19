# Agent guide

Foundation Starseed is a token-driven React design system with a showcase app and Storybook. `README.md` introduces it; scripts are in `package.json`. This file holds what the code does not tell you at a glance.

## Working here

- Commit, push and open pull requests when asked. `main` is the only long-lived branch and takes changes through pull requests; every merge deploys the site to GitHub Pages.
- One branch per change. The PR title becomes the commit subject on `main`, so keep it short and imperative. Squash is the only merge method, the head branch is deleted on merge, and CI (`check`) must be green to merge. The branch need not be up to date with `main`.
- Done means `pnpm lint`, `pnpm format:check`, `pnpm test` and `pnpm build` pass. CI also runs `pnpm build-storybook` and the Storybook tests (`pnpm exec vitest run --project storybook`; an accessibility violation fails a story).
- Run the Storybook tests locally with `pnpm exec vitest run --project storybook`. They need Playwright's Chromium (`pnpm exec playwright install chromium`); run `pnpm tokens:build` first if tokens changed.
- One test file: `pnpm exec vitest run --project unit src/components/ui/Button.test.tsx`.
- Preparing a release (CHANGELOG entry and version bump): also run `pnpm screenshots` and commit the refreshed `docs/images/`, so the README shows the released UI. Add a shot in `scripts/screenshots.mjs` when the README embeds a new image.

## Layout

- `src/components/{ui,layout,form,feedback}/`: the library. Everything public is re-exported from `src/components/index.ts`.
- `src/showcase/`: the app behind `src/App.tsx` (views, hash routing, playground, docs registry).
- `src/docs/`: token documentation components, shared by the app and the Storybook MDX pages (`*.mdx`).
- `tokens/src/`: token sources, built by `tokens/build.js` into the gitignored `tokens/build/`.
- The project name and links come from `src/site.ts`; `src/site.test.ts` fails if they are written out elsewhere in the code.
- `@/` resolves to `src/` (set in both `vite.config.ts` and `tsconfig.app.json`).

## Components

- Add one with `pnpm new:component Name --group <Group> --dir <ui|layout|form|feedback>`. It creates the component, test, story and docs entry and wires the export and the lint allowlist.
- Pattern: `forwardRef` + CVA + `cn()`, with the test and story next to the component.
- Compose focus, disabled, field, floating surface and menu rules from `src/lib/styles.ts`. Its header comment fixes control heights, padding, radius and motion.
- Anything clickable gets `cursor-pointer`, including the label of a checkbox, radio or switch; Tailwind 4 leaves buttons on the default arrow. Disabled gets `cursor-not-allowed`.
- A new `xxxVariants` export goes into `allowExportNames` in `eslint.config.js`.
- Reusable components take their heading level from the caller (`Heading as=... size=...`), so the page outline stays correct.
- Interactive behavior comes from Radix. Files laid out the shadcn/ui way have lowercase names (`dialog.tsx`), the system's own are PascalCase (`Button.tsx`); tests and stories are PascalCase for both. macOS ignores case, so match it exactly in imports. `components.json` is set up for the shadcn CLI.
- The only exceptions to Radix are `cmdk` (Command, Combobox) and `react-day-picker` (Calendar, DatePicker): see [ADR 0002](docs/adr/0002-radix-first-cmdk-and-react-day-picker-where-it-has-no-primitive.md).

## Showcase docs

- Every component module needs `src/showcase/docs/<Name>.docs.tsx`; `registry.test.ts` fails without it. Code snippets are generated from the elements that render.
- Import `defineDoc` from `../registry/types`. Importing it from `../registry` creates a cycle.
- Story titles use the docs groups, for example `Forms/Input` or `Overlays/Dialog`.

## Tokens and themes

- Two layers: primitives (`tokens/src/primitives/`) and semantic roles (`tokens/src/semantic/{light,dark}.json`, same names in both). Components use semantic classes only (`bg-primary`, `text-muted-foreground`).
- A new semantic color needs: both theme files (with a `$description` in `light.json`), a line in the `@theme` block of `src/styles/globals.css`, and a group in `src/docs/tokens/data.ts` (test-guarded).
- References stay live in the CSS, so `--ds-palette-accent-base` and `--ds-radius-base` re-theme at runtime. Keep new derived values as references.
- The theme is `data-theme` on `<html>`: inline script in `index.html`, `useTheme`, `ThemeToggle`.

## Visual direction

Monochrome with one accent. Primary is ink; the accent marks focus, the active item and one call to action per view. Depth comes from hairline borders, shadows are for floating things, radius is small. Type is Geist and Geist Mono.

A selected value uses ink (`primary` or a muted surface), the current location in navigation uses the accent (like the active tab), and today's date has its number in `accent-strong`.

## Testing notes

- Interactive components check accessibility with `expectNoAxeViolations` (`src/test/axe.ts`).
- jsdom gaps are stubbed in `src/test/setup.ts`.
- Radix radio groups in jsdom move focus only while the arrow key is held: `{ArrowDown>}`, wait for focus, then `{/ArrowDown}`.

## Style

Prettier (single quotes, no semicolons, trailing commas) via `pnpm format`. Commit subjects are short and imperative.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `LUNARITYai/foundation-starseed`, used through the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
