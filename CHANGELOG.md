# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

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

[0.1.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.1.0
