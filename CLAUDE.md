# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev                 # Vite dev server with HMR
pnpm build               # TypeScript check + Vite production build
pnpm lint                # ESLint
pnpm format              # Prettier (write)
pnpm format:check        # Prettier (check, used in CI)
pnpm test                # Unit tests (vitest, jsdom, one-shot)
pnpm test:watch          # Unit tests in watch mode
pnpm tokens:build        # Rebuild design tokens (Style Dictionary)
pnpm new:component Name  # Scaffold component, test, story and docs entry
pnpm storybook           # Storybook dev server on :6006
pnpm build-storybook     # Storybook production build
```

Run a single test file: `pnpm exec vitest run --project unit src/components/ui/Button.test.tsx`

## Architecture

### Token Pipeline

```
tokens/src/{primitives,semantic}/*.json  →  tokens/build.js (Style Dictionary)
                                        →  tokens/build/css/variables.css       (primitives + light, :root)
                                        →  tokens/build/css/variables.light.css (light, [data-theme='light'], semantic only)
                                        →  tokens/build/css/variables.dark.css  (dark, [data-theme='dark'])
                                        →  tokens/build/js/tokens.{js,d.ts}     (names + values, both themes)
                                              ↓
                              src/styles/globals.css  @theme block maps --ds-* → Tailwind theme
                                              ↓
                              Components use semantic Tailwind classes (e.g. bg-primary, text-muted-foreground, ring-ring)
```

Token source files live in `tokens/src/`, in two layers. **Primitives** (`primitives/`: `palette.*` neutral, accent and status scales, typography, spacing, radius, shadow, motion) are emitted once. **Semantic** tokens (`semantic/light.json`, `semantic/dark.json`: `color.background`, `color.primary`, `color.accent-strong`, ...) reference primitives; both files define the same names and are built in two Style Dictionary runs. Components use semantic names only, never `neutral-*` or `accent-500`. References stay live in the CSS (`outputReferences`), so overriding `--ds-palette-accent-base` or `--ds-radius-base` on `<html>` re-tints the accent scale and re-scales the radius steps at runtime. Theme is `data-theme` on `<html>` (inline script in `index.html`, `useTheme` hook, `ThemeToggle`). After editing tokens, run `pnpm tokens:build` to regenerate outputs. The `tokens/build/` directory is gitignored; `dev`, `build`, `test`, `test:watch`, `storybook` and `build-storybook` run `tokens:build` automatically via `pre*` scripts.

### Component Pattern

Components use **forwardRef + CVA + cn()** and live in `src/components/{ui,layout,feedback,form}/`:

- **CVA** (`class-variance-authority`) defines type-safe variant maps
- **cn()** (`src/lib/utils.ts`) merges classes via `clsx` + `tailwind-merge`
- Each component exports the component, its variants function, and its props type. ESLint's `react-refresh/only-export-components` allows this through an explicit `allowExportNames` list in `eslint.config.js`: add the new `xxxVariants` name there when adding a component
- Formatting is Prettier (single quotes, no semicolons, trailing commas); run `pnpm format` before finishing
- Shared interaction rules (focus ring, disabled state, field surface, floating surface, control heights) live in `src/lib/styles.ts`; compose them instead of restating them
- Icons use `lucide-react`
- Stories (`.stories.tsx`) and tests (`.test.tsx`) are co-located with components
- All components are re-exported from `src/components/index.ts`
- Accessibility is tested via `@axe-core/react` and `@storybook/addon-a11y`

### shadcn/ui Components

`components.json` is configured for shadcn/ui (style `default`, Tailwind CSS file `src/styles/globals.css`, icons `lucide`). Radix-based components (`checkbox`, `select`, `dialog`, `tooltip`) are shadcn-generated and use **lowercase filenames** in `src/components/ui/`, unlike the hand-written PascalCase components (`Button`, `Card`, ...). Their stories/tests are still PascalCase (e.g. `Select.test.tsx`). Note macOS is case-insensitive, so keep casing consistent in imports. New shadcn components should be added to `src/components/index.ts` manually.

### Testing

Vitest is configured with two projects in `vite.config.ts`:

- **`unit`** — jsdom environment, `@testing-library/react`, files matching `src/**/*.test.{ts,tsx}`
- **`storybook`** — Playwright browser, runs Storybook component tests

The `storybook` project needs Playwright's Chromium installed. `pnpm test` runs only `unit`.

### Showcase and Docs Registry

`src/App.tsx` is the showcase app (views in `src/showcase/views/`, hash routing in `src/showcase/route.ts`; heavy views are lazy-loaded). Component documentation is **data**: one `src/showcase/docs/<Name>.docs.tsx` per component, built with `defineDoc` (import it from `../registry/types`, not `../registry`, to avoid an import cycle). The registry (`src/showcase/registry/index.ts`) loads them with `import.meta.glob`; code snippets are generated from the same elements that render, so they cannot drift. `registry.test.ts` fails if a component module has no docs entry. Token documentation components live in `src/docs/tokens/` and are shared by the app and the Storybook MDX pages (`src/docs/*.mdx`). A new semantic color must be added to a group in `src/docs/tokens/data.ts`; a test fails until it is.

Add a component with `pnpm new:component Name --group <Group> --dir <ui|layout|feedback|form>`: it creates the component, test, story and docs entry, and wires the export and the ESLint allowlist. Story titles use the same groups as the docs (`Forms/Input`, `Overlays/Dialog`, ...). Do not use a heading element with a fixed level inside a reusable component; use `Heading as=... size=...`.

### Other Agent Docs

`AGENTS.md` and `GEMINI.md` hold overlapping guidance for other agents; keep them consistent if conventions change.

### Path Aliases

- `@/*` → `./src/*` (configured in both `tsconfig.app.json` and `vite.config.ts`)
