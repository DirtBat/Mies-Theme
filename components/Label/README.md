The Label is one line of tracked capitals that carries a reading's context, qualifier and status, so the reading below it can stay a bare value close to it in size.

## Rules

- One line, always clipped with an ellipsis. It never wraps and never moves the grid.
- Segments are separated by a middle dot. The first is context (unit, name, azimuth) in `dim`. A status segment, if present, is in `ink` and medium weight.
- Order segments by priority: ellipsis cuts from the end, so the first segment is the one that cannot be lost.
- The unit lives in the label (`KM/H · WIND NW`), not beside the reading.
- Size: label 11 px against text 18 px, 100:61. Not 11 against 60.
- Centred piece: label centred above the text. Left-aligned piece (a list): label left-aligned above the text. The label is always horizontal.
- Tracking is 0.16em, so a label is wide: about 8.5 px per character. Twenty characters need about 170 px.
- Round keys never carry a label.

## Origin

The pattern comes from the Mies House State page: `290° · BELOW HORIZON` over `W`, `KM/H · WIND NW` over `7`.

## Preview

The same labels at 6, 4 and 3 columns of a 376 px panel (184, 120 and 88 px).
