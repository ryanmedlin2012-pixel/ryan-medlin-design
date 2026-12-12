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

    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // Ours, not the strip's.
      e.stopPropagation();
      start = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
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
    const move = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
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
        const dx = e.clientX - start.x;
        const speed = Math.abs(dx) / Math.max(1, e.timeStamp - start.t);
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

    // iPhone Safari doesn't reliably honour touch-action: pan-y inside a
    // strip that itself scrolls sideways: it takes the swipe for the strip,
    // cancels ours part-way, and the strip snaps back — so nothing moves. So
    // a touch that turns out mostly sideways is claimed here outright: its
    // touchmove is cancelled, which stops the browser scrolling anything,
    // while a mostly vertical one is left to scroll the page.
    let touchStart: { x: number; y: number } | null = null;
    let touchSideways: boolean | null = null;
    const touchstart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchStart = null;
        return;
      }
      touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      touchSideways = null;
    };
    const touchmove = (e: TouchEvent) => {
      if (!touchStart || e.touches.length !== 1) return;
      if (touchSideways === null) {
        const dx = Math.abs(e.touches[0].clientX - touchStart.x);
        const dy = Math.abs(e.touches[0].clientY - touchStart.y);
        if (dx < 3 && dy < 3) return;
        touchSideways = dx > dy;
      }
      if (touchSideways && e.cancelable) e.preventDefault();
    };

    el.addEventListener('touchstart', touchstart, { passive: true });
    el.addEventListener('touchmove', touchmove, { passive: false });
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click, true);
    return () => {
      el.removeEventListener('touchstart', touchstart);
      el.removeEventListener('touchmove', touchmove);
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
