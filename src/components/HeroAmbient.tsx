import React, { useEffect, useRef } from 'react';
import styles from './HeroAmbient.module.css';

// The home hero's ambient backgrounds, and the alternatives for the first
// item of its foot row. Same idea as the earlier hero's blobs — soft organic
// shapes drifting and bouncing off the edges — drawn five ways. Each canvas
// renders one shared field of blobs, so the motion is the same and only the
// execution changes. All are screened well back: texture you notice on a
// second look. Still, for readers who prefer reduced motion.

const GREEN = [57, 165, 3];
const INK = [54, 40, 40];
const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── The blob field ────────────────────────────────────────────────────────

interface Blob { x: number; y: number; vx: number; vy: number; r: number; hue: 0 | 1; /** Cruising speed (px/s). */ s?: number }

const between = (a: number, b: number) => a + Math.random() * (b - a);

const makeBlobs = (w: number, h: number, size: number): Blob[] => {
  const n = w < 700 ? 4 : 6;
  const m = Math.min(w, h);
  return Array.from({ length: n }, (_, i) => {
    const angle = between(0, Math.PI * 2);
    const speed = between(10, 22);
    return {
      x: between(0.1, 0.9) * w,
      y: between(0.1, 0.9) * h,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: between(0.09, 0.19) * m * size,
      hue: (i % 2) as 0 | 1,
      s: speed,
    };
  });
};

// Drift, bouncing off the edges.
const stepBlobs = (blobs: Blob[], w: number, h: number, dt: number) => {
  for (const b of blobs) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.x < 0 || b.x > w) { b.vx *= -1; b.x = Math.max(0, Math.min(w, b.x)); }
    if (b.y < 0 || b.y > h) { b.vy *= -1; b.y = Math.max(0, Math.min(h, b.y)); }
  }
};

// The pointer, over the hero: an unseen magnet. Nothing is drawn where it
// is; instead the shapes near it are pushed away, the push strongest close
// in and falling off quickly, then they drift on and ease back to their
// own pace. The push builds as the pointer arrives and fades after it
// leaves, so nothing jumps.
interface Pointer { x: number; y: number; on: boolean; /** 0–1, eased. */ strength: number }

const MAX_SPEED = 160;

const stepPointer = (p: Pointer, blobs: Blob[], w: number, h: number, dt: number) => {
  if (dt <= 0) return;
  p.strength += ((p.on ? 1 : 0) - p.strength) * (1 - Math.exp(-dt * (p.on ? 5 : 2)));
  const range = 0.22 * Math.min(w, h);
  for (const b of blobs) {
    if (p.strength > 0.01) {
      const dx = b.x - p.x, dy = b.y - p.y;
      const d = Math.hypot(dx, dy) || 1;
      const reach = b.r + range;
      if (d < reach) {
        const push = p.strength * 900 * (1 - d / reach) ** 2 * dt;
        b.vx += (dx / d) * push;
        b.vy += (dy / d) * push;
      }
    }
    // Capped, then back toward cruising speed.
    let speed = Math.hypot(b.vx, b.vy) || 1;
    if (speed > MAX_SPEED) { b.vx *= MAX_SPEED / speed; b.vy *= MAX_SPEED / speed; speed = MAX_SPEED; }
    const k = 1 + ((b.s ?? speed) - speed) / speed * Math.min(1, dt * 1.2);
    b.vx *= k; b.vy *= k;
  }
};

// Metaball field: 1 at a lone blob's edge, higher inside, merging between.
const field = (blobs: Blob[], x: number, y: number) => {
  let v = 0;
  for (const b of blobs) {
    const dx = x - b.x, dy = y - b.y;
    v += (b.r * b.r) / (dx * dx + dy * dy + 1);
  }
  return v;
};

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, blobs: Blob[], t: number) => void;

// A canvas filling the section: sized to it (and the screen's pixel
// density), the field stepped and redrawn at `fps`. One still frame for
// readers who prefer reduced motion.
export const FieldCanvas = ({ draw, fps = 30, size = 1, className }: { draw: Draw; fps?: number; size?: number; className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    let w = 0, h = 0, t = 0, blobs: Blob[] = [];
    const pointer: Pointer = { x: 0, y: 0, on: false, strength: 0 };
    // (Nothing to draw while the section has no size, e.g. mid-layout.)
    const render = () => { if (!w || !h) return; ctx.clearRect(0, 0, w, h); draw(ctx, w, h, blobs, t); };
    // Resizing a canvas wipes it, and the browser resizes it after the
    // frame's drawing but before it's painted — so while a window is being
    // dragged, every frame would show blank. Redraw straight away, in the
    // same frame, and the background stays put through any resize.
    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      // (Unchanged: nothing to do. Only once this instance has its size —
      // a remount finds the canvas already sized, and must still set up.)
      if (w && cw === canvas.width && ch === canvas.height) return;
      if (blobs.length && w && h) blobs.forEach((b) => { b.x *= rect.width / w; b.y *= rect.height / h; });
      w = rect.width; h = rect.height;
      canvas.width = cw; canvas.height = ch;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!blobs.length && w && h) blobs = makeBlobs(w, h, size);
      render();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    if (reducedMotion()) return () => ro.disconnect();
    // Hover: the section (text and all) is what's under the pointer.
    const host = canvas.parentElement!;
    const move = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.on = true;
    };
    const leave = () => { pointer.on = false; };
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    let raf = 0, last = performance.now(), acc = 0;
    const frame = 1000 / fps;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      acc += now - last;
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      stepBlobs(blobs, w, h, dt);
      stepPointer(pointer, blobs, w, h, dt);
      if (acc < frame) return;
      acc = 0;
      t = now / 1000;
      render();
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, [draw, fps, size]);
  return <canvas ref={ref} className={`${styles.layer} ${className ?? ''}`} aria-hidden="true" />;
};

