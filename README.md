# Dashboard design language

> v0.6.0 · The cards are built: see `INSTALL.md` for HACS install, the card reference and the theme.

Mies restraint on a Rams panel. A small design language for Home Assistant dashboards, rebuilt from the design up before any code.

**Status: 17 Dec 2026.** The cards are built in `dist/mies-cards.js` (see `INSTALL.md`). **Agreed** means Edward said so in chat. **Proposed** means Claude's position, not yet reviewed. Cut anything.

## Intent

Keep what the Mies dashboard does well: flat, square, one hairline weight, colour only where it means something. Keep what the Rams cards taught: a panel groups related controls on one grid, round keys for actions, an LED for state. Drop everything that was decoration. "Kill your darlings."

## Agreed

- Restart from design, then code. The learnings stay; the old code does not.
- Mies is the visual base. Rams contributes the panel and the round key.
- **Grid.** Home Assistant owns it: pages are 12 or 24 columns. The Lego blocks are 2, 3, 4, 6, 8 and 12 columns, and occasionally a row of 5-2-5. The same logic runs vertically.
- **No em units.** Em was an example of one-unit consistency, not a method. Do not let it hobble later work.
- **LED.** The edge LED is the one. It is only seen when it has a colour: green (on, armed), or blue, orange, red for House mode. No ink LED, no unlit placeholder (12 Dec). Centred pieces: a short bar centred on the top edge. Left-aligned pieces: a bar on the left edge, the full height of the box. Corner and inline are dropped.
- **State is one signal on every piece** (Edward, 12 Dec): the coloured edge LED, on information as well as on keys. Border = actionable, outline = selected in a set, LED = on. See `components/Status`.
- **Alignment.** Centred by default. Lists are left-aligned, and then the LED moves to the left edge of the box and takes its full height. The label stays above the text.
- **One background, and a border means "touch me".** Everything in a panel carries the same background colour. Information has no border; actions have one. This mix is the unique value of the design and the reason to keep the panel.
- **Round keys are for action, not status.** No label, no LED, no state.
- **Size.** Four type roles: label, text, header, hero (60 px). Label and text are close, about 100 to 60.
- **Warning is a red fill** (Edward, 12 Dec): it must catch the eye, so it is the one exception to a single background. State (selected, on) stays quiet.
- **A warning overrules a state** (Edward, 12 Dec). A key that is both warned and on or selected shows only the red fill: no LED, no outline until the warning clears.
- **Nothing auto-sizes** (Edward, 12 Dec): text never shrinks and cards never widen to fit. A label that does not fit clips, and Edward chooses another word or a wider card. Round keys stay on the grid (2 columns).
- **One global `ui-scale`** multiplies all type sizes for small displays (default 1, compact about 0.875). It is the em idea reduced to a single number: one setting per dashboard theme, nothing per card.
- **Information can be tapped** for more-info or history, view-only, with no border. Rarely used actions may hide behind information.
- **Header is 700** and tabs only. Section titles are text at weight 500 with a rule.
- Overflow depends on context. A list of entities must not break the grid; advice must be readable in full.
- The compound label works: context and status on one tracked-caps line, the reading below.
- Fewer options. A look belongs to the theme, never to the editor.

## Proposed: the stakes

1. **Grid.** Blocks are fractions of the row, so one language fits 12 and 24 columns: 1/6, 1/4, 1/3, 1/2, 2/3, 1 (spans 2, 3, 4, 6, 8, 12), plus 5-2-5. On a 24-column page the spans double. Home Assistant sets gap 8 px and row 56 px; verify per page.
2. **Vertical.** Pieces span 1, 2, 3, 4 or 6 rows. Between pieces: one gap. Between panels: three gaps. No other spacing.
3. **Type.** Four roles, in px/rem: label 11 (caps, tracked), text 18 (100:61 against the label; section titles are text at weight 500 with a rule), header 18 at weight 700 (tabs), hero 60 at weight 300 (one main reading per panel). Label, text and header are close on purpose; the hero is a different kind of thing and sits off the scale.
4. **Alignment.** Centred cells: text centred, LED a short bar on the top edge. Left-aligned cells (lists): text left, LED on the left edge at full box height (boxes are wider than tall, so the short side is the natural place). The label stays above the text in both.
5. **State and warning.** Two separate signals. *State* is quiet and has two parts that stay (Edward, 12 Dec: both earn their place): outline = selected within a set (the key stays actionable), edge LED = this key is on, and a key's fill never changes. *Warning* is loud on purpose: a solid red fill with white text, on a reading or a key. It is the only thing allowed to break the one background. The LED means on. It is only visible when it has a colour: green = on or armed (assumed), and blue, orange, red for House mode (Day, Evening, Night). There is no ink LED and no unlit placeholder. The red is the palette red, not the alert red, and a warning is never an LED. Colour appears nowhere else: not on fills, not on text.
6. **Overflow.** `clip`: one line, ellipsis, the grid never moves (labels, entity names). `grow`: wraps, and the piece grows in whole rows (advice).
7. **Grouping.** A panel is the tint, with no outline, bleeding one gap beyond the grid. Every item inside has the same background: the tint itself, except a warning. Information has no border. Anything actionable carries the 1 px line. Plain advice is text on the tint; urgent advice is a warning.
8. **Lines.** Only actionable pieces have lines. Hairline 1 px, selected 2 px, 3:1 against the tint in both themes.
9. **Shape.** Square everywhere, except round keys. A round key is one row high and wide, centred in its 2-column cell, so it stays a circle while columns stretch.
10. **Night.** A token swap. The LED is the only emissive element.

