"""Exchange Settings (Centrify, 2015), rebuilt in HTML/CSS on the comps'
906 x 653 artboard. Positions come from the PSD layers and the exported
PNGs; text is placed by its ink, calibrated against the PNGs (offsets.json).
Writes exchange.html, one page per tab (?tab=basic|general|syncoptions|syncschedule)."""
import json, os, base64

HERE = os.path.dirname(os.path.abspath(__file__))  # this folder
OFF = json.load(open(os.path.join(HERE, 'offsets.json'))) if os.path.exists(os.path.join(HERE, 'offsets.json')) else {}

LABEL = dict(w=300, size=12, color='#4b4b4b')
DIS = '#b3b3b3'   # disabled label
SOFT = '#a5a5a5'  # the vibrate options
VALUE = dict(w=300, size=13, color='#362f2d')

def T(id, text, x, y, **k):
    """A text with its ink's top-left at (x, y), as in the comp."""
    s = dict(LABEL); s.update(k)
    return dict(kind='text', id=id, text=text, x=x, y=y, **s)

TABS = ['basic', 'general', 'syncoptions', 'syncschedule']
TAB_LABELS = ['Basic', 'General', 'Sync Options', 'Sync Schedule']
TAB_X = [123, 290, 457, 624, 788]

# Per tab: texts (ink top-left from the PNGs), controls, light rules, and
# where the dark closing rule falls.
SPEC = {
  'basic': dict(
    texts=[T('b1', 'Profile Name', 134, 309), T('b2', 'Exchange Server', 134, 354),
           T('b3', 'Use Secure Sockets Layer (SSL)', 154, 399), T('b4', 'Provide client certificate', 423, 399),
           T('b5', 'Use Transparent Layer Security (TLS)', 154, 426, color=DIS),
           T('b6', 'Accept all SSL related certificates', 154, 453, color=DIS)],
    inputs=[(617, 300), (617, 345)], stars=[(205, 304), (226, 349)],
    tips=[(229, 307), (250, 352), (329, 397), (358, 424), (339, 451)],
    boxes=[(128, 391, 0), (396, 391, 0), (128, 418, 1), (128, 445, 1)],
    rules=[337, 382], close=481),
  'general': dict(
    texts=[T('g1', 'Use User Principal Name (UPN) if no email address', 154, 309),
           T('g2', 'Authentication domain', 133, 354), T('g3', 'User Name', 133, 400),
           T('g4', 'Set as default account', 154, 444), T('g5', 'Add signature', 421, 444),
           T('g6', 'Notify user on receiving new email', 155, 489),
           T('g7', 'Always vibrate on email notification', 154, 516, color=SOFT),
           T('g8', 'Vibrate when silent only on email notification', 422, 516, color=SOFT)],
    inputs=[(617, 345), (617, 390), (537, 435, 240)],
    tips=[(432, 308), (262, 353), (202, 398), (282, 443), (504, 443), (344, 488)],
    boxes=[(128, 301, 0), (128, 436, 0), (395, 436, 0), (128, 481, 0)],
    radios=[(133, 514, 1), (401, 514, 0)],
    rules=[337, 382, 426, 474], close=544),
  'syncoptions': dict(
    texts=[T('o1', 'Email retrieval size', 134, 309), T('o2', 'Period to sync email', 134, 354),
           T('o3', 'Period to sync calendar', 134, 399), T('o4', 'Sync contacts', 154, 445),
           T('o5', 'Sync Calendar', 287, 444)],
    inputs=[(617, 300), (617, 345), (617, 390)], tips=[(240, 308), (266, 398)],
    boxes=[(128, 436, 0), (261, 436, 0)],
    rules=[337, 381, 426], close=471),
  'syncschedule': dict(
    texts=[T('s1', 'Peak days', 134, 309)] +
          [T('d%d' % i, d, x, 309) for i, (d, x) in enumerate(zip(
              ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              [227, 306, 390, 491, 581, 652, 738]))] +
          [T('s2', 'Peak start time', 134, 363), T('s3', 'Peak end time', 134, 408),
           T('s4', 'Peak Schedule', 401, 363), T('s5', 'Off-peak Schedule', 401, 408),
           T('s6', 'While Roaming', 401, 453),
           T('v1', '02:00 PM', 275, 365, **VALUE), T('v2', '09:11 PM', 275, 410, **VALUE),
           T('v3', 'Push', 544, 364, **VALUE), T('v4', 'Push', 544, 409, **VALUE), T('v5', 'Manual', 544, 454, **VALUE)],
    boxes=[(x, 301, 0) for x in [200, 280, 364, 465, 554, 626, 712]],
    times=[(266, 354), (266, 399)], selects=[(534, 354), (534, 399), (534, 444)],
    rules=[337], close=490),
}

