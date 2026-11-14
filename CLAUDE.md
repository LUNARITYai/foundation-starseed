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
pnpm storybook           # Storybook dev server on :6006
pnpm build-storybook     # Storybook production build
```

Run a single test file: `pnpm exec vitest run --project unit src/components/ui/Button.test.tsx`

## Architecture

### Token Pipeline

```
tokens/src/*.json  →  Style Dictionary  →  tokens/build/css/variables.css (--ds-* vars)
                                        →  tokens/build/js/tokens.{js,d.ts}
                                              ↓
                              src/styles/globals.css  @theme block maps --ds-* → Tailwind theme
                                              ↓
                              Components use Tailwind classes (e.g. bg-brand-primary)
```

Token source files live in `tokens/src/` (color, typography, spacing, shadow, radius, motion). After editing tokens, run `pnpm tokens:build` to regenerate outputs. The `tokens/build/` directory is gitignored; `dev`, `build`, `test`, `test:watch`, `storybook` and `build-storybook` run `tokens:build` automatically via `pre*` scripts.

### Component Pattern

Components use **forwardRef + CVA + cn()** and live in `src/components/{ui,layout,feedback}/` (a `form/` subdirectory is planned but currently empty):

- **CVA** (`class-variance-authority`) defines type-safe variant maps
- **cn()** (`src/lib/utils.ts`) merges classes via `clsx` + `tailwind-merge`
- Each component exports the component, its variants function, and its props type. ESLint's `react-refresh/only-export-components` allows this through an explicit `allowExportNames` list in `eslint.config.js`: add the new `xxxVariants` name there when adding a component
- Formatting is Prettier (single quotes, no semicolons, trailing commas); run `pnpm format` before finishing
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

### Other Agent Docs

`AGENTS.md` and `GEMINI.md` hold overlapping guidance for other agents; keep them consistent if conventions change.

### Path Aliases

- `@/*` → `./src/*` (configured in both `tsconfig.app.json` and `vite.config.ts`)