// ── 1. Soft focus ─────────────────────────────────────────────────────────
// Out-of-focus colour: each blob a wide, soft pool of pale green or sand,
// under a fine film grain.
const drawSoft: Draw = (ctx, _w, _h, blobs) => {
  for (const b of blobs) {
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 2.2);
    const c = b.hue ? [196, 226, 176] : [234, 216, 196];
    g.addColorStop(0, rgba(c, 0.22));
    g.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = g;
    ctx.fillRect(b.x - b.r * 2.2, b.y - b.r * 2.2, b.r * 4.4, b.r * 4.4);
  }
};

// ── 2. Contours ───────────────────────────────────────────────────────────
// The field drawn as a topographic map: hairline contours that ring each
// blob and pull together where blobs meet.
const LEVELS = [0.45, 0.7, 1, 1.45, 2.1, 3.2];
// Marching squares: for each corner pattern, which cell edges a contour
// joins (0 top, 1 right, 2 bottom, 3 left).
const SEGMENTS: number[][][] = [
  [], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]],
  [[3, 0]], [[0, 2]], [[3, 2], [0, 1]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], [],
];
const drawContours: Draw = (ctx, w, h, blobs) => {
  const cell = 10;
  const cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
  const v = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) v[j * cols + i] = field(blobs, i * cell, j * cell);
  ctx.lineWidth = 1;
  LEVELS.forEach((level, li) => {
    ctx.strokeStyle = li === 2 ? rgba(GREEN, 0.065) : rgba(INK, 0.04 + li * 0.005);
    ctx.beginPath();
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const tl = v[j * cols + i], tr = v[j * cols + i + 1];
        const bl = v[(j + 1) * cols + i], br = v[(j + 1) * cols + i + 1];
        const c = (tl > level ? 8 : 0) | (tr > level ? 4 : 0) | (br > level ? 2 : 0) | (bl > level ? 1 : 0);
        if (!c || c === 15) continue;
        const x = i * cell, y = j * cell;
        const at = (e: number): [number, number] => {
          const lerp = (a: number, b: number) => (level - a) / (b - a);
          if (e === 0) return [x + cell * lerp(tl, tr), y];
          if (e === 1) return [x + cell, y + cell * lerp(tr, br)];
          if (e === 2) return [x + cell * lerp(bl, br), y + cell];
          return [x, y + cell * lerp(tl, bl)];
        };
        for (const [a, b] of SEGMENTS[c]) {
          const p = at(a), q = at(b);
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
        }
      }
    }
    ctx.stroke();
  });
};

// ── 3. Halftone ───────────────────────────────────────────────────────────
// A fine dot screen over the whole page; the dots swell where the blobs
// pass, so the shapes appear as halftone.
const drawHalftone: Draw = (ctx, w, h, blobs) => {
  const gap = 13;
  ctx.fillStyle = rgba(INK, 0.035);
  ctx.beginPath();
  for (let y = gap / 2; y < h; y += gap) {
    for (let x = gap / 2; x < w; x += gap) {
      const v = Math.max(0, field(blobs, x, y) - 0.35);
      const r = 0.45 + Math.min(1, v / 2.6) * gap * 0.3;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
  }
  ctx.fill();
};

// ── 4. Lava ───────────────────────────────────────────────────────────────
// Soft filled shapes that merge and pull apart like a lava lamp: the field
// rendered small and scaled up, so the edges stay soft.
let lavaBuffer: HTMLCanvasElement | null = null;
const drawLava: Draw = (ctx, w, h, blobs) => {
  const scale = 3;
  const bw = Math.ceil(w / scale), bh = Math.ceil(h / scale);
  lavaBuffer ??= document.createElement('canvas');
  if (lavaBuffer.width !== bw || lavaBuffer.height !== bh) { lavaBuffer.width = bw; lavaBuffer.height = bh; }
  const bctx = lavaBuffer.getContext('2d')!;
  const img = bctx.createImageData(bw, bh);
  const green = [206, 233, 190], sand = [238, 224, 206];
  for (let j = 0; j < bh; j++) {
    for (let i = 0; i < bw; i++) {
      const x = i * scale, y = j * scale;
      let g = 0, s = 0;
      for (const b of blobs) {
        const dx = x - b.x, dy = y - b.y;
        const c = (b.r * b.r) / (dx * dx + dy * dy + 1);
        if (b.hue) g += c; else s += c;
      }
      const v = g + s;
      const a = Math.max(0, Math.min(1, (v - 0.95) / 0.1));
      if (!a) continue;
      const k = g / v;
      const o = (j * bw + i) * 4;
      img.data[o] = sand[0] + (green[0] - sand[0]) * k;
      img.data[o + 1] = sand[1] + (green[1] - sand[1]) * k;
      img.data[o + 2] = sand[2] + (green[2] - sand[2]) * k;
      img.data[o + 3] = a * 65;
    }
  }
  bctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lavaBuffer, 0, 0, bw * scale, bh * scale);
};

