# Coding standards

The rules a reviewer checks, for people and agents alike. `AGENTS.md` says how to work in the repo; this file says what a change is held to.

## Shared look lives in one place

- Compose focus, disabled, field, floating surface, dialog and menu rules from `src/lib/styles.ts` with `cn()`. One rule in one place keeps every control alike, and a change to it reaches them all. `src/lib/styles.test.ts` fails when a component writes out the full value of a constant from that file; the error names the constant to use.
- Two components that render the same surface share class constants instead of copying them. Copies drift apart, and the next fix reaches only one of them. Put the constant in `styles.ts`, as Dialog and AlertDialog do.

## Clickable and disabled

- Anything clickable gets `cursor-pointer`, including the label of a checkbox, radio or switch. Tailwind 4 leaves buttons on the default arrow, so the cursor is the only hint that it can be pressed.
- Disabled gets `cursor-not-allowed`, through `disabledState` or `ariaDisabledState`, so the reason a click does nothing is visible.

## Page structure

- Reusable components take their heading level from the caller (`Heading as=... size=...`). The component cannot know where it sits, and a fixed level breaks the page outline.

## Public API

- A change to a public prop's type or behaviour is a breaking change. It needs a CHANGELOG note and must match what the spec allows; if the spec rules breaking changes out, find another way. Adopters upgrade without reading the code.
