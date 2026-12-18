# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.4.0] - 2026-12-18

The pieces of an app shell: a `Sidebar`, `Collapsible`, `AlertDialog`,
`EmptyState` and `Spinner`, a settings page that puts them together, and
translatable screen reader text for `Calendar` and `DatePicker`.

To port from an earlier copy: install the new dependencies, apply the changes to
existing files under Changed, then copy the components you want with their tests,
stories and `src/showcase/docs/*.docs.tsx` files, and add their exports to
`src/components/index.ts`. Paths below are under `src/components/`. Copy
`Spinner` before you update `Button`, which now imports it.

### Added

- **`Sidebar`** (`ui/sidebar.tsx`): app navigation in `SidebarProvider`,
  `Sidebar`, `SidebarItem` and their parts, controlled or uncontrolled. Below
  the `md` breakpoint it becomes a `Sheet`. `useSidebar` and
  `sidebarItemVariants` are exported. Needs `Sheet`, `Collapsible`, `Tooltip`,
  `src/hooks/useMediaQuery.ts`, `src/hooks/useControllableValue.ts` and the
  shared style rules it imports from `src/lib/styles.ts`.
- **`Collapsible`** (`ui/collapsible.tsx`): show and hide one region, on Radix.
  Needs `@radix-ui/react-collapsible`, `focusRing` and `disabledState`.
- **`AlertDialog`** (`ui/alert-dialog.tsx`): a modal that asks for confirmation
  and does not close on an outside click, on Radix. Its action and cancel
  buttons use `buttonVariants`. Needs `@radix-ui/react-alert-dialog`, `Button`,
  `DialogHeader` and `DialogFooter` from `ui/dialog.tsx`, and `floatingSurface`.
- **`EmptyState`** (`feedback/EmptyState.tsx`): an icon, title, description and
  actions for a list with nothing in it. The heading level comes from the
  caller. Needs `Heading`.
- **`Spinner`** (`feedback/Spinner.tsx`): a busy indicator in three sizes.
  `spinnerVariants` is exported. It pulses instead of turning under reduced motion, so
  give it a label when it stands alone. Needs `lucide-react`, which is already
  a dependency.
- A settings page in an app shell in the Example view
  (`src/showcase/views/SettingsExample.tsx`): `Sidebar`, `Collapsible`,
  `AlertDialog` and `EmptyState` in one layout.

### Changed

- **`DatePicker` and `Calendar` take a `labels` prop** (`form/DatePicker.tsx`,
  `ui/calendar.tsx`): it translates the screen reader text ("Choose date",
  "Choose date range", "Today", "selected" and the month arrows), merged over
  the English defaults. `DatePicker` passes it to its `Calendar`. The types
  `CalendarLabels` and `DatePickerLabels` are exported.
  **`Calendar`'s `labels` no longer takes react-day-picker's label functions.**
  If you passed `labels={{ labelDayButton: ... }}` or similar, move the text
  into `today`, `selected`, `previousMonth` or `nextMonth`; for anything else,
  wrap `Calendar` or edit the `labels` object inside `ui/calendar.tsx`.
- **`Button` renders a `Spinner` while `loading`** (`ui/Button.tsx`), sized to
  the button, instead of an inline `LoaderCircle`. It needs `feedback/Spinner.tsx`.
- `eslint.config.js` allows the `sidebarItemVariants`, `spinnerVariants` and
  `useSidebar` exports.
- The README counts the new components and shows the settings example.

### Dependencies

- Added `@radix-ui/react-collapsible` (`Collapsible`, `Sidebar`) and
  `@radix-ui/react-alert-dialog` (`AlertDialog`).

### Resolved

- The 0.3.0 known limit that the `DatePicker` and `Calendar` screen reader
  labels stay in English for any `locale`: pass `labels` to translate them.

## [0.3.0] - 2026-12-15

Seven components for forms, filter bars and paged, hierarchical lists, plus
`Command` and `Calendar`, which two of them are built on.

To port from an earlier copy: install the new dependencies, apply the changes to
existing files under Changed, then copy the components you want with their tests,
stories and `src/showcase/docs/*.docs.tsx` files, and add their exports to
`src/components/index.ts`. Paths below are under `src/components/`.

### Added

- **`Combobox`** (`ui/Combobox.tsx`): pick one option from a searchable list,
  controlled or uncontrolled. `shouldFilter={false}` with `onSearchChange` lets
  you filter elsewhere, such as on a server. Needs `Command`, `Popover`,
  `fieldTrigger` and `src/hooks/useControllableValue.ts`.
- **`Command`** (`ui/command.tsx`): a searchable list of actions, on `cmdk`.
  Place `CommandEmpty` beside `CommandList`, not inside it. Needs `menuRow`.
