# Install and card reference

## Install

1. **Cards (HACS).** HACS > three dots > Custom repositories > add `DirtBat/Mies-Theme`, type *Dashboard*. Install "Mies cards". If HACS does not offer the file, copy `dist/mies-cards.js` to `/config/www/` and add `/local/mies-cards.js` as a JavaScript module under Settings > Dashboards > Resources.
2. **Theme.** Copy `themes/mies.yaml` to `/config/themes/` (a `themes:` include must exist in `configuration.yaml`: `frontend: themes: !include_dir_merge_named themes`). Developer tools > YAML > Reload themes. Choose **Mies** or **Mies Compact** in your profile (per device) or with `theme:` on a view or section.
3. Use sections views, 12 columns, row height 56 px.

Regenerate the theme after editing `tokens.json`: `python3 tools/build-theme.py`.

## The cards

All options appear in the visual editor. Text fields marked *list* take comma-separated values; *map* takes `state=Text, state=Text`.

| Card | Piece | Use |
|---|---|---|
| `custom:mies-reading` | Reading | Information. Label over text. LED when on. No border. |
| `custom:mies-key` | Key | Action. 1 px line. Shows a state only through `text` or `map`. |
| `custom:mies-round` | Round key | Action. A 56 px circle with an icon (default: the entity's own) or 1-4 characters. Filled with a colour that follows a state. Optional name and state to the left or right. |
| `custom:mies-list` | List | Rows of name and value. Default: entities you pick (`entities`), with a name of its own per entity (rows of entity and name, e.g. `v.1`), `strip` (text cut out of every name), `map` (rename states), `decimals`, `warn_when`, `tap`, `columns` (1 to 4 side by side) and `align`; all rows are shown. Batteries: finds the sensors by device class (default battery), optional `below`, `rows` limit (default 10), red when `warn_when` (default `<15`); a tap on a row does More info, Toggle or Nothing for all rows. Or a list kept in a sensor attribute (items with a name and an area), for example a list of offline devices. Empty text is a field. |
| `custom:mies-graph` | Graph | History as thin smooth lines on white. Rulers left (and right for a second unit) and below; optional dotted guides (`guides`), long marks every `ticks_y` units / `ticks_x` hours. `entities`: rows of entity, name, `color` (blue, orange, green, red, ink, grey) and a range `min` / `max` (default 0, or the lowest value if below 0, up to the highest value); `hours` (default 24); `rows` (chart height in rows of 56 px, default 2). All entities share one chart: first unit left ruler, second unit right ruler, a third unit gets its own chart below. Then the time ends and the legend. Non-numeric entities are left out. |
| `custom:mies-panel` | Panel | A white card that holds other cards (add a `mies-title` card for a title). Each card has its own width: every Mies card has a "Width in a panel (columns of 12)" field, stored in its `grid_options.columns`; without it a card uses the size it asks for. Height follows the card. Same 56 px / 8 px lattice, counted in the panel's own columns. Edited in the visual editor with HA's stack editor. Each Mies card has a folding "Visibility" block there (under Actions) with Home Assistant's condition editor. Cards are built in HA's own card wrapper, so every condition type works; hidden cards leave no gap, and a panel with nothing left to show disappears (not while editing). |
| `custom:mies-scale` | Scale | 1 px line with ticks, a value marker, an optional setpoint triangle and an optional reference. Vertical or horizontal. Read-only, or with `interactive: true` a touch or drag sets the Setpoint entity (else the Value entity): number, input number, light brightness, media player volume, climate, cover, fan. It snaps to `step` and has a thin border, like a key. |
| `custom:mies-title` | Text | Section title with a 1 px rule. |

### Reading and key options

| Option | What it does |
|---|---|
| `entity`, `attribute` | Source of the text. Empty `text` = the state. `attribute` is a dropdown of the entity's attributes. `brightness` (0-255) and `volume_level` (0-1) are shown as a percentage. An attribute that is missing or null (a light that is off) falls back to the state. |
| `label` | Small caps above the text. A reading with no label takes the entity name. |
| `text` | Fixed text instead of the state. |
| `icon` | Icon above the label. A one-row card has room for two of icon, label and text. |
| `map` | Rename states: `on=Open, off=Closed`. |
| `unit`, `decimals` | Number formatting. |
| `size` | `text` (18 px) or `hero` (60 px). |
| `align` | `center`, or `left` (LED becomes a stripe on the left edge). |
| `led` | One colour (`green`, `blue`, `orange`, `red`) lights the LED when the state is on, home, playing or armed_*. Per state, `open=orange` or `day=blue, evening=orange, night=red`, lights only the states it names. |
| `warn_when` | List of states that turn the card into a red warning fill. A warning overrules LED and outline. |
| `selected_when` | List of states that draw the outline (keys). |
| `tap_action` | Standard action. A key toggles its entity by default; a reading opens more-info. |

Everything is clipped, never resized: a label that does not fit ends in an ellipsis. Choose a shorter word or a wider card.

### Examples

A selector (there is no select card: one key per option; the outline shows the current one):

```yaml
type: custom:mies-key
label: Evening
entity: input_select.mode
selected_when: Evening
tap_action:
  action: perform-action
  perform_action: input_select.select_option
  target:
    entity_id: input_select.mode
  data:
    option: Evening
```

Person:

```yaml
type: custom:mies-reading
label: Edward
entity: person.edward
map: home=Home, not_home=Away
```

Round stepper:

```yaml
type: custom:mies-key
variant: round
icon: mdi:minus
tap_action:
  action: perform-action
  perform_action: media_player.volume_down
  target:
    entity_id: media_player.kitchen
```

## Not built

The alarm keypad (drawn in `components/Alarm`; each digit is a key, but code entry needs an input helper), the graph and the camera (leave to HA's own cards).

## v0.2.0 additions

- `state_entity` (reading/key): drive LED, warning and outline from another entity. `warn_text`: text shown while warning.
- `since`: show time since last change (motion lists). `show_state` and `label_from_entity` were removed in v0.4.0.
- Number tests in state lists: `warn_when: "<10"`, `led: ">27=red, >21=orange, <15=blue"`.
- `mies-scale` takes `attribute` (e.g. `volume_level`, `brightness`).

## v0.7.3

- LED, warning and selected rules compare numbers as numbers: `5` now matches a state of `5.0`.

## v0.11.3

- `mies-playing`: new option `skip` (seconds). With transport keys on, a podcast or track shows five keys: previous, back, play/pause, forward, next. The skip keys appear only while the player can seek and the item has a length, so radio keeps three keys.

## v0.11.1

- `mies-reading`: an icon now sits in the label slot, with the label's height and colour, so readings with an icon line up with readings that have a label. A `mies-key` keeps its large icon.

## v0.11.2

- `mies-scale`: new option `reverse`. Max sits where min was (10 to 0 instead of 0 to 10, top to bottom when vertical, right to left when horizontal). Markers, the thick reference line and touch/drag all follow, and the value written is unchanged.

## v0.10.1

- `mies-shelf`: reloads its favourites at most once a minute (and when the tab becomes visible again), so new favourites appear without reloading the page. The tiles stay on screen while it reloads.

## v0.10.0

- `mies-panel`: `visibility` on a card inside a panel works again (state, numeric_state, user, screen, and, or, not). Hidden cards leave no gap. A screen condition is checked when Home Assistant updates, not while the window is resized.

## v0.9.1

- `mies-panel`: a panel wider than 12 columns (a section that spans several columns, e.g. `grid_options.columns: 16`) now lays its cards out on that many columns, up to 48. Before, it was capped at 12 and the cards wrapped.

## v0.9.0

- `mies-panel`: option `transparent: true` removes the white background and the 8 px inset, so the cards sit flush in the section. A switch for it is at the top of the panel editor.

## v0.8.1

- `mies-panel`: in a panel stretched taller than its cards, the cards stay aligned at the top (no spreading); the frame keeps the full height.

## v0.8.0

- Every outlined object (key, round key, touch scale) now has a panel-coloured (white) background.
- `mies-title`: `line: vertical` draws a vertical rule (no text, centred, full height of a panel). Text no longer clips descenders, and a title without text is always one continuous line.
- `mies-scale`: hairlines are drawn as borders, so they no longer vanish at fractional pixel positions.
- `mies-graph`: all entities share one chart. The first unit gets the ruler on the left, a second unit the ruler on the right (unit named at the top of each ruler); a third unit gets a chart of its own below. New left/right rulers with short and long marks. `ticks_y`, `ticks_x` set the long-mark interval; `guides` (none, horizontal, vertical, both) draws dotted lines at the long marks.
- `mies-panel`: vertical scales and rules take the full height of the panel when it is taller than its cards.

## v0.7.2

- `mies-panel`: cards before a vertical scale (a title, for instance) stay above it instead of dropping below.

## v0.7.1

- `mies-graph`: a range that crosses zero (grid power, for instance) gets a dashed zero line and a 0 label.

## v0.7.0

- `mies-playing`: options `controls` (previous, play/pause, next) and `volume` (touch scale), both acting on the player that is playing. One set replaces a set per output.

## v0.6.1

- `mies-graph`: smooth lines, palette colours, a range per chart, ticks below the baseline, white background, legend below each chart, no min and max labels.

## v0.6.0

- New `mies-graph`: a Mies version of the history graph.

## v0.5.2

- `mies-panel`: a vertical `mies-scale` without rows of its own now spans the full height of the panel, as tall as the cards beside it. Cards too wide to sit beside it go below. Give the scale `grid_options.rows` to fix its height instead.

## v0.5.1

- `mies-panel`: without the theme token the panel follows HA's card background (dark in dark mode) instead of white. Re-copy `themes/mies.yaml` anyway.
- `mies-scale`: a vertical scale puts its label below, centred on the axis. Horizontal scales are inset 16 px so their label and first tick line up with left-aligned text.
- `mies-reading`: a hero text shrinks to fit a narrow card instead of cutting the number, and sits at the top of its cell so its label lines up with the label next to it.
- `mies-reading` and `mies-key`: `size: large` (24 px text, 18 px key label). A key can now take `size`.

## v0.5.0

- `mies-panel`: no title (use a `mies-title` card inside), no `widths` string. Every card has a width field of its own (`grid_options.columns`). The card list editor now loads in a fresh browser.
- `mies-reading`, `mies-key`, `mies-list`: `align` left, center or right.
- `mies-scale`: `interactive` (touch or drag to set). A scale now redraws when its Setpoint or Reference entity changes.
- `mies-list`: new default source `entities` (a list you pick, with a name per entity, `strip`, `map`, `decimals`, `warn_when`, `tap`, `columns`, `align`). Rows are more compact. A title card inside a panel no longer clips.

## v0.4.0

Includes everything that was drafted as 0.3.0, which was never released (the last published version is 0.2.0).

- New: `custom:mies-panel` (white panel with a title that holds other cards; `widths` field, e.g. `2-3-2-3-2`), `custom:mies-list` (low batteries, or a list kept in a sensor attribute), `custom:mies-keypad` (alarm code entry), `custom:mies-playing`, `custom:mies-shelf`, `custom:mies-round`. New theme token `--mies-panel`.
- `mies-title`: `size` (normal, hero), `align`, `line` (none, underneath, beside, vertical).
- Removed: `mies-set` (one `mies-key` per option with `selected_when` does the same), `mies-favourite`.
- A hero reading defaults to 12 columns by 2 rows.

### Drafted as 0.3.0

- Removed: `sub` (second line), `show_state`, `label_from_entity`. A reading with no `label` shows the entity name; a key shows only what you give it. `selected_when` is a key option only.
- `attribute` is a dropdown. `brightness` and `volume_level` read as a percentage (`decimals` defaults to 0 for them).
- A `unit` is added only after a number, so a light that is off reads "Off", not "off %".
- LED, warning and outline follow the entity's own state, not the attribute. Use `state_entity` to follow another entity.
- `icon` is available on readings.
- Removed: `on_state` (LED lit when state is). A single colour covers on, home, playing and armed_*; for any other state write it in `led`: `led: off=orange`.
- Removed: `hold_action` on every card.
- A key shows a state only through `text` or `map`, never the raw state. A key has no `attribute`, `unit`, `decimals`, `since`, `size` or `align`: formatting information is a reading's job.
- New card `custom:mies-round`. Fields: `entity`, `icon`, `text`, `label`, `map` (state shown beside the circle), `position` (none, left, right), `colour` (one colour for on, home, playing and armed, or per state: `on=green, off=blue`; green, blue, orange, red), `warn_when` (red fill), `state_entity` (colour from another entity), `tap_action`. The whole card is the tap target. `mies-key` no longer has `variant: round`.
- `mies-scale` is rebuilt. `entity` (+ `attribute`) is the value, drawn as a short thick cross-line. `setpoint` / `setpoint_value` is the triangle. `reference` / `reference_value` makes a thick line run from the reference to the value. `min`, `max` and `step` give the ticks (min, max and every step; no step = ends only). Labels are at min and max, or at every tick with `all_labels: true`. `target` is now `setpoint`.
- `mies-favourite` is gone, replaced by two cards that talk to Music Assistant directly (no favourites helper, no refresh script). `mies-key` no longer has `artwork`.
- `custom:mies-playing`: the cover of the active Music Assistant player (found by its `mass_player_type` attribute; playing, then buffering, then paused). Fields: `players` (empty = all), `caption` (none, title, artist), `controls` (previous, play/pause and next keys for the active player), `volume` (an interactive Level scale for it), `loading` (a script; Loading shows while it runs), `tap_action`. It prefers `entity_picture_local`. Nothing active shows Nothing playing.
- `custom:mies-shelf`: favourites of one `kind` (radio, album, podcast, playlist) from `music_assistant.get_library` (favorite, `timestamp_added_desc`), `per_page` (at most 25), `columns`, a pager when there is more. Tapping plays the item: through `script` if one is set (it runs with `media_id` = the item's URI and `media_type` = the kind), else on `player`, else on the active (or first) Music Assistant player. `config_entry_id` is looked up automatically (needs an admin user), or set it.
- `custom:mies-keypad`: code entry for an `alarm_control_panel` (for example Alarmo). A display (label over the state, or dots while typing) and 12 keys (1-9, clear, 0, confirm). Digits live only in the card and are sent as `code`. Confirm arms (`arm`: away, home or night) when disarmed, otherwise disarms with the code. A failed call shows "Wrong code", Confirm on an armed panel without a code shows "Enter code", and an unused code clears after 10 seconds. `warn_when` (default triggered, pending) turns the display red. Grid: 6 columns by 5 rows.

## v0.11.0

- `mies-panel`: each Mies card in the panel editor has a folding "Visibility" block under Actions, with Home Assistant's own condition editor.
- `mies-panel`: a panel whose cards are all hidden now disappears, instead of showing "No cards". While editing it stays and says why it is empty.
- `mies-panel`: visibility is now applied by Home Assistant's own card wrapper (`hui-card`), replacing the library's condition checker. All condition types and both the `entity` and `entity_id` forms work. One difference: `not` now means what it means elsewhere in Home Assistant (hidden only when all its conditions are true), and a `screen` condition follows window resizing.
