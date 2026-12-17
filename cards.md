# Card review

Status: first pass, 12 Dec 2026. Source: earlier Mies dashboards (button-card templates) and the Rams cards (panel, button, display, ruler, artwork, clock, list, keypad, shelf). **Proposed** unless marked **Agreed**.

## Method

Each card is placed on two axes, **information or action** and **single or part of a set**, and then asked: can it be built from the primitives, or does it need its own design?

## Primitives (proposed)

| Primitive | Axis | What it is |
|---|---|---|
| **Reading** | information | Label over text, no border. A warning is a red fill. State is an edge LED. |
| **Key** | action | Square, 1 px line, label (optional second line for what it does). Edge LED = on. |
| **Round key** | action | Glyph only. Steppers, transport, keypad digits. |
| **Text** | information | Sentence-case lines on the tint. Clips in lists, grows for advice. |
| **Set** | action | Keys in a row; selected = outline. |
| **Panel** | layout | The grid and the tint. |

## Card by card

| Card today | Axis | Built from | Verdict |
|---|---|---|---|
| Header chips: Delta, Alarm, Mode, Health, Status, Motion, Cams, Persons | information | Reading | Fits. State is in the text (ink or dim), not an outline. Health chip keeps its warning fill when offline (red, not rust). |
| Header chips: Bedtime, Wake up, WiFi, Arm away, Guest | action | Key with a second line (the verb) | Fits if a Key may have one state/verb line. |
| Tabs | action (navigation) | Key at header size and weight | Fits. |
| Section title with rule | information | Text at weight 500 | Fits. |
| Room tile (title · trend, big temperature, humidity, CO₂) | information | Reading, hero size | Fits once the hero size is decided. |
| Delta bar (deviation from target, −0.6 … +0.6) | information | **Scale** (proposed seventh piece) | One line, one marker. Read-only: no border. |
| Volume slider, setpoint | action | Scale, interactive | Same piece with a border, because you can touch it. |
| Room advice bar | information | Text; warning fill when urgent | Fits. Plain on the tint, red fill when urgent. |
| Thermostat row (− target +) | action + information | Round key, Reading, Round key | Fits. Mies uses square ± keys; the guide says round. |
| Openings tiles (name over Open / Closed) | information | Reading | **Conflict.** Today an outline when open. An outline now means touch me. |
| Light buttons, scenes | action | Key | Fits. LED = on replaces the inverted fill. |
| Brightness tile (53% over OFF) | action (tap = off) | Key with a second line | Fits. |
| Shutter tile (Open / Close / Opening… / Manual) | action | Key with a second line, red warning fill when blocked | Fits. |
| Output selector, presets, tab-like selectors | action, set | Set | Fits. Selected = outline. Already agreed. |
| Alarm keypad | `mies-keypad`: a display and 12 keys, the code is typed in the card and sent with the arm or disarm call. See `INSTALL.md`. |
| Transport (stop, play) | action | Round keys | Fits. |
| Volume (− value +) | action + information | Round key, Reading, Round key | Fits. |
| Now playing | information | Reading with artwork | Fits if artwork is allowed inside a Reading. |
| Favourites (radio, albums) | action | Key with artwork instead of text | Fits. Artwork is a content type of the Key, not a piece. |
| Entity list | information or action | Text rows; LED on the left edge if a row is an action | Fits. Already agreed. |
| Outdoor KPIs | information | Reading, hero size | Fits. |
| History pages, graphs | information | none | Out of scope for the first stake. Keep as HA's own graph cards. |
| Camera | information | none | Out of scope; HA's own picture card inside a panel. |
| Clock (analog, digital) | information | none | Proposed kill: analog. Digital is a Reading. |
| Ruler (Rams) | action | none | Proposed kill, replaced by the stepper. |
| Shelf, display with LCD, frames, depth | | | Already on the kill list. |

## The Scale (proposed)

