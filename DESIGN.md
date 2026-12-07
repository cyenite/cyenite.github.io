# Design

> **Stale.** This document describes The Survey, a theme replaced by Overdrive
> and then by Benchmark (`components/panel/`). The only part still true of the
> shipped site is **Sheet 05: Activity**, which documents `/activity/` and the
> deliberate GitHub-native exception it is built on.

Visual system for **The Survey**, the portfolio of Aaron Rono. Companion to PRODUCT.md, which owns strategy.

---

## Theme

**Light. A plan sheet in daylight.**

The scene that forced it: a surveyor's drawing sheet unrolled on a drafting table at midday, held flat with weights, annotated in graphite over printed ink, in a room lit from a window. Not a screen in a dark room.

This is a deliberate rejection of the dark-terminal reflex for technical portfolios. There is no dark mode. The concept is a physical paper artifact, and paper does not invert. The design commits to one lighting condition, per the brand register's permission to art-direct rather than accommodate.

**Colour strategy: Committed.** Commitment is carried by *linework density* rather than by a colour drench. The distinguishing texture is drawn cartographic apparatus, graticule ticks, contour sets, station glyphs, leader lines, titleblock rules, at a density no ordinary web page has. Vermilion is the single saturated voice and appears only where the map is live.

---

## Colour

OKLCH throughout. Every pair below is numerically verified; ratios are measured, not estimated.

### Tokens

| Token | OKLCH | Hex | Role |
|---|---|---|---|
| `--sheet` | `0.968 0.005 225` | `#f1f5f7` | The paper. Cool, chroma toward cyan. |
| `--sheet-deep` | `0.945 0.008 225` | `#e7eef1` | Recessed surfaces, station bodies. |
| `--panel` | `0.215 0.020 252` | `#131a23` | Titleblock, status bar, palette. Deep ink. |
| `--ink` | `0.240 0.018 250` | `#192028` | Primary text. Graphite. |
| `--ink-muted` | `0.455 0.016 250` | `#50585f` | Secondary text, descriptions. |
| `--ink-faint` | `0.600 0.014 245` | `#7a8188` | Hairline furniture only. Never carries text. |
| `--rule` | `0.800 0.012 235` | `#b7bfc4` | Hairline linework, contours, borders. |
| `--vermilion` | `0.585 0.205 32` | `#db361a` | Control points, active state, graphics. |
| `--vermilion-ink` | `0.505 0.190 32` | `#b82002` | Vermilion when it carries text on sheet. |
| `--vermilion-lit` | `0.700 0.185 32` | `#fb6b44` | Vermilion on `--panel`. |
| `--datum` | `0.500 0.115 245` | `#1868a0` | Hydrography, secondary annotation, links. |
| `--datum-lit` | `0.700 0.110 240` | `#58a7dc` | Datum on `--panel`. |
| `--on-panel` | `0.930 0.006 225` | `#e4e9eb` | Text on `--panel`. |
| `--on-panel-muted` | `0.720 0.012 232` | `#9ea6ab` | Secondary text on `--panel`. |

### Verified contrast

| Pair | Ratio | Requirement |
|---|---|---|
| `--ink` on `--sheet` | 15.00:1 | AA body (4.5) |
| `--ink-muted` on `--sheet` | 6.63:1 | AA body (4.5) |
| `--vermilion-ink` on `--sheet` | 5.90:1 | AA body (4.5) |
| `--vermilion` on `--sheet` | 4.23:1 | AA graphic (3.0) |
| `--datum` on `--sheet` | 5.43:1 | AA body (4.5) |
| `--on-panel` on `--panel` | 14.26:1 | AA body (4.5) |
| `--on-panel-muted` on `--panel` | 7.08:1 | AA body (4.5) |
| `--vermilion-lit` on `--panel` | 6.06:1 | AA body (4.5) |
| `--datum-lit` on `--panel` | 6.65:1 | AA body (4.5) |

Every text role on every sheet was swept in the browser against its rendered background: 67 distinct roles, zero below their threshold. `--ink-faint` carries no text at all, including the graticule figures painted into the canvas, which take `--ink-muted` (`#50585f`).

### Hypsometric ramp

Terrain tinting between contour intervals. Extremely low chroma so overlaid text stays readable; the ramp is a texture, not a subject.

`0.965 0.006 215` → `0.945 0.012 200` → `0.925 0.016 190` → `0.905 0.020 182` → `0.885 0.024 176`

