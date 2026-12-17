The TextSlot is the rule for what text does when it does not fit: it either clips to one line or grows the piece in whole rows, and the design decides which, never an option.

## Rules

- **Clip.** One line, ellipsis, grid unchanged. For labels, tile names, and every row of an entity list. The full name appears on tap or in more-info. A state at the end of a list row never clips: only the name does.
- **Grow.** The text wraps and the piece grows in whole rows (56 px each, plus the 8 px gap), so everything below stays on the grid. For advice and verdicts, which must be readable in full.
- A slot is one or the other by design. If something seems to need both, it is two slots.
- Lists are left-aligned, with the label above the name. If a row is an action, its LED sits on the left edge at full row height.

## Open

How the piece learns its wrapped height so it can round up to whole rows. The Rams cards used a custom event; find something simpler before building.
