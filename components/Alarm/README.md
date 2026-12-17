The Alarm card: a code display, a keypad, a few zone keys and the main alarm key, on one 12-column panel. Built from existing pieces only (Reading, Key, Panel); nothing new.

## Composition (12 columns, drawn at 359 px)

- **Display:** a Reading, 6 columns by 1 row, centred: label `MAIN ALARM`, text = the state (`Disarmed`, `Armed away`). While a code is typed the text shows dots. A warning (triggered, pending) turns it into a red warning fill.
- **Keypad:** 12 glyph keys, 2 columns each, in 3 columns by 4 rows under the display: 1 to 9, then clear, 0, confirm. Square corners, 56 px high, about 50 by 56 px at 359 px, so almost square. Glyph only: no label, no LED, no state.
- **Zone keys:** five Keys, 6 columns each, left-aligned, in the right half: Perimeter, House, Edward, Sam, Basement. Edge LED on the left, green when on.
- **Main alarm:** one Key, 12 columns, under both halves. Label `MAIN ALARM`, second line = the action (`Arm away` or `Disarm`). Green LED while armed.

## Findings from drawing it

- The keypad is the same glyph key as the steppers, with square corners: round or square is a per-case choice, as already agreed. No new piece.
- A glyph key in 2 columns is not a "square key" in the 3-column sense. The two glyph-key sizes are the 2-column cell and the 56 px round key; square-cornered glyph keys use the cell, round ones keep 56 px and may overlap the gap (see "Where the grid bends").
- The keypad and the zone column both land on the 56 px row unit, so five rows line up without any bend.
- The main alarm key spans both halves so the two columns resolve under one bar. This is a choice, not a rule (Rams has it under the keypad only).

## Assumptions, to confirm

- Green LED = armed (and on). The colour set is green, blue, orange, red; blue, orange and red belong to House mode.
- What the five zone keys do. Drawn as actions (toggle or bypass a zone, each with a left LED). If Edward and Sam only show who is home, they become Readings: no border, no LED.
- The check key confirms; the cross clears.

## Open

- Entry state: dots in the display, and what clears them.
- Triggered: the whole display plus the main key as warnings, or the display only.