Colour never encodes meaning alone. Station types carry distinct glyph geometry (triangle, square, circle, diamond) so the map reads in greyscale and under colour-vision deficiency. Sheet 05's error classes follow the same rule with their own marks.

On Sheet 05 vermilion is reserved for the correction: the `Corr` field name, the class counts, and the tally line. The marks themselves are graphite, so the one saturated voice still means "this is the live part".

---

## Typography

Two families, three roles. Chosen against the physical object, a plan sheet's stamped titleblock lettering and an instrument's digital readout, not against the "developer" category.

### Families

- **Archivo** (Omnibus-Type). Variable, with a genuine width axis (`wdth` 62–125). Grotesque with document-and-signage heritage rather than startup-UI heritage.
  - `Archivo` at `wdth 112–125`, weight 600–700: sheet titles and section headings. Reads as stamped plan lettering.
  - `Archivo` at `wdth 100`, weight 400–500: body copy and project descriptions.
- **Martian Mono** (variable). All numeric and instrument readouts: coordinates, scale, zoom factor, dates, station identifiers, grid references.

Mono is confined to figures and identifiers, where tabular alignment is functionally required to stop digits jittering as the viewport moves. It is never used for prose, which is the costume failure the brand register warns about.

Rejected as training-data reflexes: IBM Plex Mono, Space Grotesk, Space Mono, Inter, DM Sans, Instrument Sans, Instrument Serif.

### Scale

Fluid `clamp()`, ratio ≥ 1.25 between steps. Display ceiling stays at or below 6rem. Display tracking floor is `-0.03em`, never tighter.

| Step | Size | Use |
|---|---|---|
| `--t-display` | `clamp(2.75rem, 7vw, 5.25rem)` | Sheet 01 name plate |
| `--t-title` | `clamp(1.75rem, 3.6vw, 2.75rem)` | Sheet titles |
| `--t-heading` | `clamp(1.25rem, 2vw, 1.6rem)` | Station names at high zoom |
| `--t-body` | `clamp(0.9375rem, 1.05vw, 1.0625rem)` | Prose |
| `--t-label` | `0.8125rem` | Station labels |
| `--t-readout` | `0.78125rem` | Coordinates, scale, status bar |
| `--t-tick` | `0.6875rem` | Ticks, chips, keycaps, field names |

`--t-tick` is the floor. Nothing renders below it, because a reader whose root
font size is 15px rather than 16px was already seeing 8.4px keycaps.

Body measure capped at 68ch. `text-wrap: balance` on headings, `pretty` on prose.

Uppercase is reserved for titleblock field names and the status bar, where it mirrors real plan-sheet convention. It is a single named system applied to one surface, not an eyebrow above every section.

---

## Layout

**One scrolling page, five numbered sheets.** The page is a set of drawing sheets laid on a board: the graticule belongs to the board and shows only in the margins beyond the sheet column, so the sheets themselves stay clean paper. The column is capped at 1240px and carries a hairline rule down each edge.

| Sheet | Content |
|---|---|
| `01 CONTROL` | Name plate, role, the thesis, contact, field notes |
| `02 ACTIVITIES` | The register: 44 projects grouped by band, newest first |
| `03 SECTION` | Training and posts as a borehole log |
| `04 LEGEND` | Symbology key, tool index, contact, resume |
| `05 FIELD BOOK` | Readings booked wrong while building the site, with their corrections |

Navigation is ordinary: anchors, a sticky index, browser back. The strangeness lives in the vocabulary and the furniture, never in how you move.

### The register

Sheet 02 is a drawing register rather than a card grid. Each band is a titled block with a derived count and a plain-language note on what it covers; each project is a row with the kind glyph, name, date, kind, blurb, full stack, and the link, all visible at once. Nothing is behind a disclosure, because a visitor has about twenty seconds and the work is the argument.

Triangulation order survives as scanning hierarchy rather than as a zoom gate: first-order rows take `--t-heading`, the rest `--t-body`, so a band of sixteen still has a shape.

### Apparatus

Reduced to the two pieces that still measure something:

- **Top block**, sticky: name plate, the sheet index with the sheet you are reading marked, and search. 56px, hairline rule beneath.
- **Title block**, at the foot: survey, station count, observations booked and corrected, sheets in the set, and how to make contact.

