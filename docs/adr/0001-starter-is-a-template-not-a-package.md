# The starter is a template, not a package

Outside teams use Foundation Starseed by copying the whole repository (GitHub "Use this template") and owning it from then on, rebranding the showcase as their own documentation. We do not publish it to npm or as a shadcn registry, and copies get no upgrade path from us: the CHANGELOG describes changes an adopter can port by hand.

## Considered Options

- **npm package**: rejected. Versioning a public API, keeping it backwards compatible and separating the showcase from the library is a different product with its own upkeep, and adopters could no longer change tokens and components at the source.
- **shadcn registry**: rejected. It hands out single components, but the value here is the whole pipeline: tokens, themes, docs generated from source, tests and the showcase together.

## Consequences

- `package.json` stays `"private": true`.
- Anything specific to LUNARITY (name, links, deploy, agent issue tracker) must be easy to replace in a copy, and workflows must not fail in a fresh copy.
