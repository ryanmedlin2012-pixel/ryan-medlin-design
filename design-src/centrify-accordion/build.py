"""Exchange Settings as an accordion (Centrify, 2015), rebuilt in HTML/CSS.

Source: policy_yesno_dropdowns_knox_device_exchange_accordian_vertlabel_horizontalstack.psd
(page 2 of policy_knox_device_exchange_accordian_layoutscheme.pdf is its
composite, pixel for pixel). Four states side by side: Basic open, then
General, Sync Options and Sync Schedule opened in turn.

Every visible layer becomes a coded element at its own position (layers.json,
exported from the PSD); text is placed by its ink and calibrated against the
comp (offsets.json). Writes accordion.html (?panel=1..4)."""
import json, os, base64
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(HERE, 'layers.json')))
OFF = json.load(open(os.path.join(HERE, 'offsets.json'))) if os.path.exists(os.path.join(HERE, 'offsets.json')) else {}
COMP = Image.open(os.path.join(HERE, 'comps', 'page2_full.png')).convert('RGB').load()
STAR_PNG = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, 'star.png'), 'rb').read()).decode()

# Panels: each one's heading left edge on the page; the artboard starts 24px
# left of it and 24px above the heading.
PANELS = {1: 31, 2: 758, 3: 1481, 4: 2207}
PAD, TOP = 24, 133 - 24
HEIGHTS = {1: 491, 2: 725, 3: 841, 4: 1037}
W = 692 + 2 * PAD

TIP = '<svg class="tip" viewBox="0 0 9 16" aria-hidden="true"><path class="tipShape" d="M0.5 0.5h8v11l-4 4-4-4z"/><rect class="tipI" x="4" y="3" width="1" height="1"/><rect class="tipI" x="4" y="5" width="1" height="5"/></svg>'

def px(v): return f'{v}px'

def style_of(d):
    f = d['font']
    if f == 'Roboto-Black': return 'head'
    if f == 'Roboto-Bold': return 'bold'
    if f == 'Roboto-Medium': return 'sub'
    return 'value' if d['size'] == 13 else 'label'

def rule_rows(d):
    """The 1px lines a stroke layer actually draws, from the comp: dark or light."""
    x0, y0, x1, y1 = d['bbox']; cx = (x0 + x1) // 2; rows = []
    for y in range(y0 - 1, y1 + 1):
        c = COMP[cx, y]
        if c == (51, 51, 51) or (c[0] < 60 and abs(c[0] - c[2]) < 4): rows.append((y, 'dark'))
        elif c == (218, 216, 219): rows.append((y, 'light'))
    return rows

def chevron_up(d):
    x0, y0, x1, y1 = d['bbox']
    ink = [[sum(COMP[x, y]) < 720 for x in range(x0, x1)] for y in range(y0, y1)]
    ink = [r for r in ink if any(r)]
    return sum(ink[0]) < sum(ink[-1])