One piece for the delta bar, the volume slider, a setpoint and the Rams flow and temperature bars: a 1 px line with a marker, numbers at the ends, optional target mark. Read-only it has no border; interactive it has the border and a 56 px touch length. Several Scales sit side by side as columns of a panel, each with a label above (Power, COP, Δ).

- **Vertical or horizontal** (Edward, 12 Dec): vertical is the ergonomic one for sliders, and the way bars sit side by side. Horizontal stays for a single delta line. This makes four options: range, target mark, interactive, orientation.
- **Target mark is a triangle** (Edward, 12 Dec), not a circle: it points at where you want to be. **Ink** (Edward, 12 Dec): the black one works better than expected. Red stays reserved for warnings.
- **Space around it** (Edward, 12 Dec): what makes it work is clear space around the line and the mark. A Scale gets a full cell, at least one gap of empty space either side of the line, and the triangle sits clear of it. Exact distances to be set when drawn at real size.
- **± keys and Scale live side by side** where a case needs both (volume: ± for fine, Scale for coarse). Decided per case when drafting the dashboard, not a rule.

Inner Mies check, 12 Dec: **killed** the arc gauge (a second shape for the same job) and the secondary scale (a second reading is a label). **Replaced:** the Mies delta bar and the Rams ruler.

Result: **seven pieces cover roughly 22 of 24 cards.** The rest is two things to leave to HA (graph, camera).

## Conflicts between the dashboards and the guide

1. **Hero size.** **Agreed 12 Dec:** four type roles, hero stays 60 px.
2. **Advice fills.** **Agreed 12 Dec:** urgent advice keeps the coloured fill, as a warning. Plain advice and suggestions are text on the tint. Blue "cold" is a warning only if you want it to be one; otherwise it dies.
3. **State on information.** **Agreed 12 Dec:** the coloured edge LED shows state on information as well as on keys. Border = actionable, outline = selected in a set, LED = on. Dim text for "off" is retired. See `components/Status`.
4. **Tapping information.** **Agreed 12 Dec:** information may open more-info or history, view-only, no border. Rarely used actions may hide behind it.
5. **Second line on keys.** Mies action tiles have name over verb (Bedtime / ACTIVATE). The key currently has one label. Proposed: a key may have one second line, which is its state or verb. That is the option, not more.
6. **Header role.** **Agreed 12 Dec:** four sizes. Header is 18 px weight 700 for tabs; section titles are text at 500 with a rule.
7. **Steppers.** **Decided per case:** round or square. Edward prefers square keys in the volume row; round keys stay for transport.
8. **Label above text.** Mies sometimes puts the name above the label, sometimes below. Proposed: the label is always above.
9. **Palette.** **Agreed 12 Dec:** the six accents and six greys are gone. Colour exists only as the LED: green (on), and blue, orange, red for House mode. Red as a fill is the warning, nothing else.

## The remaining cards (12 Dec, reviewed without Edward; all proposed)

| Card | Result |
|---|---|
| Camera (HA picture or WebRTC card) | Leave to HA. It sits in its own section of the panel, with no border and no overlay chrome of ours. Not a piece. |
| Clock | A Reading at hero size with no label: `mies-reading`, `size: hero`, entity `sensor.time`. |
| Header chips (Delta, Mode, Health, Status, Persons) | Readings. Mode carries the House mode LED (day blue, evening orange, night red). Health keeps the red warning fill. Chips that run something are Keys. |
| Tabs | One `mies-key` per page: `selected_when` the page name, tap = `input_select.select_option`. Outline = the current page. |
| Entity list | Readings, centred in a 4-column grid or left-aligned in a 6-column list. See `components/Status`. |
| Alarm keypad | `mies-keypad`: a display and 12 keys, the code is typed in the card and sent with the arm or disarm call. See `INSTALL.md`. |

Result: all 24 cards are covered by the five cards in `dist/mies-cards.js`, a theme, and two things left to HA (graph, camera).

## Order of work

Done 12 Dec: pieces drawn, cards reviewed, cards built (`dist/mies-cards.js`). Next: install with HACS, build a dashboard, and verify on the real devices the items under Open in the README.
