# Radix first, `cmdk` and `react-day-picker` where it has no primitive

Interactive behavior comes from Radix. Where Radix has no primitive, the design system uses the library shadcn/ui chose: `cmdk` for Command and Combobox, and `react-day-picker` for Calendar and DatePicker. These two are the only approved exceptions; adding any other interaction library needs its own decision. Sonner, which `Toaster` is built on, was in place before this decision and stays.

## Considered Options

- **In-house implementations**: rejected. A filterable listbox and a date grid carry a high accessibility risk (keyboard behavior, focus management, screen reader announcements), and building and maintaining them takes far more effort than adopting a library.
- **Another headless library**: rejected. The starter is set up for the shadcn CLI, and components added with it expect `cmdk` and `react-day-picker`. A different library would break that compatibility.

## Consequences

- Adopters inherit two more interaction dependencies.
- The design system takes only behavior from both libraries; the look still comes from semantic tokens and the shared style rules.
