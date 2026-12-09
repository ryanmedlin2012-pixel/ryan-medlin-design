# Centrify: Exchange Settings as an accordion, rebuilt in code

The better 2015 iteration of the Exchange policy: an accordion with labels
above their fields, side by side. Four states: Basic open, then General, Sync
Options and Sync Schedule opened in turn. The "before" for a 2026 revisit.

Source: `policy_yesno_dropdowns_knox_device_exchange_accordian_vertlabel_horizontalstack.psd`.
Page 2 of `policy_knox_device_exchange_accordian_layoutscheme.pdf` is its
composite, pixel for pixel (`comps/page2_full.png`; each panel cropped in `comps/`).

- `layers.json`: every visible layer exported from the PSD (position, text,
  font, colour, opacity including its folders'). Each one becomes a coded element.
- `build.py` → `accordion.html?panel=1|2|3|4`.
- `render.mjs` + `calibrate.py`: render in Chrome, measure each text's ink
  against the comp, correct its position (`offsets.json`). To recalibrate:
  `python3 build.py && node render.mjs "$PWD/accordion.html" "$PWD" 1 && python3 calibrate.py`,
  repeated until the largest correction is 0.
- `renders/`: panels 1–4 at 1x and 2x.

## Round 3: tabs instead of the accordion

`accordion.html?panel=tab1|tab2|tab3|tab4`: round 2's header and sections (its
labels above fields, side by side, and its row spacing), shown one at a time
under round 1's tab bar. The tabs sit 18px below the ActiveSync rule and each
section's first row 28px below the tab line, as in round 1. Renders:
`renders/round3_tab1..4@1x|2x.png`.
