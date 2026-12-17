Entity states: a Reading for each, with an LED when it is on. No border, no outline, no fill (a warning excepted).

## The conundrum, and the rule (Edward, 12 Dec)

Many things are states, not controls: perimeter, presence, motion, cameras. Mies showed "on" with a bold outline. That outline now means "you can touch this", so it can't mean "on" too. Three signals, three questions, no overlap:

| Signal | Question | Applies to |
|---|---|---|
| 1 px border | Can I act on this? | Keys |
| Outline (2 px) | Which of these is selected? | Keys in a set |
| Coloured edge LED | Is it on? | Any piece, information or action |

So the LED is the state signal for everything. A Reading with its LED lit is "on", and it needs no border to say so. Centred Reading: 40 px bar on the top edge. Left-aligned Reading: stripe on the left edge at full height (Edward prefers the stripe).

## Composition (12 columns, drawn at 359 px)

- **People:** three Readings, 4 columns each, centred. Label = who, text = the value. LED on Edward (home).
- **Status:** two rows of three Readings, 4 columns each. LED on Cameras (3/3). A warning (Health, offline) is the red fill, with no LED.
- **Motion:** six left-aligned Readings, 6 columns each, in two columns. LED stripe on Study (motion now).
- Tapping a Reading opens more-info or history (agreed): view-only, nothing on screen says so.
- The label is always the thing and the text its value; the state is never in the label.

## Findings

- "Off" and "away" need nothing: no LED, no dim text. Fewer signals; the text already says it.
- Green is the only colour used here. Blue, orange and red stay with House mode.
- `STUDIO ALARM` clips to `STUDIO ALA…` in a 4-column cell. By the clip rule, pick a shorter word or a wider cell.

## Assumptions, to confirm

- Which states count as "on" (lit): home, cameras all up, motion now. Open = not lit; a window left open would be a warning only where it matters.
- Dim text for "off" is retired.