The coordinate readout, scale bar, north arrow and zoom controls are gone with the plane they measured. A fake instrument is worse than no instrument, and an instrument that reports a scroll position as a map scale is a fake one.

Cards are still avoided as the default affordance. A register row is a ruled line of a schedule, not a tile.

---

## Motion

Motion is navigation, and there is now very little navigation to perform.

- **Jumps are instant.** Anchors, the sheet index and the search palette all land by hash navigation, which is what sets `:target` and what makes the browser honour `scroll-margin-top` so a landing clears the sticky header. `scroll-behavior: smooth` is deliberately not set: it is frame-driven, so it does not run at all in a non-compositing renderer, and across a page this tall it is a long decorative ride rather than navigation.
- **Hover and focus** change colour and border over 140ms. Nothing moves.
- No bounce, no elastic, no spring overshoot, no scroll-triggered reveals. Instruments do not overshoot, and nothing on the page is hidden until it is scrolled past.

Content is visible by default, so a headless renderer and a background tab both ship a complete page.

`prefers-reduced-motion: reduce` collapses every remaining transition to nothing. Because no content is revealed by motion, nothing becomes unreachable.

---

## Components

| Component | Notes |
|---|---|
| `Survey` | Composition, the sticky index's active sheet, the search palette, hash jumps. |
| `SheetHeader` | Name plate, sheet index, search. Sticky, 56px. |
| `SheetFooter` | The title block: survey, counts, contact. |
| `ProjectRow` | One line of the register: glyph, name, date, kind, blurb, stack, link. |
| `ControlSheet` / `ActivitiesSheet` / `SectionSheet` / `LegendSheet` / `FieldBookSheet` | The five sheets, each a semantic `section` labelled by its `h2`. |
| `ToolIndex` | Tools grouped by what they are and weighted by how often they were used. |
| `SearchPalette` | `/` to open. Native `<dialog>`, so it escapes every stacking context. Matches name, stack, kind, date, and description, ranked by match quality. |
| `ReadingPanel` | Plain-language key to the activities plot. A `<details>`, open on desktop, collapsed on a phone. |
| `ToolIndex` | Tools grouped by what they are and weighted by how often they were used. Selecting one filters the plot. |
| `FilterChip` | The active tool filter and its match count, with a clear control. |
| `ActivityRecord` | Sheet 05 at `/activity/`, off the plane. Reads the daily contribution record published by the `cyenite/cyenite` profile workflow. |
| `CandleChart` | Inline SVG, one candle per day, green rose and red fell. Drag pans, wheel zooms, arrow keys step a day, `+`/`-` zoom. Every new public repo in view is a labelled pin linking to GitHub; crowded pins stack into extra rows rather than being dropped. |

### Sheet 05: Activity (a deliberate exception)

`/activity/` is the interactive twin of the animated chart on the GitHub profile README, and it is styled to match that chart rather than this system: GitHub Primer colours, light and dark following `prefers-color-scheme`, green and red candles, GitHub's system sans throughout (no mono, no Archivo), and ambient motion (candle entrance, a ticking live candle, a marching close line, a sweep). This breaks the "no dark mode" and "motion is navigation" rules on purpose, by Aaron's choice, so a visitor arriving from the README sees the same instrument. It is deliberately minimal: header, range buttons, day readout and the chart, nothing below it. It opens on three months at every width. The exception is scoped: every token is prefixed `--gh-` and lives on `.record`, so nothing leaks into the survey.

It still keeps the accessibility floor: entrance motion runs only on load or when a range is picked, never during drag or zoom; `prefers-reduced-motion` stops it all; keyboard reads the chart day by day through an `aria-live` readout. It scrolls inside its own fixed container because `html` and `body` never scroll, and it shows a plain loading and error state while `assets/activity.json` is fetched. `NEXT_PUBLIC_RECORD_URL` points it at a local copy in development.

### Geometry and depth

- Radii: `0` for sheet furniture and rules, `2px` for interactive controls only. Paper does not have rounded corners.
- Borders: `1px` hairlines in `--rule`. Emphasis via a `2px` full border, never a side stripe.
- Shadows: essentially absent. Depth comes from linework weight and hypsometric tint. The one exception is the search palette, which is a physical overlay on the sheet and takes a single soft shadow.
- Z-index scale is semantic: `--z-terrain: 0`, `--z-stations: 10`, `--z-apparatus: 20`, `--z-palette: 30`, `--z-focus: 40`.
