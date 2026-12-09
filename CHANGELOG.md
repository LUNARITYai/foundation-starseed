# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.2.0] - 2026-12-09

First release as a starter.

Foundation Starseed is now a GitHub template that a team copies and rebrands
as its own design system. See `docs/adr/0001-starter-is-a-template-not-a-package.md`.

### Added

- **Site configuration** in `src/site.ts`: the project name, author, repository
  and site URLs and descriptions live in one place. The showcase header, footer
  and overview, the document title, page metadata and Storybook branding read
  from it, and a test fails if they are written out elsewhere.
- **`docs/make-it-yours.md`**: a checklist for adopters, linked from the README.
  It ends by deleting itself.
- `CONTRIBUTING.md`, `SECURITY.md`, issue forms for bugs and ideas, and a pull
  request template.
- `GLOSSARY.md` and ADR 0001: the starter is a template, not a package.
- Agent skills configuration: `docs/agents/` (issue tracker, triage labels,
  domain docs) and a pointer section in `AGENTS.md`.
- `.nvmrc` (Node 22) and `engine-strict`: `pnpm install` stops with a clear
  message on an unsupported Node version.
- Accessibility tests for `Tooltip` and `Toaster`.

### Changed

- The deploy workflow runs only in `LUNARITYai/foundation-starseed`, or in a
  copy that sets the repository variable `DEPLOY_PAGES` to `true`. A fresh copy
  passes its first push without Pages set up.
- `AGENTS.md` is the single agent guide; `CLAUDE.md` imports it and `GEMINI.md`
  is removed.
- The showcase footer and project metadata credit LUNARITY, and `LICENSE` names
  the copyright holder.
- `package.json` declares `engines.node` as `^22.13.0 || >=24`.
- GitHub Actions in both workflows are updated to versions that run on Node 24.
- CI runs on `main` only; the retired `develop` branch is dropped.
- CI workflow token is limited to `contents: read`.

### Fixed

- The Dialog and DropdownMenu docs pages no longer render an open modal on
  load; their `Open` and `Overview` stories are excluded from the docs page.
- The Dialog open animation no longer slides in from the side.

### Removed

- `@axe-core/react`, which nothing imported. Tests use `axe-core`.

### Dependencies

- Updated within the existing ranges to clear every `pnpm audit` advisory
  (React 19.3, Storybook 10.6, Vite 7.3, Vitest 4.1, Playwright 1.65 and the
  Radix packages), with `pnpm.overrides` for `minimatch` and `glob`.

## [0.1.0] - 2026-11-26

First release as a showcased design system.

### Added

- **Showcase app** with four views: Overview, Components, Example and Tokens.
  Hash routing, skip link, focus management, light/dark theme.
- **Playground**: change the accent color and the radius base live; the whole
  app, the contrast checks and the swatches follow. Persists across reloads.
- **Component catalog**: every component with live examples, generated code,
  light and dark side by side, and accessibility notes. Driven by one
  `*.docs.tsx` file per component; a test fails if a component has none.
- **Tokens documentation**: neutral, accent and status scales, every semantic
  color in both themes with its primitive reference, measured contrast (WCAG),
  type families, roles and scale, spacing, radius, shadow and motion.
- **Components**: `Heading`, `Text`, `Kbd`, `Table`, `Progress`, `Accordion`,
  `Popover`, `RadioGroup` (new), alongside the existing set.
- **Storybook docs**: Introduction and token pages, stories grouped like the
  app, light/dark toolbar switch, a11y violations fail the story tests.
- `pnpm new:component` scaffold: component, test, story, docs entry, export and
  lint allowlist in one command.
- Deploy workflow for GitHub Pages (app at the root, Storybook at `/storybook/`).
- Meta tags, Open Graph image and per-scheme `theme-color`.

### Changed

- Semantic color tokens carry a `$description`, shown in the docs.
- Token build also emits `variables.light.css`, so a subtree can be forced to
  light inside a dark page (used for side-by-side previews).
- `AlertTitle` is a `div`, not an `h5`: a fixed heading level broke the outline
  of any page that used it.

### Dependencies

- Added `@radix-ui/react-accordion`, `@radix-ui/react-popover` and
  `@radix-ui/react-radio-group` for the three new Radix-based components.

[0.2.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.2.0
[0.1.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.1.0
