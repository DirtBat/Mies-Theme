The Key is the one pressable piece: a flat square key that shows selection with an outline and on or warning with an edge LED, or a round key that only acts.

## Rules

- **Square key** (3 columns or more, one row). Resting: 1 px line, no fill of its own. Selected, as one of a set such as a mode: 2 px ink outline. On, as a single control: the edge LED lights green. The fill never changes with state. A warning (blocked shutter, door open) is a red fill with white text: the one exception. A warning overrules a state: while it lasts, the LED and the selected outline are not drawn.
- **Round key** (2 columns, one row, fixed to one row high and wide, centred). A glyph only. Round keys are for action, not status: no label, no LED, no selected state. Steppers, keypad digits, transport.
- The edge LED is a 4 px bar on one edge, and it is only visible when it has a colour. No colour, no LED: there is no ink LED and no unlit placeholder (Edward, 12 Dec). Four colours: green = on or armed (assumed default), blue, orange and red for House mode (Day, Evening, Night). The red is the palette red; a warning is a red fill and never an LED. Centred key: 40 px long, centred on the top edge. Left-aligned key: on the left edge, the full height of the box.
- Keys have no fill of their own: the panel tint shows through.
- Outline and LED both stay, and they answer different questions: the outline says "which of these is selected", the LED says "is this on". A source selector shows both on the active source.
- Centred in its cell by default; a left-aligned key (in a list) puts its LED on the left edge.
- In the dark theme the LED is the only emissive element. No glow.

## Options (budget)

Square key: label, action, state source, LED on or off. Round key: glyph, action. That is all.
