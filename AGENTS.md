# Repository Guidelines

## Project Structure & Module Organization

This repository is a React 19 + TypeScript + Vite component library/design system. Source code lives in `src/`, with components grouped by domain in `src/components/ui`, `src/components/layout`, and `src/components/feedback`. Shared utilities are in `src/lib`, global styles in `src/styles`, and test setup in `src/test/setup.ts`. Static assets live in `public/` and `src/assets/`. Design tokens are built from `tokens/` (primitives and light/dark semantic layers in `tokens/src`, built by `tokens/build.js`); components use semantic Tailwind classes (`bg-primary`, `text-muted-foreground`), not raw `neutral-*`. Theme is `data-theme` on `<html>` (`useTheme`, `ThemeToggle`). The showcase app is `src/App.tsx` plus `src/showcase/`; per-component documentation is one `src/showcase/docs/<Name>.docs.tsx` (a test fails if a component has none), and token documentation components in `src/docs/tokens/` are shared with the Storybook MDX pages. A new semantic color needs a group in `src/docs/tokens/data.ts` (also test-guarded). Story titles use the docs groups (`Forms/Input`). Storybook configuration is in `.storybook/`, and production output is generated into `dist/`.

## Build, Test, and Development Commands

- `pnpm dev`: start the Vite dev server for local development.
- `pnpm build`: run TypeScript project builds, then create the production bundle.
- `pnpm preview`: serve the built app locally for a final smoke check.
- `pnpm lint`: run ESLint across the repository.
- `pnpm format` / `pnpm format:check`: write or check Prettier formatting (CI runs the check).
- `pnpm test`: run the Vitest `unit` project once.
- `pnpm test:watch`: run unit tests in watch mode.
- `pnpm storybook`: start Storybook on port `6006`.
- `pnpm build-storybook`: build the static Storybook site.
- `pnpm new:component Name --group <Group> --dir <ui|layout|feedback|form>`: scaffold a component with its test, story and showcase docs entry, and wire the export and ESLint allowlist.
- `pnpm tokens:build`: regenerate design tokens with Style Dictionary (run automatically before dev, build, test, storybook and build-storybook).
- Variants functions exported next to components (`buttonVariants`, ...) must be listed in `allowExportNames` in `eslint.config.js`.

## Coding Style & Naming Conventions

Follow the existing TypeScript and React patterns: functional components, named exports, and path aliases via `@/` for `src`. Use PascalCase for component files (`Button.tsx`), colocated tests as `Component.test.tsx`, and colocated stories as `Component.stories.tsx`. Formatting in the current codebase uses 2-space indentation, single quotes, and semicolon-free statements. Keep variant helpers and exported prop types alongside each component. Shared interaction rules (focus ring, disabled state, field and floating surfaces) live in `src/lib/styles.ts`; compose them instead of restating them. shadcn-generated components use lowercase filenames.

## Testing Guidelines

Vitest and Testing Library are the default test stack, with `jsdom` for unit tests and Storybook browser tests configured through Playwright. Add or update tests for every component behavior change, especially props, variants, and accessibility-sensitive states. Prefer colocated tests under `src/**/*.test.tsx`. Run `pnpm test` before opening a PR; run `pnpm storybook` when changing stories or visual states.

## Commit & Pull Request Guidelines

Recent history uses short, imperative commit subjects such as `Add GEMINI.md with project context and instructions`. Keep commits focused and descriptive. Pull requests should include a brief summary, testing notes, and linked issues when applicable. For UI changes, attach screenshots or Storybook references so reviewers can verify visual impact quickly.

## Security & Configuration Tips

Do not commit secrets or local environment files. Treat `dist/` as generated output, not source. If you change tokens, rebuild them and verify dependent components before merging.