# ── After: Ryan's 2026 refinements (Basic first) ───────────────────────────
# Labels above their fields; the info icon after the label (and the required
# star); a filled-circle info icon; the rule under the ActiveSync row screened
# back 60%. Rows are re-spaced to hold the stacked label and field.
ROW = 88          # one stacked row: label, field, padding
R0 = 282          # first row's top (the tab line)
def row_y(i): return R0 + i * ROW
SPEC['basic_after'] = dict(
    base='basic', icon='circle', enableRuleOpacity=0.2,
    texts=[T('b1', 'Profile Name', 134, row_y(0) + 20), T('b2', 'Exchange Server', 134, row_y(1) + 20),
           T('b3', 'Use Secure Sockets Layer (SSL)', 154, row_y(2) + 20), T('b4', 'Provide client certificate', 423, row_y(2) + 20),
           T('b5', 'Use Transparent Layer Security (TLS)', 154, row_y(2) + 47, color=DIS),
           T('b6', 'Accept all SSL related certificates', 154, row_y(2) + 74, color=DIS)],
    # fields under their labels, on the labels' left edge
    inputs=[(134, row_y(0) + 38), (134, row_y(1) + 38)],
    # stars after the labels, as before; icons after the stars
    stars=[(205, row_y(0) + 15), (226, row_y(1) + 15)],
    tips=[(226, row_y(0) + 18), (247, row_y(1) + 18),
          (329, row_y(2) + 18), (358, row_y(2) + 45), (339, row_y(2) + 72)],
    boxes=[(128, row_y(2) + 12, 0), (396, row_y(2) + 12, 0), (128, row_y(2) + 39, 1), (128, row_y(2) + 66, 1)],
    rules=[row_y(1) - 1, row_y(2) - 1], close=row_y(2) + 100)

STAR_PNG = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'star.png'), 'rb').read()).decode()
STAR = '<svg class="star" viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true"><path d="M5 0l1.4 3.3H10L7.1 5.6 8.3 10 5 7.3 1.7 10l1.2-4.4L0 3.3h3.6z"/></svg>'
TIP = '<svg class="tip" viewBox="0 0 9 16" aria-hidden="true"><path class="tipShape" d="M0.5 0.5h8v11l-4 4-4-4z"/><rect class="tipI" x="4" y="3" width="1" height="1"/><rect class="tipI" x="4" y="5" width="1" height="5"/></svg>'

INFO = '<svg class="info" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="7"/><rect x="6.25" y="6" width="1.5" height="4.5" rx="0.4" fill="#fff"/><circle cx="7" cy="4" r="0.95" fill="#fff"/></svg>'

def px(v): return f'{v}px'

