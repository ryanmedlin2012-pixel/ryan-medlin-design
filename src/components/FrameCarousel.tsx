import { useEffect, useRef, useState } from 'react';
import styles from './FrameCarousel.module.css';
import { HOLD_MS } from './ImageStrip';

// A swipeable carousel of frames, as on Instagram: one frame at a time,
// dragged or swiped sideways (following the finger, then settling on the
// nearest frame), with arrows on hover, dots, and a 1/5 counter.
//
// It sits inside a strip that itself drags sideways, so it keeps its own
// gestures to itself: a press on it never reaches the strip (mouse), and on
// touch screens it only claims sideways swipes (touch-action: pan-y), so the
// page still scrolls vertically over it. A sideways trackpad swipe over it
// moves through its frames, one per swipe, and only at the first or last
// frame goes on to move the strip. The strip still scrolls from anywhere
// else, and by an ordinary (vertical) wheel, which the carousel leaves alone.

export interface Frame {
  src: string;
  alt: string;
  /** How many px it overlaps the frame before it (default 1, so neighbours
      read as one image; 0 sits flush). */
  overlap?: number;
  /** Moves the frame's image down this many px (to register it with its
      neighbour). */
  nudgeY?: number;
}

interface Props {
  frames: Frame[];
  label: string;
  /** A tap (not a drag) on a frame: open it larger. */
  onOpen?: (index: number) => void;
}