## Where the grid bends

Alignment is the reason this exists, and a strict grid is never quite true, as the Greek temple builders found: the corner columns had to be moved closer together to make the row look even. So every bend is written down, in one place, with its reason. Nothing else bends.

1. **Round key 56 px in a narrower cell.** A round key is always the row height and overlaps the gap by a pixel or two, so it stays level with its neighbours.
2. **Artwork cropped to its cell.** A cover is a 4 x 2 cell (about 109 x 120 px at 359 px), cropped to fit, about 9% off the sides. Not square, not stretched.
3. **Fractional columns.** At 359 px a column is 21.25 px, so some 1 px lines land between device pixels. HA owns this; it is the one bend we cannot fix, only watch for on the real device.

Any new bend must be added here or it is a mistake.

## Kill list

Killed this round: the alert-red LED, the surface fill and the verdict fill (one background only), rotated left labels, em units, the container-derived unit, the 29 px hero (60 px stays), LED corner and inline variants, labels and LEDs on round keys.

Proposed earlier, still standing: depth and shadows, the LCD field, stripe or cap tone colours and the five-tone palette, four label positions, frame options per piece, screws, panel plate styling, per-piece alignment options, the dial, analog clock and shelf as separate pieces.

Keep: the round key, content centred in its cell, the panel, one selection outline.

## The inner Mies check

Edward asked to be reminded of this. Before an option, a token or a piece is added, answer in order:

1. What problem does it solve that a token or the theme cannot?
2. Which existing option does it replace? A new option pays for itself by removing one.
3. Would the design survive without it? If yes, leave it out.

Budgets are ceilings, not targets. Panel: columns and a title. Each piece: five options at most. Round key: glyph and action.

## Open

- **Verify in Home Assistant (first session after install):** the section background and the panel's one-gap bleed; the visual editor forms on every card; row height 56 px and 12 columns per page; `ui-scale` per device with Mies Compact; fractional column lines on the iPhone SE.

- Compact theme: one `ui-scale` variable in the theme, plus a second theme file that carries all colours too (a device picks one theme), generated from `tokens.json` so the two cannot drift. Verify on the wall-mounted iPhone SE once the real dashboard exists: that theme choice is per device (assumed, not verified).
- How `ui-scale` is set in Home Assistant. Assumption: a variable in the theme (a compact theme variant per device, chosen in the profile) since themes hold CSS variables but no media queries; to verify on the iPhone SE.
- **Interactive Scale.** Edward may prefer a row of square keys for volume (6 x 2, 4 x 3, 3 x 4, 2 x 6, 5-2-5 or 2-3-2-3-2). The Music preview now uses 6 x 2 (− 20 30 40 50 +). The Scale stays for reading; interactive is under review.
- Legibility floor for the label at small scales (about 10 px).
- How grown text is measured so pieces grow in whole rows.
- Whether 24 columns, 12 columns, or both are authored; and whether 5-2-5 is worth a rule or a one-off.
- Where the unit goes next to the hero (assumed: text size, beside it).
- Font: Futura on Apple devices, Jost as the stand-in elsewhere. Check dim text on tint in the dark theme.

## Code (v0.1.0)

Cards in one file, `dist/mies-cards.js`: `mies-reading`, `mies-key`, `mies-round`, `mies-scale`, `mies-title`, `mies-playing`, `mies-shelf`, `mies-keypad`, `mies-panel`. Each has a field in the visual card editor, no templates, no build step. The theme is generated from `tokens.json` (`python3 tools/build-theme.py` writes `themes/mies.yaml`: Mies and Mies Compact). Install and reference: `INSTALL.md`. Selector and tabs = one `mies-key` per option with `selected_when`; clock = `mies-reading` at `size: hero`. The Section is the theme's section background (`ha-section-background-color`); the Panel is `mies-panel`, white on it (`--mies-panel`).

## Cards

See `cards.md` for the card-by-card review: seven pieces, nine conflicts with the Mies dashboards.

## Sources

Earlier Mies cards guide and dashboard notes, the Rams cards decisions of 13 to 14 Nov, and Edward's House State screenshot of 11 Dec.