def page(tab):
    s = SPEC[tab]; ai = TABS.index(s.get('base', tab)); out = []
    tipsvg = INFO if s.get('icon') == 'circle' else TIP
    o = OFF.get(tab) or OFF.get(s.get('base', tab), {})  # an after tab uses its base tab's offsets
    add = out.append
    def text(t):
        dx, dy = o.get(t['id'], [0, 0])
        cls = 'value' if t['size'] == 13 else 'label'
        add(f'<span class="t {cls}" data-id="{t["id"]}" style="left:{px(t["x"] + dx)};top:{px(t["y"] + dy)};color:{t["color"]}">{t["text"]}</span>')
    # Head
    hx, hy = o.get('head', [0, 0])
    add(f'<span class="t head" data-id="head" style="left:{px(113 + hx)};top:{px(144 + hy)}">Exchange Settings</span>')
    add('<div class="dark" style="top:175px"></div>')
    lx, ly = o.get('enable', [0, 0])
    add(f'<span class="t bold" data-id="enable" style="left:{px(124 + lx)};top:{px(192 + ly)}">Enable Exchange ActiveSync settings</span>')
    add(f'<div class="abs" style="left:333px;top:{191 if tipsvg is TIP else 190}px">{tipsvg}</div>')
    yx, yy = o.get('yes', [0, 0])
    add('<div class="input select focus" style="left:617px;top:182px;width:160px"><span class="caret"></span></div>')
    add(f'<span class="t value" data-id="yes" style="left:{px(625 + yx)};top:{px(193 + yy)};color:#362f2d">Yes</span>')
    add(f'<div class="dark" style="top:218px;opacity:{s.get("enableRuleOpacity", 1)}"></div>')
    # Tabs
    add('<div class="tabs">')
    for i, lab in enumerate(TAB_LABELS):
        x0, x1 = TAB_X[i], TAB_X[i + 1]
        on = i == ai
        add(f'<div class="tab{" on" if on else ""}{" first" if i == 0 else ""}{" last" if i == 3 else ""}" style="left:{px(x0 - 123)};width:{px(x1 - x0 + (1 if i == 3 else 0))}"></div>')
    add('</div>')
    # the line under the tabs: everywhere but under the active one
    a0, a1 = TAB_X[ai] + 1, TAB_X[ai + 1] - 1
    add(f'<div class="tabline" style="left:114px;width:{px(a0 - 114)}"></div>')
    add(f'<div class="tabline" style="left:{px(a1 + 1)};width:{px(797 - a1)}"></div>')
    for i, lab in enumerate(TAB_LABELS):
        tx, ty = o.get(f'tab{i}', [0, 0])
        cx = (TAB_X[i] + TAB_X[i + 1]) / 2
        add(f'<span class="t tablabel{" on" if i == ai else ""}" data-id="tab{i}" style="left:{px(round(cx) + tx)};top:{px(255 + ty)}">{lab}</span>')
    # Rows
    for y in s['rules']: add(f'<div class="light" style="top:{px(y)}"></div>')
    for inp in s.get('inputs', []):
        w = inp[2] if len(inp) > 2 else 160
        add(f'<div class="input" style="left:{px(inp[0])};top:{px(inp[1])};width:{px(w)}"></div>')
    for x, y in s.get('selects', []):
        add(f'<div class="input select" style="left:{px(x)};top:{px(y)};width:150px"><span class="caret"></span></div>')
    for x, y in s.get('times', []):
        add(f'<div class="input time" style="left:{px(x)};top:{px(y)};width:100px"><span class="up"></span><span class="down"></span></div>')
    for x, y in s.get('stars', []):
        if s.get('icon') == 'circle':  # the after: the comp's own star, from the PSD
            add(f'<img class="abs" src="{STAR_PNG}" style="left:{px(x)};top:{px(y)};width:20px;height:16px" alt="">')
        else:
            add(f'<div class="abs" style="left:{px(x + 4.5)};top:{px(y + 3)}">{STAR}</div>')
    for x, y in s.get('tips', []): add(f'<div class="abs" style="left:{px(x)};top:{px(y + (1 if tipsvg is INFO else 0))}">{tipsvg}</div>')
    for x, y, dis in s.get('boxes', []): add(f'<div class="box{" dis" if dis else ""}" style="left:{px(x + 6)};top:{px(y + 6)}"></div>')
    for x, y, on in s.get('radios', []): add(f'<div class="radio{" on" if on else ""}" style="left:{px(x)};top:{px(y)}"></div>')
    for t in s['texts']: text(t)
    add(f'<div class="dark" style="top:{px(s["close"])}"></div>')
    return '\n'.join(out)