def elements(layers, X, Y, off, prefix=''):
    """Each PSD layer as a coded element, at its position mapped by X and Y."""
    out = []; add = out.append; texts = []
    for i, d in enumerate(layers):
        x0, y0, x1, y1 = d['bbox']; k = d['kind']; name = d['name']; w, h = x1 - x0, y1 - y0
        if k == 'type':
            if not d['text']: continue
            texts.append((f'{prefix}t{i}', d))
        elif name.startswith('Rectangle'):
            add(f'<div class="subhead" style="left:{px(X(x0))};top:{px(Y(y0))};width:{px(w)};height:{px(h)}"></div>')
        elif k == 'shape':
            for y, kind in rule_rows(d):
                op = f';opacity:{d["ruleOpacity"]}' if 'ruleOpacity' in d else ''
                add(f'<div class="{kind}" style="left:{px(X(x0) + 1)};top:{px(Y(y))};width:{px(w - 2)}{op}"></div>')
        elif name == 'check box':
            add(f'<div class="box" style="left:{px(X(x0) + 6)};top:{px(Y(y0) + 6)};opacity:{d.get("eff", 1):.2f}"></div>')
        elif name == 'radio button':
            add(f'<div class="radio on" style="left:{px(X(x0) + 3)};top:{px(Y(y0) + 4)};opacity:{d.get("eff", 1):.2f}"></div>')
        elif name == 'radio button empty':
            add(f'<div class="radio" style="left:{px(X(x0) + 4)};top:{px(Y(y0) + 5)};opacity:{d.get("eff", 1):.2f}"></div>')
        elif name.startswith('tool tip'):
            add(f'<div class="abs" style="left:{px(X(x0))};top:{px(Y(y0))}">{TIP}</div>')
        elif name.startswith('star'):
            add(f'<img class="abs" src="{STAR_PNG}" style="left:{px(X(x0))};top:{px(Y(y0))};width:20px;height:16px" alt="">')
        elif name.startswith('drop down yes'):
            add(f'<div class="input select focus" style="left:{px(X(x0))};top:{px(Y(y0))};width:{px(w)}"><span class="caret"></span></div>')
            texts.append((f'{prefix}yes', dict(text='Yes', font='Roboto-Light', size=13, color=[54, 47, 45], bbox=[x0 + 8, y0 + 11, x0 + 28, y0 + 19])))
        elif name.startswith('input'):
            cls = 'input' + (' select' if w == 150 else ' time' if w == 100 else '')
            inner = '<span class="caret"></span>' if w == 150 else '<span class="up"></span><span class="down"></span>' if w == 100 else ''
            add(f'<div class="{cls}" style="left:{px(X(x0))};top:{px(Y(y0))};width:{px(w)}">{inner}</div>')
        elif k == 'pixel' and name.startswith('Layer') and w < 16 and h < 16:
            up = chevron_up(d)
            add(f'<div class="chev{" up" if up else ""}" style="left:{px(X(x0))};top:{px(Y(y0))};width:{px(w)};height:{px(h)}"></div>')
    for tid, d in texts:
        dx, dy = off.get(tid, [0, 0])
        c = d['color']; a = d.get('eff', 1)
        add(f'<span class="t {style_of(d)}" data-id="{tid}" data-tx="{X(d["bbox"][0])}" data-ty="{Y(d["bbox"][1])}" '
            f'style="left:{px(X(d["bbox"][0]) + dx)};top:{px(Y(d["bbox"][1]) + dy)};color:rgba({c[0]},{c[1]},{c[2]},{a})">{d["text"]}</span>')
    return out

def panel(n):
    ox = PANELS[n] - PAD
    layers = [d for d in L if d['bbox'][2] > d['bbox'][0] and d['name'] != 'Background'
              and PANELS[n] - 30 <= d['bbox'][0] < PANELS[n] + 720]
    return '\n'.join(elements(layers, lambda x: x - ox, lambda y: y - TOP, OFF.get(str(n), {})))

# ── Round 3: tabs instead of the accordion ─────────────────────────────────
# Round 2's header and sections (panel 4, all open), with round 1's tab bar in
# place of the accordion: each tab shows its section, laid out as in round 2.
EXCH = os.path.join(HERE, '..', 'centrify-exchange', 'offsets.json')
EXOFF = json.load(open(EXCH)) if os.path.exists(EXCH) else {}
TABNAMES = ['Basic', 'General', 'Sync Options', 'Sync Schedule']
SECTIONS = ['on yes/basic ', 'on yes/general open', 'on yes/sync options open', 'on yes/sync schedule open copy']
P4 = [d for d in L if d['bbox'][2] > d['bbox'][0] and d['bbox'][0] >= 2190]
def section_of(d):
    parts = d['path'].split('/'); return '/'.join(parts[2:4])
HEADER = [d for d in P4 if section_of(d) in ('head', 'enable exhange') or d['path'].split('/')[2:3] in (['head'], ['enable exhange'])]
RULE_Y = 209                      # the dark rule under the ActiveSync row (page y)
TAB_TOP = RULE_Y + 18             # as in round 1: tabs 18px below that rule
TAB_LINE = TAB_TOP + 45           # the line under the tabs
TAB_L, TAB_R = 2206 + 11, 2895 - 9  # inset in the rules as in round 1
FIRST = TAB_LINE + 28             # the first row's text top, as in round 1