// ── 5. Type field ─────────────────────────────────────────────────────────
// A grid of monospace characters whose density traces the blobs: a quiet
// nod to the designer who builds.
const RAMP = ' ·:-=+*%#';
const drawType: Draw = (ctx, w, h, blobs) => {
  const cw = 12, ch = 18;
  ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(INK, 0.06);
  for (let y = ch / 2; y < h; y += ch) {
    for (let x = cw / 2; x < w; x += cw) {
      const v = field(blobs, x, y);
      const k = Math.min(RAMP.length - 1, Math.floor(Math.max(0, v - 0.25) * 3.2));
      if (k) ctx.fillText(RAMP[k], x, y);
    }
  }
};

// ── The foot row's first item ─────────────────────────────────────────────
// The foot row's opening beat (the nav already names Ryan, so never his name). Read
// left to right, the row runs: this, then place and time, then status, then
// the work — so each one is a small opening beat in that sequence.

// The reader's own time against Portland's, from their browser's time zone.
export const YourTime = () => {
  const now = new Date();
  const pdx = new Date(now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
  const diff = Math.round((now.getTime() - pdx.getTime()) / 3600000);
  if (!diff) return <>Same as mine 👋</>;
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return <>{time}, {Math.abs(diff)} hr{Math.abs(diff) > 1 ? 's' : ''} {diff > 0 ? 'ahead' : 'behind'}</>;
};

export const LEADS: { label: React.ReactNode; value: React.ReactNode; note: string }[] = [
  { label: 'You are here', value: <>The front page 📍</>, note: 'A map’s marker: the row reads like directions, from you to Portland to the work.' },
  { label: 'Your time', value: <YourTime />, note: 'The reader’s own time, beside Portland’s. Live, from their browser; “Same as mine 👋” for anyone on Pacific time.' },
  { label: 'Forecast', value: <>Probably drizzle ☔</>, note: 'Portland humour, sitting just before “Portland, Oregon”.' },
  { label: 'Set in', value: 'Inter Tight, 400', note: 'A colophon in miniature: the line names the typeface it’s set in. For the type-minded.' },
  { label: 'Ask me about', value: 'Kerning (at your own risk)', note: 'A typography teacher’s warning label.' },
  { label: 'Designing for', value: <>Humans, mostly 🙂</>, note: 'Human-centred, said lightly; the “mostly” nods to the AI work.' },
  { label: 'Fun fact', value: <>I have a patent 📜</>, note: 'The Microsoft patent, as an aside that rewards the scan.' },
  { label: 'Recently admired', value: <>The Invite’s title design 🎬</>, note: 'A film’s titles, cleverly underdesigned to heighten its under-pressure mood.' },
  { label: 'Still learning from', value: 'Saul Bass', note: 'The title designer behind Vertigo, whose poster inspired the wedding invitation.' },
  { label: 'Available for', value: 'Projects, part-time or fractional', note: 'What Ryan’s looking for, said plainly.' },
];

export const Grain = () => <div className={styles.grain} aria-hidden="true" />;


// The five backgrounds. The home hero picks one at random on each load.
export const BACKDROPS: { id: string; name: string; note: string; backdrop: React.ReactNode }[] = [
  { id: 'soft', name: 'Soft focus', note: 'Wide, out-of-focus pools of pale green and sand drifting under a fine film grain.', backdrop: <><FieldCanvas draw={drawSoft} size={1.3} /><Grain /></> },
  { id: 'contours', name: 'Contours', note: 'The blobs as a topographic map: hairline contours that ring each shape and pull together where they meet. One green line marks the edge.', backdrop: <FieldCanvas draw={drawContours} fps={24} size={1.2} /> },
  { id: 'halftone', name: 'Halftone', note: 'A fine dot screen over the page; the dots swell where the blobs pass. A print texture, like the AmRev250 drum.', backdrop: <FieldCanvas draw={drawHalftone} fps={24} /> },
  { id: 'lava', name: 'Lava', note: 'Soft filled shapes in pale green and sand that merge and pull apart like a lava lamp.', backdrop: <><FieldCanvas draw={drawLava} fps={24} size={0.8} /><Grain /></> },
  { id: 'type', name: 'Type field', note: 'Monospace characters whose density traces the blobs: texture made of type, a nod to designing and building.', backdrop: <FieldCanvas draw={drawType} fps={20} size={1.2} /> },
];
