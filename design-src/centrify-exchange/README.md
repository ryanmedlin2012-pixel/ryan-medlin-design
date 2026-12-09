# Centrify: Exchange Settings, rebuilt in code

Ryan's 2015 Exchange policy comps (the four tabs), rebuilt in HTML/CSS on the
comps' 906 x 653 artboard, as the "before" for a 2026 revisit.

- `comps/`: the original PNG exports, for comparison.
- `build.py`: the spec (positions from the PSD layers and the PNGs) → `exchange.html`.
- `exchange.html?tab=basic|general|syncoptions|syncschedule`: the screens.
- `render.mjs` + `calibrate.py`: render in Chrome, measure each text's ink
  against the comp, and correct its position (`offsets.json`). To recalibrate:
  `python3 build.py && node render.mjs "$PWD/exchange.html" "$PWD" 1 && python3 calibrate.py`,
  repeated until the largest correction is 0.
- `renders/`: the current renders, 1x and 2x.

Rebuild: `python3 build.py && node render.mjs "$PWD/exchange.html" "$PWD/renders" 2`