def tabs_page(i):
    ox = PANELS[4] - PAD
    X = lambda x: x - ox
    off = OFF.get(f'tab{i + 1}', {})
    # Round 3 header refinements: the rule under the ActiveSync row screened
    # back 70%, then 70% more (to 9%); the dropdown moved left, 16px after the row's info marker.
    header = []
    tip = next(d for d in HEADER if d['name'].startswith('tool tip'))
    for d in HEADER:
        d = dict(d)
        if d['kind'] == 'shape' and 'enable exhange' in d['path']:
            d['ruleOpacity'] = 0.09
        elif d['kind'] == 'shape':
            d['ruleOpacity'] = 0.3   # every other rule screened back 70%
        if d['name'].startswith('drop down yes'):
            w = d['bbox'][2] - d['bbox'][0]; x0 = tip['bbox'][2] + 16
            d['bbox'] = [x0, d['bbox'][1], x0 + w, d['bbox'][3]]
        header.append(d)
    out = elements(header, X, lambda y: y - TOP, off, 'h')
    add = out.append
    # the tab bar
    xs = [round(TAB_L + (TAB_R - TAB_L) * k / 4) for k in range(5)]
    tt = TAB_TOP - TOP
    add(f'<div class="tabs" style="left:{px(X(xs[0]))};top:{px(tt)};width:{px(xs[4] - xs[0] + 1)}">')
    for k in range(4):
        add(f'<div class="tab{" on" if k == i else ""}{" first" if k == 0 else ""}{" last" if k == 3 else ""}" '
            f'style="left:{px(xs[k] - xs[0])};width:{px(xs[k + 1] - xs[k] + (1 if k == 3 else 0))}"></div>')
    add('</div>')
    a0, a1 = xs[i] + 1, xs[i + 1] - 1
    add(f'<div class="tabline" style="left:{px(X(2208))};top:{px(TAB_LINE - TOP)};width:{px(a0 - 2208)}"></div>')
    add(f'<div class="tabline" style="left:{px(X(a1 + 1))};top:{px(TAB_LINE - TOP)};width:{px(2894 - a1)}"></div>')
    for k, lab in enumerate(TABNAMES):
        src = ['basic', 'general', 'syncoptions', 'syncschedule'][k] if k == i else ('general' if k == 0 else 'basic')
        dx, dy = EXOFF.get(src, {}).get(f'tab{k}', [0, 0])
        cx = round((xs[k] + xs[k + 1]) / 2)
        add(f'<span class="t tablabel{" on" if k == i else ""}" style="left:{px(X(cx) + dx)};top:{px(tt + 19 + dy)}">{lab}</span>')
    # the section, moved up under the tabs
    sec = [d for d in P4 if section_of(d) == SECTIONS[i]]
    first = min(d['bbox'][1] for d in sec if d['kind'] == 'type')
    shift = FIRST - first
    sec = [dict(d, ruleOpacity=0.3) if d['kind'] == 'shape' else d for d in sec]  # rules screened back 70%
    out += elements(sec, X, lambda y: y + shift - TOP, off, 's')
    bottom = max(d['bbox'][3] for d in sec) + shift - TOP
    return '\n'.join(out), bottom + 24

