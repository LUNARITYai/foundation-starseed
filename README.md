# Foundation Starseed

A token-driven React design system. Design decisions live in JSON; a build turns them into themes, Tailwind utilities, TypeScript data and accessible components. Change one variable and the whole system re-themes, live.

[**Live showcase**](https://lunarityai.github.io/foundation-starseed/) · [**Storybook**](https://lunarityai.github.io/foundation-starseed/storybook/)

Designed and built by [LUNARITY](https://lunarity.ai), an AI-native Software Engineering Studio.

| Light                                              | Dark                                             |
| -------------------------------------------------- | ------------------------------------------------ |
| ![Overview, light](docs/images/overview-light.png) | ![Overview, dark](docs/images/overview-dark.png) |

## What is in it

- **44 components** in eight groups (Typography, Layout, Actions, Forms, Data display, Feedback, Navigation, Overlays), built on Radix primitives where behavior matters. Each has stories, unit tests and, for interactive ones, an axe check.
- **Two-layer tokens.** Primitives (palette, type, spacing, radius, shadow, motion) and semantic roles (`background`, `primary`, `accent-strong`, ...) in light and dark. Components only use the semantic layer.
- **Two runtime knobs.** `--ds-palette-accent-base` re-tints the whole accent scale; `--ds-radius-base` re-scales every radius. The showcase has a playground that sets them.
- **Documented from source.** Token tables, contrast ratios, specimens and code snippets are generated from the token build and the components themselves, so the docs cannot go stale.
- **Monochrome with one accent.** Ink and paper do the work; the accent (nebula cyan) marks focus, the active item and one call to action per view.

| Components                                      | Tokens                                 |
| ----------------------------------------------- | -------------------------------------- |
| ![Components](docs/images/components-light.png) | ![Tokens](docs/images/tokens-dark.png) |

| Example: settings                                           | Example: deployments                                      |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| ![Example, project settings](docs/images/example-light.png) | ![Example, deployments](docs/images/deployments-dark.png) |

| Example: settings in an app shell                                          |
| -------------------------------------------------------------------------- |
| ![Example, settings in an app shell](docs/images/settings-shell-light.png) |

## Use it as a starter

Click **Use this template** on GitHub to get a repository of your own. The copy is yours: it gets no updates from this one. If you want a later change, port its [CHANGELOG](CHANGELOG.md) entry by hand.

Then follow [**Make it yours**](docs/make-it-yours.md) to rebrand the design system and its showcase.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript 5.9](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) for dev and production builds
- [Tailwind CSS 4](https://tailwindcss.com/) with `@theme` token mapping
- [Style Dictionary 5](https://styledictionary.com/) for token compilation
- [CVA](https://cva.style/docs) for type-safe component variants
- [Radix](https://www.radix-ui.com/primitives) primitives and [shadcn/ui](https://ui.shadcn.com/) conventions for interactive components
- [Storybook 10](https://storybook.js.org/) for component development and docs
- [Vitest 4](https://vitest.dev/) + [Testing Library](https://testing-library.com/) for tests

## Getting Started

You need Node.js 22.13 or a later 22 release, or 24 and newer; `.nvmrc` selects 22, the version CI uses. `pnpm install` stops on an unsupported version.

```bash
corepack enable
pnpm install
pnpm dev
```

`pnpm dev` opens the showcase. Run `pnpm storybook` to inspect components in isolation on `http://localhost:6006`.

## Scripts

| Command                | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `pnpm dev`             | Start the Vite dev server                              |
| `pnpm build`           | Run TypeScript checks and create the production bundle |
| `pnpm preview`         | Preview the built app locally                          |
| `pnpm lint`            | Run ESLint across the repository                       |
| `pnpm format`          | Format the repository with Prettier                    |
| `pnpm format:check`    | Check formatting without writing (used in CI)          |
| `pnpm test`            | Run unit tests once with Vitest                        |
| `pnpm test:watch`      | Run unit tests in watch mode                           |
| `pnpm storybook`       | Start Storybook on port `6006`                         |
| `pnpm build-storybook` | Build the static Storybook site                        |
| `pnpm screenshots`     | Regenerate the README screenshots in `docs/images/`    |
| `pnpm tokens:build`    | Rebuild design tokens from `tokens/src`                |
| `pnpm new:component`   | Scaffold a component with test, story and docs entry   |

`dev`, `build`, `test`, `test:watch`, `storybook` and `build-storybook` run `tokens:build` first (via `pre*` scripts), so a fresh clone needs no extra step.

## Architecture

### Design Token Pipeline

Token files in `tokens/src/` are the source of truth: `primitives/` (palette, typography, spacing, radius, shadow, motion) and `semantic/` (light and dark values for semantic colors). Running `pnpm tokens:build` generates:

- `tokens/build/css/variables.css` (primitives + light theme on `:root`), `variables.light.css` (light, on `[data-theme='light']`) and `variables.dark.css` (dark, on `[data-theme='dark']`) with `--ds-*` CSS variables
- `tokens/build/js/tokens.{js,d.ts}` for JavaScript and TypeScript consumption

Those variables are imported in `src/styles/globals.css` and mapped into Tailwind theme tokens such as `bg-primary`, `text-muted-foreground`, and `rounded-lg`.

### Component Pattern

Components live in `src/components/` and follow the established `forwardRef + cva + cn()` pattern:

- `src/components/ui` for primitives such as `Button`, `Input`, `Table`, and `Badge`
- `src/components/layout` for layout primitives such as `Stack` and `Container`
- `src/components/form` for form composition such as `Field`
- `src/components/feedback` for status messaging such as `Alert`

Each component is colocated with `Component.test.tsx` and `Component.stories.tsx`, and public exports are centralized in `src/components/index.ts`.

### Radix and shadcn/ui

The system mixes its own components with ones built on [Radix](https://www.radix-ui.com/primitives) and laid out the [shadcn/ui](https://ui.shadcn.com/) way. Of the 39 component modules:

| Basis                                   | Components                                                                                                                                                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Radix primitive, shadcn/ui structure    | Accordion, Avatar, Checkbox, Dialog, DropdownMenu, Label, Popover, RadioGroup, Select, Separator, Sheet, Slider, Switch, Tabs, ToggleGroup, Tooltip                                                      |
| shadcn/ui structure, no Radix primitive | Breadcrumb, Calendar (on [react-day-picker](https://daypicker.dev/)), Command (on [cmdk](https://github.com/pacocoursey/cmdk)), Skeleton, Textarea, Toaster (on [Sonner](https://sonner.emilkowal.ski/)) |
| Written for this system                 | Alert, Badge, Button, Card, Combobox, Container, DatePicker, Field, Heading, Input, Kbd, Pagination, Progress, Stack, Table, Text, ThemeToggle                                                           |

Radix supplies keyboard behavior, focus management and ARIA wiring. The look is this system's own: semantic tokens and the shared rules in `src/lib/styles.ts`. `Button` and `Breadcrumb` also use Radix `Slot` for `asChild`. `cmdk` and `react-day-picker` are there because Radix has no primitive for them: see [ADR 0002](docs/adr/0002-radix-first-cmdk-and-react-day-picker-where-it-has-no-primitive.md).

Files that follow shadcn/ui have lowercase names (`dialog.tsx`); the system's own use PascalCase (`Button.tsx`). `components.json` is set up for adding more with the shadcn CLI; export them from `src/components/index.ts` and give each a story, a test and a docs entry.

## Extending the system

**Add a component.** `pnpm new:component Callout --group Feedback --dir feedback` creates the component, test, story and showcase docs entry, adds the export to `src/components/index.ts` and the variants name to the ESLint allowlist. Then fill in the docs examples: the catalog picks the file up automatically, and a test fails if a component has no entry.

**Add a token.** Add it to `tokens/src`, run `pnpm tokens:build`, and map it in `src/styles/globals.css`. A new semantic color also needs a group in `src/docs/tokens/data.ts`; a test fails until it has one.

**Re-theme.** Edit `tokens/src/primitives/color.json` for a permanent change, or set `--ds-palette-accent-base` and `--ds-radius-base` on `<html>` at runtime.

## Deployment

`.github/workflows/deploy.yml` publishes the showcase at the site root and Storybook under `/storybook/` on every push to `main`. Enable it once under Settings > Pages > Source: GitHub Actions. In a copy of the starter the workflow is skipped until you also set the repository variable `DEPLOY_PAGES` to `true` (Settings > Secrets and variables > Actions > Variables). Locally the app is served from `/`; the workflow sets `VITE_BASE` for the repository path.

### Path Alias

Use `@/` for imports from `src/`, configured in `vite.config.ts` and `tsconfig.app.json`.

## Testing

Vitest is configured with:

- a `unit` project using `jsdom` and Testing Library
- a `storybook` browser project using Playwright

Run a single unit test file with:

```bash
pnpm exec vitest run --project unit src/components/ui/Button.test.tsx
```

For UI changes, update stories and tests together.

## Project Structure

```text
src/
  components/    UI, layout, form and feedback components
  docs/          Token documentation components (shared by the app and Storybook)
  showcase/      The showcase app: views, playground, component docs registry
  hooks/         Shared hooks such as `useTheme()`
  lib/           Shared utilities such as `cn()`, color math, shared styles
  styles/        Global styles and Tailwind theme mapping
  test/          Vitest setup
tokens/
  src/           Token source files
  build/         Generated CSS variables and JS outputs
scripts/         Component scaffold
.storybook/      Storybook configuration
```

## License

MIT © 2026 [LUNARITY](https://lunarity.ai)