- **`DatePicker`** (`form/DatePicker.tsx`): one date or, with `mode="range"`, a
  period. `locale` defaults to `en-US`. The `DateRange` type is exported with it.
  Needs `Calendar`, `Popover`, `fieldTrigger`, `src/lib/date.ts` and
  `src/hooks/useControllableValue.ts`. Known limit: the screen reader labels
  ("Choose date", "Choose date range", "Today", "selected" and the month
  arrows) stay in English for any `locale`.
- **`Calendar`** (`ui/calendar.tsx`): an inline month on `react-day-picker`. The
  week starts on Monday, and `locale` is a BCP 47 string. Needs `Button`,
  `ariaDisabledState`, `src/lib/date.ts` and `src/lib/types.ts`.
- **`Sheet`** (`ui/sheet.tsx`): a modal panel from the `right` (default), `left`,
  `top` or `bottom`, sharing its parts with `Dialog`. Under reduced motion the
  panel and overlay fade instead of sliding. Needs `sheetMotion`,
  `reducedMotionFade` and the `Dialog` change below.
- **`Breadcrumb`** (`ui/breadcrumb.tsx`): composable parts. `BreadcrumbLink`
  takes `asChild` for your router's link. Needs `currentBar`.
- **`Pagination`** (`ui/Pagination.tsx`): `page`, `pageCount` and
  `onPageChange`; `getHref` renders pages as links. Previous and next stay
  focusable at the ends, marked `aria-disabled`. Needs `Button`, `currentBar`
  and `ariaDisabledState`.
- **`Slider`** (`ui/slider.tsx`): one thumb or two, named with `thumbLabels`.
  Needs `form/field-context.ts` and the `Field` change below.
- **`ToggleGroup`** (`ui/toggle-group.tsx`): single or multiple selection, in
  `Button`'s sizes. Needs `src/lib/types.ts`.
- A **Navigation** group, between Feedback and Overlays, for `Breadcrumb` and
  `Pagination`.
- A deployments list in the Example view
  (`src/showcase/views/DeploymentsExample.tsx`): a `Combobox`, date range and
  view toggle above a table, with `Breadcrumb` and `Pagination`.
- ADR 0002: Radix first, `cmdk` and `react-day-picker` where it has no
  primitive. `AGENTS.md` links to it.
- A visual rule in `AGENTS.md`: a selected value uses ink, the current location
  in navigation uses the accent, and today's date has its number in
  `accent-strong`.

### Changed

- **`Progress` takes a status `variant`** (`ui/Progress.tsx`): `success` or
  `destructive` colors the fill once the outcome is known; `default` stays ink.
  `progressVariants` is exported.
- **A checked `Switch` is filled with ink, not the accent** (`ui/switch.tsx`):
  `accent` becomes `primary` for its border and track, and `accent-foreground`
  becomes `primary-foreground` for its thumb.
- **`Field` shares its label with the control** (`form/Field.tsx`): the label has
  an `id`, and a context from the new `form/field-context.ts` passes it down.
  `Slider` needs this to take its name from the label.
- `src/lib/styles.ts` adds `menuRow` (a menu row without state styles, which
  `menuItem` is now built from), `sheetMotion`, `reducedMotionFade`,
  `fieldTrigger`, `currentBar` and `ariaDisabledState`.
- `SelectTrigger` is built on `fieldTrigger` (`ui/select.tsx`), and the active
  tab's bar on `currentBar` (`ui/tabs.tsx`, `src/showcase/ui/Header.tsx`). They
  look as before.
- `ui/dialog.tsx` exports `DialogCloseButton` for `Sheet` to share.
- The Navigation group is declared in `src/showcase/registry/types.ts`,
  `scripts/new-component.mjs` and `.storybook/preview.ts`.
- `eslint.config.js` allows the `getPaginationRange`, `sheetVariants` and
  `toggleGroupItemVariants` exports.
- The showcase's code snippets (`src/showcase/registry/jsx.ts`) write dates as
  `new Date(...)` calls and accept props holding plain data, such as `Combobox`
  options. Copy this with the `Combobox` and date docs pages.
- The Example view's introduction covers the new deployments list.
- The pull request template and `docs/agents/issue-tracker.md` say to close a
  spec with its last sub-issue's pull request.
- The README and the Storybook introduction count and list the new components
  and group.

### Dependencies

- Added `cmdk` (`Command`, `Combobox`) and `react-day-picker` (`Calendar`,
  `DatePicker`). See
  `docs/adr/0002-radix-first-cmdk-and-react-day-picker-where-it-has-no-primitive.md`.
- Added `@radix-ui/react-slider` and `@radix-ui/react-toggle-group`.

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

[0.4.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.4.0
[0.3.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.3.0
[0.2.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.2.0
[0.1.0]: https://github.com/LUNARITYai/foundation-starseed/releases/tag/v0.1.0
