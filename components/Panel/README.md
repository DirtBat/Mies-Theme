The Panel is the base plate: related controls sit together on the Home Assistant grid in blocks of 2, 3, 4, 6, 8 or 12 columns, with the same logic running vertically.

## Rules

- Home Assistant owns the grid: 12 columns (or 24), gap 8 px, rows 56 px. The panel does not invent a unit.
- Blocks are fractions of the row: 1/6, 1/4, 1/3, 1/2, 2/3, 1. On 24 columns the spans double. A row of 5-2-5 is allowed where it earns its place (the shutter row: Open, stop, Close).
- Vertical: pieces span 1, 2, 3, 4 or 6 rows. One gap between pieces, three gaps between panels.
- Centred by default. Lists are left-aligned, with the LED on the left edge at full box height; the label stays above the text.
- Text sizes are fixed (rem). Columns stretch; rows do not. A round key is therefore fixed to one row and centred in its 2-column cell.
- The panel is a quiet tint with no outline. It bleeds one gap beyond its grid.
- Everything in a panel has the same background, the tint. A warning is the one exception: a red fill. Information (humidity, temperature, CO₂, advice) has no border. Actions (keys, steppers, anything pressable) have the 1 px line. Mixing the two in one panel is the point of the panel.
- Options: columns and a title. Nothing else.

## Findings from drawing it at 359 px (decided 12 Dec)

- **Text size beats card width, and nothing auto-sizes.** Text never shrinks and cards never widen to fit it. Where a label does not fit, it clips with an ellipsis, and that is the signal: Edward picks a shorter word or a wider card. A 3-column key holds about 7 characters of label at 11 px with 0.16em tracking (COMFORT just fits at 359 px). Lists clip by design; everything else clipping is a mistake to fix by hand.
- **One global scale for small displays.** All type sizes are multiplied by one number, `ui-scale` (1 by default). A compact dashboard sets it once, for example 0.875, and every label, text, header and hero follows, as with the em-based site. In the preview the third panel is 320 px wide at 0.875. Spacing, rows (56 px) and the grid stay HA's own. Floor: label never below about 10 px, so scale no lower than about 0.9 for labels, or accept 9.6 px at 0.875.
- **Round keys stay on the grid and are always 56 px.** A round key sits in a 2-column cell (3 or 4 allowed) of one row, centred. Its diameter is the row height, 56 px, even where the cell is narrower (about 53 px at 359 px): the circle then overlaps the gap by a pixel or two on each side, which keeps it level with its 56 px neighbours. Spans in use: 2, 3, 4, 5, 6, 8, 12, plus 5-2-5.
- With a warning on a key, the second line takes the white ink too: dim text on red is unreadable.

## Preview

All seven pieces on 12-column panels at 359 px, light and dark: tabs and section title, hero, readings, plain advice, warning, stepper, keys, set, warning over state, list row with left LED, round keys, vertical Scales, interactive and read-only horizontal Scales.

## Open

Minimum span per piece and what happens below it.