CSS = '''
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #fff; font-family: 'Roboto', sans-serif; }
:root { --w-label: 300; --w-value: 320; --w-bold: 640; --w-head: 780; --w-sub: 520; }
.art { position: relative; background: #fff; overflow: hidden; }
.abs { position: absolute; }
.t { position: absolute; white-space: nowrap; line-height: 1; z-index: 1; }
.label { font-size: 12px; font-weight: var(--w-label); }
.value { font-size: 13px; font-weight: var(--w-value); }
.head { font-size: 18px; font-weight: var(--w-head); }
.bold { font-size: 12px; font-weight: var(--w-bold); }
.sub { font-size: 12px; font-weight: var(--w-sub); }
.dark { position: absolute; height: 1px; background: #333; box-shadow: 0 1px 0 #e6e8e9, 0 2px 0 #eff1f1; }
.light { position: absolute; height: 1px; background: #dad8db; }
/* A section's header bar: a pale band fading to white below its top rule. */
.subhead { position: absolute;
  background: linear-gradient(#e6e8e9 0, #f5f6f7 5px, #f9fafa 12px, #fcfcfd 22px, #fff 100%); }
/* The accordion's chevron: up when its section is open, down when closed. */
.chev { position: absolute; }
.chev::after { content: ''; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 6px solid #ccc; }
.chev.up::after { border-top: 0; border-bottom: 6px solid #ccc; }
.input { position: absolute; height: 30px; border: 1px solid #d7d7d7; border-radius: 3px;
  background: #fff; box-shadow: inset 0 1px 0 #eee, inset 0 2px 0 #f2f2f2; }
.input.focus { border-color: #2f73b4; }
.caret { position: absolute; right: 9px; top: 13px; width: 0; height: 0;
  border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 4px solid #999; }
.time .up, .time .down { position: absolute; left: 81px; width: 0; height: 0;
  border-left: 4px solid transparent; border-right: 4px solid transparent; }
.time .up { top: 8px; border-bottom: 4px solid #999; }
.time .down { top: 17px; border-top: 4px solid #999; }
.box { position: absolute; width: 13px; height: 13px; border-radius: 2px;
  border: 1px solid; border-color: #cbcbcb #b5b5b5 #a9a9a9 #b5b5b5;
  background: linear-gradient(#fdfdfd, #f0f0f0); }
.radio { position: absolute; width: 15px; height: 15px; border-radius: 50%;
  border: 1px solid #dcdcdc; background: #f9f9f9; }
.radio.on::after { content: ''; position: absolute; left: 4px; top: 4px; width: 5px; height: 5px;
  border-radius: 50%; background: #b5b5b5; }
.tip { width: 9px; height: 16px; display: block; }
:root { --w-tab: 560; --w-tabon: 780; }
.tablabel { font-size: 14px; font-weight: var(--w-tab); color: #8b8b8b; transform: translateX(-50%); }
.tablabel.on { font-weight: var(--w-tabon); color: #0381e4; }
.tabs { position: absolute; height: 45px; }
.tab { position: absolute; top: 0; height: 45px; background: #f8f7f7;
  border-top: 1px solid #e5e1e1; border-left: 1px solid #dedcdc; }
.tab.first { border-left-color: #e5e1e1; border-top-left-radius: 3px; }
.tab.last { border-right: 1px solid #e5e1e1; border-top-right-radius: 3px; }
.tab.on { background: #fff; box-shadow: inset 0 4px 0 #0381e4; }
.tabline { position: absolute; height: 1px; background: #dddbdb; }
.tipShape { fill: #f7f7f7; stroke: #d5d5d5; stroke-width: 1; }
.tipI { fill: #b2b1b1; }
'''

def all_pages():
    pages = {str(n): (panel(n), HEIGHTS[n] - TOP + 24) for n in PANELS}
    for i in range(4): pages[f'tab{i + 1}'] = tabs_page(i)
    return pages

def html():
    P = all_pages()
    pages = {k: v[0] for k, v in P.items()}
    sizes = {k: [W, v[1]] for k, v in P.items()}
    return f'''<!doctype html><html><head><meta charset="utf-8"><title>Exchange Settings, accordion</title>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100..900&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>
<div class="art" id="art"></div>
<script>
const PAGES = {json.dumps(pages)}, SIZES = {json.dumps(sizes)};
const n = new URLSearchParams(location.search).get('panel') || '4';
const art = document.getElementById('art');
art.style.width = SIZES[n][0] + 'px'; art.style.height = SIZES[n][1] + 'px';
art.innerHTML = PAGES[n];
</script></body></html>'''

if __name__ == '__main__':
    open(os.path.join(HERE, 'accordion.html'), 'w').write(html())
    P = all_pages()
    json.dump({k: [PANELS[int(k)] - PAD if k.isdigit() else None, TOP, W, v[1]] for k, v in P.items()}, open(os.path.join(HERE, 'crops.json'), 'w'))
    print('wrote accordion.html')