CSS = '''
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #fff; font-family: 'Roboto', sans-serif; }
:root { --w-label: 300; --w-value: 320; --w-bold: 640; --w-head: 780; --w-tab: 560; --w-tabon: 780; }
.art { position: relative; width: 906px; height: 653px; background: #fff; overflow: hidden; }
.abs { position: absolute; }
/* Text: placed by its top; line-height 1 so the box is the em. (Ink offsets
   from the box are measured and corrected in offsets.json.) */
.t { position: absolute; white-space: nowrap; line-height: 1; z-index: 1; }
.label { font-size: 12px; font-weight: var(--w-label); }
.value { font-size: 13px; font-weight: var(--w-value); }
.head { font-size: 18px; font-weight: var(--w-head); color: #4b4b4b; }
.bold { font-size: 12px; font-weight: var(--w-bold); color: #4b4b4b; }
.tablabel { font-size: 14px; font-weight: var(--w-tab); color: #8b8b8b; transform: translateX(-50%); }
.tablabel.on { font-weight: var(--w-tabon); color: #0381e4; }
/* Rules: a dark 1px line with a soft shadow; light 1px row dividers. */
.dark { position: absolute; left: 112px; width: 686px; height: 1px; background: #333;
  box-shadow: 0 1px 0 #ececec, 0 2px 0 #f5f5f5; }
.light { position: absolute; left: 112px; width: 686px; height: 1px; background: #dad8db; }
/* Tabs */
.tabs { position: absolute; left: 123px; top: 236px; width: 666px; height: 45px; }
.tab { position: absolute; top: 0; height: 45px; background: #f8f7f7;
  border-top: 1px solid #e5e1e1; border-left: 1px solid #dedcdc; }
.tab.first { border-left-color: #e5e1e1; border-top-left-radius: 3px; }
.tab.last { border-right: 1px solid #e5e1e1; border-top-right-radius: 3px; }
.tab.on { background: #fff; box-shadow: inset 0 4px 0 #0381e4; }
.tabline { position: absolute; top: 281px; height: 1px; background: #dddbdb; }
/* Inputs: 30px tall, a 1px grey border, an inset shadow along the top. */
.input { position: absolute; height: 30px; border: 1px solid #d7d7d7; border-radius: 3px;
  background: #fff; box-shadow: inset 0 1px 0 #eee, inset 0 2px 0 #f2f2f2; }
.input.focus { border-color: #2f73b4; }
.caret { position: absolute; right: 9px; top: 13px; width: 0; height: 0;
  border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 4px solid #999; }
.time .up, .time .down { position: absolute; left: 81px; width: 0; height: 0;
  border-left: 4px solid transparent; border-right: 4px solid transparent; }
.time .up { top: 8px; border-bottom: 4px solid #999; }
.time .down { top: 17px; border-top: 4px solid #999; }
/* Checkboxes: 13px, a soft grey frame over a near-white fill. */
.box { position: absolute; width: 13px; height: 13px; border-radius: 2px;
  border: 1px solid; border-color: #cbcbcb #b5b5b5 #a9a9a9 #b5b5b5;
  background: linear-gradient(#fdfdfd, #f0f0f0); }
.box.dis { border-color: #e0e0e0; background: #fbfbfb; }
/* Radios: 15px circles; the selected one with a grey dot. */
.radio { position: absolute; width: 15px; height: 15px; border-radius: 50%;
  border: 1px solid #dcdcdc; background: #f9f9f9; }
.radio.on::after { content: ''; position: absolute; left: 4px; top: 4px; width: 5px; height: 5px;
  border-radius: 50%; background: #b5b5b5; }
.star { width: 9px; height: 11px; display: block; fill: #fc6d03; }
.tip { width: 9px; height: 16px; display: block; }
.info { width: 13px; height: 13px; display: block; fill: #9a9a9a; }
.tipShape { fill: #f7f7f7; stroke: #d5d5d5; stroke-width: 1; }
.tipI { fill: #b2b1b1; }
'''

def html():
    pages = {t: page(t) for t in TABS + ['basic_after']}
    return f'''<!doctype html><html><head><meta charset="utf-8"><title>Exchange Settings</title>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100..900&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>
<div class="art" id="art"></div>
<script>
const PAGES = {json.dumps(pages)};
const tab = new URLSearchParams(location.search).get('tab') || 'basic';
document.getElementById('art').innerHTML = PAGES[tab];
(new URLSearchParams(location.search).get('w')||'').split(',').filter(Boolean).forEach(p=>{{const [k,v]=p.split(':');document.documentElement.style.setProperty('--w-'+k,v)}});
</script></body></html>'''

TARGETS = {t: {x['id']: [x['x'], x['y']] for x in SPEC[t]['texts']} for t in TABS}
for t in TABS: TARGETS[t].update(head=[113, 144], enable=[124, 192], yes=[625, 193])
json.dump(TARGETS, open(os.path.join(HERE, 'targets.json'), 'w'))
open(os.path.join(HERE, 'exchange.html'), 'w').write(html())
print('wrote exchange.html')
