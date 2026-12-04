# Component inventory

This inventory is extracted from the Wisdom Reading Library app, not invented
from a generic component checklist. The app uses a small set of recurring
compositions on top of shadcn-style primitives. Keep product data and routing
in the consuming app; use this inventory to reproduce the visual grammar.

## Source-backed visual primitives

| Family | Source evidence | Reusable contract |
| --- | --- | --- |
| Workspace shell | `src/components/app-shell.tsx` | Evergreen sidebar, grouped navigation, active brass marker, sticky utility header, parchment grid workspace. |
| Page header | `PageHeader` in `src/pages/library-pages.tsx` | Mono uppercase eyebrow, Newsreader title, short DM Sans description, optional right-aligned action. |
| Action button | `ActionButton` and registration links | Compact 36–40px control, evergreen primary, paper outline, quiet text action, terracotta danger. |
| Status pill | `StatusPill` | Small rounded-full label with semantic paid/active, due, overdue/expired, and neutral states. |
| Metric card | Dashboard stat cards | Paper card, 8px border radius family, icon tile, Newsreader value, quiet supporting note. |
| Section title | `SectionTitle` | Newsreader 22px heading with an optional small upward-arrow link. |
| Student row | Directory and dashboard attention rows | Avatar initials, compact identity stack, mono metadata, right-aligned status or expiry. |
| Seat map | `SeatsPage` seat grid | Dense square grid with evergreen occupied, parchment available, and brass selected states. |
| Form section | Registration/settings forms | Numbered sand step marker, Newsreader section title, compact labels and bordered controls. |
| Async states | `LoadingBlock`, `ErrorBlock`, `EmptyBlock` | Preserve the same card geometry while clearly distinguishing waiting, recovery, and no-data states. |

## First pilot families

The living preview's **Applied examples / Library patterns** page is the first
pilot slice. It composes the package's generic `Button`, `Badge`, `Card`,
`Input`, and `Table` primitives into the source-backed metric card, status row,
filter bar, and ledger patterns above. These are the first families to verify
before a consuming app migrates.

The remaining stock primitives in `src/components/ui/` are available as
supporting building blocks. Add a preview family whenever a new reusable
primitive is added or materially customized.

## Composition rules

- Use evergreen for navigation, primary actions, and the strongest text
  hierarchy. Use brass for selection, focus, and high-value operational
  emphasis, not for large decorative fills.
- Keep page backgrounds warm and lightly gridded; cards are near-white paper
  surfaces with quiet borders and restrained shadows.
- Use Newsreader sparingly for editorial hierarchy and names. Keep controls,
  descriptions, and dense data in DM Sans. Use DM Mono for values users scan or
  compare.
- Favor rounded cards and compact controls. Density is intentional for staff
  workflows, but every group still needs clear spacing and a visible hierarchy.
- Keep semantic status colors consistent: green for paid/active, brass for due,
  and terracotta for overdue/expired or destructive recovery.
- Prefer an upward-arrow affordance for navigation from a card and keep action
  labels direct: “Register student”, “View directory”, “Record a payment”.