const THRESHOLD = 5; // px of movement before a press becomes a drag
const FLICK = 0.35; // px/ms: a quick flick changes frame even if short
const SHARE = 0.18; // or a drag across this share of the frame's width

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const FrameCarousel = ({ frames, label, onOpen }: Props) => {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0); // px, while dragging
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  indexRef.current = index;
  const last = frames.length - 1;

  const go = (i: number) => setIndex(Math.max(0, Math.min(last, i)));

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    let start: { x: number; y: number; t: number; id: number } | null = null;
    let moved = false;
    let claimed = false;
    // With a mouse, a press held still becomes a drag (the hand closes), as on
    // the strip: letting go then doesn't open the frame.
    let holdTimer: ReturnType<typeof setTimeout> | undefined;

    // Mouse and pen are followed by pointer events; touch by touch events
    // (below), which iPhone Safari keeps delivering for the whole swipe.
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // Ours, not the strip's.
      e.stopPropagation();
      if (e.pointerType === 'touch') return;
      start = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
      lastX = e.clientX;
      lastT = 0;
      moved = false;
      claimed = false;
      clearTimeout(holdTimer);
      if (e.pointerType === 'mouse') {
        const pointerId = e.pointerId;
        holdTimer = setTimeout(() => {
          if (!start || claimed) return;
          claimed = true;
          moved = true;
          try { el.setPointerCapture(pointerId); } catch { /* not a live pointer */ }
          setDragging(true);
        }, HOLD_MS);
      }
    };
    let lastX = 0;
    let lastT = 0;
    const move = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      lastX = e.clientX;
      lastT = e.timeStamp;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (!claimed) {
        if (Math.abs(dx) < THRESHOLD && Math.abs(dy) < THRESHOLD) return;
        // A mostly vertical gesture is the page's (a touch scroll): let it go.
        if (Math.abs(dy) > Math.abs(dx)) {
          start = null;
          return;
        }
        clearTimeout(holdTimer);
        claimed = true;
        moved = true;
        try { el.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
        setDragging(true);
      }
      e.stopPropagation();
      // Resistance past the first and last frames.
      const i = indexRef.current;
      const atEdge = (i === 0 && dx > 0) || (i === last && dx < 0);
      setOffset(atEdge ? dx * 0.3 : dx);
    };
    const up = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      clearTimeout(holdTimer);
      e.stopPropagation();
      try { if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
      if (claimed) {
        // Judged by where the pointer was last seen (a pointercancel's own
        // position can't be trusted).
        const x = e.type === 'pointercancel' ? lastX : e.clientX;
        const t = e.type === 'pointercancel' ? lastT : e.timeStamp;
        const dx = (lastT ? x : start.x) - start.x;
        const speed = Math.abs(dx) / Math.max(1, t - start.t);
        const width = el.clientWidth || 1;
        if (Math.abs(dx) > width * SHARE || speed > FLICK) setIndex((i) => Math.max(0, Math.min(last, i + (dx < 0 ? 1 : -1))));
      }
      setOffset(0);
      setDragging(false);
      start = null;
    };
    // The click that ends a drag isn't a tap.
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    // Touch: followed by touch events rather than pointer events. iPhone
    // Safari doesn't reliably honour touch-action: pan-y inside a strip that
    // itself scrolls sideways; it would take the swipe for the strip, then
    // end ours with a pointercancel whose position can read as the screen's
    // left edge, so a swipe back looked like a swipe on (nothing moved). Here
    // a touch that turns out mostly sideways is claimed outright (its
    // touchmove cancelled, so the browser scrolls nothing), followed to its
    // end, and judged by the last place the finger was seen. A mostly
    // vertical one is left alone to scroll the page.
    let touch: { x: number; y: number; t: number; dx: number; lastT: number } | null = null;
    let touchSideways: boolean | null = null;
    const touchstart = (e: TouchEvent) => {
      moved = false;
      if (e.touches.length !== 1) {
        touch = null;
        return;
      }
      const t = e.touches[0];
      touch = { x: t.clientX, y: t.clientY, t: e.timeStamp, dx: 0, lastT: e.timeStamp };
      touchSideways = null;
    };
    const touchmove = (e: TouchEvent) => {
      if (!touch || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touch.x;
      const dy = e.touches[0].clientY - touch.y;
      if (touchSideways === null) {
        if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
        touchSideways = Math.abs(dx) > Math.abs(dy);
        if (!touchSideways) {
          touch = null; // the page's to scroll
          return;
        }
        moved = true;
        setDragging(true);
      }
      if (e.cancelable) e.preventDefault();
      touch.dx = dx;
      touch.lastT = e.timeStamp;
      const i = indexRef.current;
      const atEdge = (i === 0 && dx > 0) || (i === last && dx < 0);
      setOffset(atEdge ? dx * 0.3 : dx);
    };
    const touchend = () => {
      if (!touch) return;
      if (touchSideways) {
        const { dx } = touch;
        const speed = Math.abs(dx) / Math.max(1, touch.lastT - touch.t);
        const width = el.clientWidth || 1;
        if (Math.abs(dx) > width * SHARE || speed > FLICK) {
          setIndex((i) => Math.max(0, Math.min(last, i + (dx < 0 ? 1 : -1))));
        }
        setOffset(0);
        setDragging(false);
      }
      touch = null;
      touchSideways = null;
    };

    el.addEventListener('touchstart', touchstart, { passive: true });
    el.addEventListener('touchmove', touchmove, { passive: false });
    el.addEventListener('touchend', touchend);
    el.addEventListener('touchcancel', touchend);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click, true);
    return () => {
      el.removeEventListener('touchstart', touchstart);
      el.removeEventListener('touchmove', touchmove);
      el.removeEventListener('touchend', touchend);
      el.removeEventListener('touchcancel', touchend);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click, true);
      clearTimeout(holdTimer);
    };
  }, [last]);

  // Sideways trackpad swipes: one frame per swipe. A swipe sends a burst of
  // wheel events; once one has moved a frame, the rest of its burst is kept
  // (not passed to the strip) and absorbed, so a swipe can't run past the
  // end into the strip. Short of an end, nothing reaches the strip.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    let quietUntil = 0;
    let travel = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const now = performance.now();
      if (now < quietUntil) {
        quietUntil = now + 180;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const direction = e.deltaX > 0 ? 1 : -1;
      const i = indexRef.current;
      if ((direction > 0 && i >= last) || (direction < 0 && i <= 0)) {
        travel = 0;
        return; // at an end: the strip's to scroll
      }
      e.preventDefault();
      e.stopPropagation();
      travel += e.deltaX;
      if (Math.abs(travel) < 12) return;
      travel = 0;
      quietUntil = now + 180;
      setIndex(Math.max(0, Math.min(last, i + direction)));
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [last]);

  const animate = !dragging && !reducedMotion();
  const overlapOf = (f: Frame) => f.overlap ?? 1;
  const overlapsBefore = (i: number) => frames.slice(1, i + 1).reduce((sum, f) => sum + overlapOf(f), 0);

  return (
    <div
      className={styles.carousel}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${label}, ${frames.length} frames`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          go(index + (e.key === 'ArrowRight' ? 1 : -1));
        }
      }}
    >
      <div ref={viewportRef} className={`${styles.viewport} ${dragging ? styles.grabbing : ''}`}>
        <div
          className={styles.track}
          style={{
            // Each frame overlaps the one before (1px unless set), so the
            // track moves on by a frame's width less those overlaps.
            transform: `translateX(calc(${-index * 100}% + ${overlapsBefore(index) + offset}px))`,
            transition: animate ? undefined : 'none',
          }}
        >
          {frames.map((f, i) => (
            <div
              key={f.src}
              className={styles.slide}
              style={{
                ...(i > 0 && overlapOf(f) ? { marginLeft: -overlapOf(f) } : {}),
                ...(f.nudgeY ? { transform: `translateY(${f.nudgeY}px)` } : {}),
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${frames.length}`}
              aria-hidden={i !== index}
            >
              {onOpen ? (
                <button
                  type="button"
                  className={styles.open}
                  tabIndex={i === index ? 0 : -1}
                  aria-haspopup="dialog"
                  aria-label={`Frame ${i + 1} of ${frames.length}: view larger`}
                  onClick={() => onOpen(i)}
                >
                  <img src={f.src} alt={f.alt} draggable={false} className={styles.image} />
                </button>
              ) : (
                <img src={f.src} alt={f.alt} draggable={false} className={styles.image} />
              )}
            </div>
          ))}
        </div>
      </div>

      <span className={styles.counter} aria-hidden="true">
        {index + 1}/{frames.length}
      </span>

      {index > 0 && (
        <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Previous frame" onClick={() => go(index - 1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
        </button>
      )}
      {index < last && (
        <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Next frame" onClick={() => go(index + 1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
        </button>
      )}

      <div className={styles.dots} aria-hidden="true">
        {frames.map((f, i) => (
          <span key={f.src} className={i === index ? styles.dotOn : styles.dot} />
        ))}
      </div>

      {/* For screen readers: which frame is showing. */}
      <span className={styles.srOnly} aria-live="polite">
        Frame {index + 1} of {frames.length}
      </span>
    </div>
  );
};
