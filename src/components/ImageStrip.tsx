import type { ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import styles from './ImageStrip.module.css';
import { FrameCarousel } from './FrameCarousel';
import type { Frame } from './FrameCarousel';

// The open hand the pointer turns into over draggable screens.
const HandIcon = () => (
  <svg className={styles.dragHintHand} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
    <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </svg>
);
import { ImageLightbox } from './ImageLightbox';
import { readRestored, saveRestorable } from '../hooks/restore';

export interface StripImage {
  /** Leave out to show a 16:9 placeholder until the real image is ready. */
  src?: string;
  alt: string;
  /** Short name shown in the nav, e.g. "Choose players". */
  label: string;
  /** A larger or fuller version for the lightbox — e.g. the whole of a
      tall web page whose top alone (in `src`) shows in the strip. */
  fullSrc?: string;
  /** Short paragraph shown under the screen. */
  caption?: string;
  /** Its shape, width ÷ height (default 16 / 9): e.g. 3 / 4 for a portrait
      piece. A strip can mix shapes; each item sizes to the strip's height. */
  aspect?: number;
  /** Several images sharing this place in the strip, stacked one above the
      other with a gap (in place of `src`). Each opens on its own; `aspect`
      is then the shape of the whole stack. */
  stack?: StripImage[];
  /** How a stack is arranged: 'column' (default), one above the other; or
      'feature', four images — a large one on the left, a wide one top right,
      and two side by side beneath it. */
  stackLayout?: 'column' | 'feature';
  /** A swipeable carousel of frames, as on Instagram, shown one at a time
      in place of `src` (which stays the first frame), with a key above it
      saying how to move through them. */
  frames?: Frame[];
  /** Coded content in place of an image (`src`), in a frame of `aspect`:
      e.g. a typeset card. It scales with the frame (see .frameContent). */
  content?: ReactNode;
  /** The coded content can be used (e.g. a working form), so it isn't
      announced as a single image, and pressing on its controls doesn't
      drag the strip. */
  interactive?: boolean;
  /** Always the strip's full height, however narrow the window: a wide
      piece isn't scaled down to fit the strip's width (it runs past the
      window edge instead, and scrolls in). */
  keepHeight?: boolean;
}

const DEFAULT_ASPECT = 16 / 9;

// How long a mouse press is held before it becomes a drag (the hand closes)
// rather than a click: a held press never opens or picks anything.
export const HOLD_MS = 250;

// ─── Shared state ─────────────────────────────────────────────────────────────
// The strip lives in a panel's image column and its nav lives in the text
// column, so they meet through a small store keyed by the strip's id.

interface StripState {
  active: number;
  scroller: HTMLDivElement | null;
}

const strips = new Map<string, StripState>();
const listeners = new Map<string, Set<() => void>>();

const getStrip = (id: string): StripState => {
  let strip = strips.get(id);
  if (!strip) {
    strip = { active: 0, scroller: null };
    strips.set(id, strip);
  }
  return strip;
};

const notify = (id: string) => listeners.get(id)?.forEach((listener) => listener());

const setActive = (id: string, active: number) => {
  const strip = getStrip(id);
  if (strip.active === active) return;
  strips.set(id, { ...strip, active });
  notify(id);
};

const useStripActive = (id: string) =>
  useSyncExternalStore(
    (listener) => {
      if (!listeners.has(id)) listeners.set(id, new Set());
      listeners.get(id)!.add(listener);
      return () => listeners.get(id)!.delete(listener);
    },
    () => getStrip(id).active,
  );

// Gliding from one image to another: an eased animation of the strip's
// scroll position (smoother and more even than the browser's own smooth
// scroll), with scroll snapping paused while it runs so the two can't fight.
// A new glide takes over from one still running, from wherever it's got to.
const GLIDE_MS = 560;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const glides = new WeakMap<HTMLElement, { frame: number; target: number }>();

const glideTo = (scroller: HTMLDivElement, left: number) => {
  const max = scroller.scrollWidth - scroller.clientWidth;
  const target = Math.max(0, Math.min(left, max));
  const running = glides.get(scroller);
  if (running) cancelAnimationFrame(running.frame);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    scroller.scrollLeft = target;
    glides.delete(scroller);
    return;
  }
  const from = scroller.scrollLeft;
  const start = performance.now();
  scroller.style.scrollSnapType = 'none';
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / GLIDE_MS);
    scroller.scrollLeft = from + (target - from) * easeInOut(t);
    if (t < 1) {
      glides.set(scroller, { frame: requestAnimationFrame(step), target });
    } else {
      glides.delete(scroller);
      scroller.style.scrollSnapType = '';
    }
  };
  glides.set(scroller, { frame: requestAnimationFrame(step), target });
};

/** Where the strip is heading: a running glide's target, or where it is. */
const headingTo = (scroller: HTMLDivElement) => glides.get(scroller)?.target ?? scroller.scrollLeft;

/** The image nearest a scroll position (by its left edge). */
const nearestIndex = (scroller: HTMLDivElement, left: number) => {
  const items = Array.from(scroller.children) as HTMLElement[];
  let nearest = 0;
  items.forEach((item, i) => {
    if (Math.abs(item.offsetLeft - left) < Math.abs(items[nearest].offsetLeft - left)) nearest = i;
  });
  return nearest;
};

const scrollToIndex = (id: string, index: number) => {
  const scroller = getStrip(id).scroller;
  const item = scroller?.children[index] as HTMLElement | undefined;
  if (!scroller || !item) return;
  glideTo(scroller, item.offsetLeft);
  setActive(id, index);
};

/** One image along, from wherever the strip is heading. */
const step = (id: string, direction: 1 | -1) => {
  const scroller = getStrip(id).scroller;
  if (!scroller) return;
  const count = scroller.children.length;
  const current = nearestIndex(scroller, headingTo(scroller));
  scrollToIndex(id, Math.max(0, Math.min(current + direction, count - 1)));
};

/** For the page around a strip: one screen on (or back) if there is one,
    returning whether it moved. At the first or last screen it doesn't, and
    the page can move on instead — as the home page's carousel does. */
export const stepStrip = (id: string, direction: number): boolean => {
  const strip = getStrip(id);
  const count = strip.scroller?.children.length ?? 0;
  const next = strip.active + Math.sign(direction);
  if (!strip.scroller || next < 0 || next > count - 1) return false;
  scrollToIndex(id, next);
  return true;
};

// ─── Right column: the scrolling strip ────────────────────────────────────────

export const ImageStrip = ({
  id,
  images,
  wheelScrolls = false,
  outlined = false,
  lightbox = false,
  flowArrows = false,
  uniformWidth = false,
}: {
  id: string;
  images: StripImage[];
  /** Let an ordinary (vertical) mouse wheel over the strip scroll it
      sideways — for a gallery's strip, where it's the main way through. (A
      case study's strip is stepped by its panel instead; see stepStrip.) */
  wheelScrolls?: boolean;
  /** A fine grey edge round each image — for printed pieces, whose own
      edges (often white or pale) would otherwise melt into the page. */
  outlined?: boolean;
  /** Open each image, larger and zoomable, with its caption, when clicked. */
  lightbox?: boolean;
  /** Arrows between the screens, for a flow that runs left to right. */
  flowArrows?: boolean;
  /** Give every screen the same box — the shape of the shortest — rather
      than sizing each to the strip's height. A longer screen shows from the
      bottom up: in a chat that's where each step's new content lands. */
  uniformWidth?: boolean;
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const widthAspect = uniformWidth
    ? Math.max(...images.map((image) => image.aspect ?? DEFAULT_ASPECT))
    : null;
  // The image open in the lightbox, if any.
  const [openImage, setOpenImage] = useState<StripImage | null>(null);

  // One image: a button that opens it (with the lightbox), or the image alone,
  // or a placeholder of its shape.
  const renderPiece = (image: StripImage) =>
    image.src && lightbox ? (
      // A click on a piece in view opens it; on one peeking in from the
      // right, it slides it into place first (the figure's own click). From
      // the keyboard (no pointer), it always opens.
      <button
        type="button"
        className={styles.openButton}
        aria-haspopup="dialog"
        aria-label={`${image.label}: view larger`}
        onClick={(e) => {
          const cropped = e.currentTarget.closest('[data-cropped]');
          if (cropped && e.detail !== 0) return;
          setOpenImage(image);
        }}
      >
        <img src={image.src} alt={image.alt} className={styles.image} draggable={false} />
      </button>
    ) : image.src ? (
      <img src={image.src} alt={image.alt} className={styles.image} draggable={false} />
    ) : (
      <div className={styles.placeholder} role="img" aria-label={image.alt}>
        <span>{image.label}</span>
      </div>
    );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !wheelScrolls) return;
    // Each wheel movement glides one image along. A wheel sends a burst of
    // events per notch (a trackpad, many more per swipe), so after a glide
    // starts, the rest of that burst is absorbed rather than skipping on.
    let quietUntil = 0;
    const handleWheel = (e: WheelEvent) => {
      // Sideways gestures (trackpads) already scroll it.
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = scroller.scrollWidth - scroller.clientWidth;
      const at = headingTo(scroller);
      const atStart = at <= 0 && e.deltaY < 0;
      const atEnd = at >= max - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      // (Kept from the page, which would otherwise take the wheel to move
      // between sections.)
      e.stopPropagation();
      const now = performance.now();
      if (now < quietUntil) {
        quietUntil = now + 180;
        return;
      }
      quietUntil = now + 180;
      step(id, e.deltaY > 0 ? 1 : -1);
    };
    scroller.addEventListener('wheel', handleWheel, { passive: false });
    return () => scroller.removeEventListener('wheel', handleWheel);
  }, [wheelScrolls, id]);

  // Press and drag with a mouse to move the strip (touch already swipes).
  // It follows the pointer while pressed; on release it glides to the nearest
  // screen — or, after a deliberate drag that hasn't passed halfway, one on in
  // the direction dragged. A drag starts past a few pixels, or once the press
  // is held (the hand closes, ready to drag), so a quick click still opens an
  // image, and the click that ends a drag or a hold is swallowed.
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const THRESHOLD = 5;
    const NUDGE = 40;
    let start: { x: number; left: number; index: number; pointerId: number } | null = null;
    let didDrag = false;
    let held = false;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let swallowClick = false;

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      // A working control inside a coded frame keeps its own clicks. (The
      // images are buttons too, that open larger: those still drag.)
      const target = e.target as Element;
      if (target.closest(`select, input, textarea, label, .${styles.frameContent} button`)) return;
      if (scroller.scrollWidth <= scroller.clientWidth + 1) return;
      const running = glides.get(scroller);
      if (running) {
        cancelAnimationFrame(running.frame);
        glides.delete(scroller);
      }
      start = {
        x: e.clientX,
        left: scroller.scrollLeft,
        index: nearestIndex(scroller, scroller.scrollLeft),
        pointerId: e.pointerId,
      };
      didDrag = false;
      held = false;
      swallowClick = false;
      clearTimeout(holdTimer);
      const pointerId = e.pointerId;
      holdTimer = setTimeout(() => {
        if (!start || didDrag) return;
        held = true;
        scroller.setPointerCapture(pointerId);
        scroller.style.scrollSnapType = 'none';
        setDragging(true);
      }, HOLD_MS);
    };
    const handleMove = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.pointerId) return;
      const dx = e.clientX - start.x;
      if (!didDrag) {
        if (!held && Math.abs(dx) < THRESHOLD) return;
        didDrag = true;
        clearTimeout(holdTimer);
        if (!scroller.hasPointerCapture(e.pointerId)) scroller.setPointerCapture(e.pointerId);
        scroller.style.scrollSnapType = 'none';
        setDragging(true);
      }
      scroller.scrollLeft = start.left - dx;
    };
    const handleUp = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.pointerId) return;
      clearTimeout(holdTimer);
      if (scroller.hasPointerCapture(e.pointerId)) scroller.releasePointerCapture(e.pointerId);
      swallowClick = didDrag || held;
      if (!didDrag && held) {
        // Held but not moved: let go where it was.
        scroller.style.scrollSnapType = '';
        setDragging(false);
      }
      if (didDrag) {
        const dx = e.clientX - start.x;
        const count = scroller.children.length;
        let index = nearestIndex(scroller, scroller.scrollLeft);
        if (index === start.index && Math.abs(dx) > NUDGE) index += dx < 0 ? 1 : -1;
        scrollToIndex(id, Math.max(0, Math.min(index, count - 1)));
        setDragging(false);
      }
      start = null;
      didDrag = false;
      held = false;
    };
    const handleClick = (e: MouseEvent) => {
      if (!swallowClick) return;
      swallowClick = false;
      e.preventDefault();
      e.stopPropagation();
    };

    scroller.addEventListener('pointerdown', handleDown);
    scroller.addEventListener('pointermove', handleMove);
    scroller.addEventListener('pointerup', handleUp);
    scroller.addEventListener('pointercancel', handleUp);
    scroller.addEventListener('click', handleClick, true);
    return () => {
      scroller.removeEventListener('pointerdown', handleDown);
      scroller.removeEventListener('pointermove', handleMove);
      scroller.removeEventListener('pointerup', handleUp);
      scroller.removeEventListener('pointercancel', handleUp);
      scroller.removeEventListener('click', handleClick, true);
      clearTimeout(holdTimer);
    };
  }, [id]);

  // Left and right arrow keys glide one image along (the strip has focus; it
  // owns its arrow keys — see data-own-arrow-keys).
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      step(id, e.key === 'ArrowRight' ? 1 : -1);
    };
    scroller.addEventListener('keydown', handleKey);
    return () => scroller.removeEventListener('keydown', handleKey);
  }, [id]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const strip = getStrip(id);
    strips.set(id, { ...strip, scroller });
    const items = () => Array.from(scroller.children) as HTMLElement[];

    // Where the strip is, saved as the screen nearest its left edge plus how
    // far into that screen it's scrolled (as a fraction of the screen's
    // width), so a refresh at a different window size still lands on the
    // same spot. A fresh visit starts at the first screen — and resets the
    // shared active step, which otherwise outlives the strip between pages.
    const storageKey = `strip:${id}`;
    const saved = readRestored<{ index: number; fraction: number }>(storageKey);
    const restore = () => {
      const list = items();
      if (!saved || !list.length) return;
      const index = Math.max(0, Math.min(saved.index, list.length - 1));
      const item = list[index];
      scroller.scrollLeft = item.offsetLeft + saved.fraction * item.offsetWidth;
    };
    if (saved) {
      restore();
      setActive(id, Math.max(0, Math.min(saved.index, items().length - 1)));
    } else {
      setActive(id, 0);
    }
    // The layout can still settle for a frame (strip width, fonts), so apply
    // the restored position once more after it has.
    const restoreFrame = saved ? requestAnimationFrame(restore) : 0;

    // Keep the nav in step when the strip is scrolled directly (trackpad,
    // touch, scrollbar): once scrolling settles, the active image is the one
    // nearest the left edge. Waiting for it to settle stops the nav flickering
    // through every step during a smooth scroll.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handleScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const list = items();
        const atEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2;
        let nearest = list.length - 1;
        if (!atEnd) {
          let nearestDistance = Infinity;
          list.forEach((item, i) => {
            const distance = Math.abs(item.offsetLeft - scroller.scrollLeft);
            if (distance < nearestDistance) {
              nearest = i;
              nearestDistance = distance;
            }
          });
        }
        setActive(id, nearest);
        const item = list[nearest];
        if (item) {
          saveRestorable(storageKey, {
            index: nearest,
            fraction: (scroller.scrollLeft - item.offsetLeft) / item.offsetWidth,
          });
        }
      }, 100);
    };
    scroller.addEventListener('scroll', handleScroll, { passive: true });

    // Mark screens the strip's right edge cuts off (the strip runs to the
    // window edge, so this is the browser cropping them) so CSS can dim them.
    // Judged by its horizontal edges, checked on every scroll frame and
    // resize — not by how much of a screen shows, which a screen taller than
    // the strip (a long caption) never reaches: cut off on the right, and
    // starting in the strip's right half. (A screen wider than the strip —
    // keepHeight — is always cut off on the right; while it's the one in
    // view, starting at or left of the strip's start, it isn't dimmed.)
    let cropFrame = 0;
    const markCropped = () => {
      cropFrame = 0;
      const { left, right } = scroller.getBoundingClientRect();
      const middle = (left + right) / 2;
      const list = items();
      items().forEach((item) => {
        const rect = item.getBoundingClientRect();
        item.toggleAttribute('data-cropped', rect.right > right + 1 && rect.left > middle);
      });
      // Does every screen fit in view at once? Then none is cut off, and the
      // fade on the right edge (for a screen peeking in) is left off. (The
      // space after the last one, there so it can scroll to the start,
      // doesn't count.)
      const last = list[list.length - 1];
      const fits = !!last && last.offsetLeft + last.offsetWidth <= scroller.clientWidth + 1;
      scroller.toggleAttribute('data-fits', fits);
    };
    const queueMarkCropped = () => {
      if (!cropFrame) cropFrame = requestAnimationFrame(markCropped);
    };
    markCropped();
    scroller.addEventListener('scroll', queueMarkCropped, { passive: true });
    const cropObserver = new ResizeObserver(queueMarkCropped);
    cropObserver.observe(scroller);

    return () => {
      cancelAnimationFrame(restoreFrame);
      scroller.removeEventListener('scroll', handleScroll);
      cropObserver.disconnect();
      scroller.removeEventListener('scroll', queueMarkCropped);
      cancelAnimationFrame(cropFrame);
      clearTimeout(timer);
      strips.set(id, { ...getStrip(id), scroller: null });
    };
  }, [id]);

  return (
    <>
      <div
        ref={scrollerRef}
        id={`strip-${id}`}
        className={`${styles.strip} ${dragging ? styles.stripDragging : ''}`}
        // The last item's shape sizes the space after it (so it can scroll to
        // where the first one sits).
        style={
          {
            '--last-aspect': widthAspect ?? images[images.length - 1]?.aspect ?? DEFAULT_ASPECT,
          } as React.CSSProperties
        }
        tabIndex={0}
        data-own-arrow-keys
        data-outlined={outlined || undefined}
        data-flow-arrows={flowArrows || undefined}
        data-has-carousel={images.some((image) => image.frames) || undefined}
        data-uniform-width={uniformWidth || undefined}
        role="region"
        aria-label={
          lightbox ? 'Work, scroll sideways to see more' : 'Screens, scroll sideways to see more'
        }
      >
        {images.map((image, i) => (
          // A screen peeking in from the right (marked data-cropped) slides into
          // place when clicked, the same as choosing its step in the nav.
          // Keyboard users have the nav's buttons for this.
          <figure
            key={i}
            className={styles.item}
            data-keep-height={image.keepHeight || undefined}
            data-carousel={image.frames ? true : undefined}
            style={
              {
                '--aspect': image.aspect ?? DEFAULT_ASPECT,
                ...(widthAspect ? { '--width-aspect': widthAspect } : {}),
              } as React.CSSProperties
            }
            onClick={(e) => {
              if (e.currentTarget.hasAttribute('data-cropped')) scrollToIndex(id, i);
            }}
          >
            {image.content ? (
              <div className={styles.frameWrap}>
                <div
                  className={`${styles.frame} ${styles.frameContent}`}
                  role={image.interactive ? 'group' : 'img'}
                  aria-label={image.alt}
                >
                  {image.content}
                </div>
              </div>
            ) : image.frames ? (
              <>
                {/* The key: how to move through the frames. */}
                <p className={styles.swipeKey}>
                  <HandIcon />
                  <span className={styles.dragHintMouse}>Drag, or use the arrows, to see all {image.frames.length} frames</span>
                  <span className={styles.dragHintTouch}>Swipe to see all {image.frames.length} frames</span>
                </p>
                <div className={styles.frameWrap}>
                  <div className={styles.frame}>
                    <FrameCarousel
                      frames={image.frames}
                      label={image.label}
                      onOpen={
                        lightbox
                          ? (f) => setOpenImage({ ...image, src: image.frames![f].src, fullSrc: undefined, alt: image.frames![f].alt })
                          : undefined
                      }
                    />
                  </div>
                </div>
              </>
            ) : image.stack ? (
              <div
                className={`${styles.frame} ${styles.frameStack} ${
                  image.stackLayout === 'feature' ? styles.frameFeature : ''
                }`}
              >
                {image.stack.map((piece, j) => (
                  <div key={j} className={styles.stackCell}>
                    {renderPiece(piece)}
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.frameWrap}>
                <div className={styles.frame}>{renderPiece(image)}</div>
                {flowArrows && i < images.length - 1 && (
                  // (Decorative: the order is in the step nav and each screen's text.)
                  <span className={styles.flowArrow} aria-hidden="true">
                    <svg
                      className={styles.flowArrowLine}
                      preserveAspectRatio="none"
                      viewBox="0 0 100 12"
                    >
                      <path d="M0 6H99" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <svg className={styles.flowArrowHead} viewBox="0 0 8 12">
                      <path d="M1.5 1.5L6.5 6L1.5 10.5" />
                    </svg>
                  </span>
                )}
              </div>
            )}
            {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>
      {openImage?.src && (
        <ImageLightbox
          src={openImage.fullSrc ?? openImage.src}
          alt={openImage.alt}
          caption={openImage.caption}
          noun="image"
          framed={outlined}
          onClose={() => setOpenImage(null)}
        />
      )}
    </>
  );
};

// ─── Left column: the nav that drives the strip ───────────────────────────────

export const ImageStripNav = ({
  id,
  images,
  matchScreens = false,
  dragHint = false,
}: {
  id: string;
  images: StripImage[];
  /** Size each step to the screen below it, with the strip's own gap between
      them, and scroll the two together: every step stays over its screen. */
  matchScreens?: boolean;
  /** A small key above the steps saying how to move the screens: press and
      drag with a mouse (the hand the cursor turns into), or swipe by touch. */
  dragHint?: boolean;
}) => {
  const active = useStripActive(id);
  const goTo = useCallback((index: number) => scrollToIndex(id, index), [id]);
  const stepsRef = useRef<HTMLDivElement>(null);
  const navStorageKey = `stripNav:${id}`;
  // While a refresh is putting the steps row back where it was, don't let
  // the follow-the-active-step behaviour below move it somewhere else.
  const holdFollowUntilRef = useRef(0);

  // Save and restore how far the steps row is scrolled (it only scrolls
  // when it overflows, on narrow screens).
  useEffect(() => {
    const steps = stepsRef.current;
    // (Matched to the screens, the row simply goes where the strip is.)
    if (!steps || matchScreens) return;
    const saved = readRestored<number>(navStorageKey);
    // A saved 0 means "not scrolled": nothing to put back, so let the row
    // bring the active step into view as usual.
    if (typeof saved === 'number' && saved > 0) {
      holdFollowUntilRef.current = performance.now() + 1000;
      steps.scrollLeft = saved;
      requestAnimationFrame(() => {
        steps.scrollLeft = saved;
      });
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handleScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => saveRestorable(navStorageKey, Math.round(steps.scrollLeft)), 150);
    };
    steps.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      steps.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [navStorageKey, matchScreens]);

  // When the steps overflow, the row follows the strip: the active step
  // slides to the row's left edge, over the screen in first place below it
  // (as far as the row can scroll). Scrolls only the steps row, never the
  // page.
  useEffect(() => {
    if (matchScreens || performance.now() < holdFollowUntilRef.current) return;
    const steps = stepsRef.current;
    const step = steps?.children[active] as HTMLElement | undefined;
    if (!steps || !step || steps.scrollWidth <= steps.clientWidth) return;
    const left = step.offsetLeft;
    if (Math.abs(left - steps.scrollLeft) < 1) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    steps.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [active, matchScreens]);

  // Matched to the screens: each step as wide as its screen, the strip's gap
  // between them, and the two rows scrolled as one — the strip leads when it
  // moves (drag, glide, keys, trackpad) and the steps row when it's dragged
  // or swiped itself, after which the strip settles on the nearest screen.
  const [screenWidths, setScreenWidths] = useState<number[] | null>(null);
  const [screenGap, setScreenGap] = useState<number | null>(null);
  useEffect(() => {
    if (!matchScreens) return;
    let frame = 0;
    let detach = () => {};
    const attach = () => {
      const scroller = document.getElementById(`strip-${id}`) as HTMLDivElement | null;
      const steps = stepsRef.current;
      if (!scroller || !steps) {
        frame = requestAnimationFrame(attach);
        return;
      }
      const measure = () => {
        const items = Array.from(scroller.children) as HTMLElement[];
        setScreenWidths(items.map((item) => item.getBoundingClientRect().width));
        setScreenGap(parseFloat(getComputedStyle(scroller).columnGap) || 0);
        // As wide as the strip, out to the window edge, so the two rows end
        // (and fade) together.
        steps.style.width = `${scroller.getBoundingClientRect().width}px`;
      };
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(scroller);
      Array.from(scroller.children).forEach((item) => observer.observe(item));

      let lead: 'strip' | 'steps' | null = null;
      let timer: ReturnType<typeof setTimeout> | undefined;
      // Where a move of the steps began: the strip settles on the nearest
      // screen, or — after a deliberate move that hasn't passed halfway — one
      // on in the direction moved, as the strip does when it's dragged.
      let from: { left: number; index: number } | null = null;
      const NUDGE = 40;
      const settle = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (lead === 'steps') {
            // Decided before snapping returns (the glide restores it when it
            // lands): turned back on first, it would pull the strip straight
            // to the nearest screen, and a short move would never count.
            const count = scroller.children.length;
            let index = nearestIndex(scroller, scroller.scrollLeft);
            const moved = from ? scroller.scrollLeft - from.left : 0;
            if (from && index === from.index && Math.abs(moved) > NUDGE) index += moved > 0 ? 1 : -1;
            scrollToIndex(id, Math.max(0, Math.min(index, count - 1)));
          }
          lead = null;
          from = null;
        }, 140);
      };
      const fromStrip = () => {
        if (lead === 'steps') return;
        lead = 'strip';
        steps.scrollLeft = scroller.scrollLeft;
        settle();
      };
      const fromSteps = () => {
        if (lead === 'strip') return;
        if (lead !== 'steps') {
          from = { left: scroller.scrollLeft, index: nearestIndex(scroller, scroller.scrollLeft) };
        }
        lead = 'steps';
        scroller.style.scrollSnapType = 'none';
        scroller.scrollLeft = steps.scrollLeft;
        settle();
      };
      steps.scrollLeft = scroller.scrollLeft;
      requestAnimationFrame(() => {
        steps.scrollLeft = scroller.scrollLeft;
      });
      scroller.addEventListener('scroll', fromStrip, { passive: true });
      steps.addEventListener('scroll', fromSteps, { passive: true });
      detach = () => {
        observer.disconnect();
        clearTimeout(timer);
        scroller.removeEventListener('scroll', fromStrip);
        steps.removeEventListener('scroll', fromSteps);
      };
    };
    attach();
    return () => {
      cancelAnimationFrame(frame);
      detach();
    };
  }, [id, matchScreens]);

  // Mouse drag-to-scroll for when the steps overflow in a narrow desktop
  // window (touch already swipes natively). A drag only starts past a few
  // pixels, so ordinary clicks still pick a step; the click that ends a drag
  // is swallowed so letting go doesn't also jump the strip.
  const [overflowing, setOverflowing] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const steps = stepsRef.current;
    if (!steps) return;
    const measure = () => {
      // Room after the last step when the row overflows, so even the last
      // one can scroll to the row's left edge (over the first screen). The
      // row's own end is measured without it, then the room is sized so the
      // furthest scroll lands exactly on the last step. Steps matched to the
      // screens always get it, as the strip always has room after its last
      // screen: when every screen fits and the strip still scrolls the last
      // one to the start, its step goes with it.
      steps.style.setProperty('--nav-tail', '0px');
      const last = steps.lastElementChild as HTMLElement | null;
      const overflows = steps.scrollWidth > steps.clientWidth + 1;
      setOverflowing(overflows);
      if ((overflows || matchScreens) && last) {
        // Sized in two passes: a guess, then corrected by what it actually
        // allows (a row that didn't overflow measures no further than its
        // box, so a single sum comes out short).
        let tail = Math.max(0, last.offsetLeft - (steps.scrollWidth - steps.clientWidth));
        steps.style.setProperty('--nav-tail', `${tail}px`);
        tail = Math.max(0, tail + last.offsetLeft - (steps.scrollWidth - steps.clientWidth));
        steps.style.setProperty('--nav-tail', `${tail}px`);
      }
      // Steps matched to the screens line up with the strip again now that
      // they're sized: a strip restored to a later screen (on a reload, or
      // as the layout rebuilds) got there before the steps could follow, and
      // they'd otherwise stop short.
      if (matchScreens) {
        const scroller = document.getElementById(`strip-${id}`);
        if (scroller && Math.abs(steps.scrollLeft - scroller.scrollLeft) > 1) {
          steps.scrollLeft = scroller.scrollLeft;
        }
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(steps);
    return () => observer.disconnect();
  }, [screenWidths, screenGap, matchScreens, id]);

  useEffect(() => {
    const steps = stepsRef.current;
    if (!steps) return;
    // As on the strip: a drag starts past a few pixels or once the press is
    // held, so a quick click picks a step and a hold never does.
    const DRAG_THRESHOLD = 5;
    let start: { x: number; scrollLeft: number; pointerId: number } | null = null;
    let didDrag = false;
    let held = false;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let swallowClick = false;

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (steps.scrollWidth <= steps.clientWidth + 1) return;
      start = {
        x: e.clientX,
        scrollLeft: steps.scrollLeft,
        pointerId: e.pointerId,
      };
      didDrag = false;
      held = false;
      swallowClick = false;
      clearTimeout(holdTimer);
      const pointerId = e.pointerId;
      holdTimer = setTimeout(() => {
        if (!start || didDrag) return;
        held = true;
        steps.setPointerCapture(pointerId);
        setDragging(true);
      }, HOLD_MS);
    };
    const handleMove = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.pointerId) return;
      const dx = e.clientX - start.x;
      if (!didDrag) {
        if (!held && Math.abs(dx) < DRAG_THRESHOLD) return;
        didDrag = true;
        clearTimeout(holdTimer);
        if (!steps.hasPointerCapture(e.pointerId)) steps.setPointerCapture(e.pointerId);
        setDragging(true);
      }
      steps.scrollLeft = start.scrollLeft - dx;
    };
    const handleUp = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.pointerId) return;
      clearTimeout(holdTimer);
      if (steps.hasPointerCapture(e.pointerId)) steps.releasePointerCapture(e.pointerId);
      swallowClick = didDrag || held;
      start = null;
      didDrag = false;
      held = false;
      setDragging(false);
    };
    const handleClick = (e: MouseEvent) => {
      if (!swallowClick) return;
      swallowClick = false;
      e.preventDefault();
      e.stopPropagation();
    };

    steps.addEventListener('pointerdown', handleDown);
    steps.addEventListener('pointermove', handleMove);
    steps.addEventListener('pointerup', handleUp);
    steps.addEventListener('pointercancel', handleUp);
    steps.addEventListener('click', handleClick, true);
    return () => {
      steps.removeEventListener('pointerdown', handleDown);
      steps.removeEventListener('pointermove', handleMove);
      steps.removeEventListener('pointerup', handleUp);
      steps.removeEventListener('pointercancel', handleUp);
      steps.removeEventListener('click', handleClick, true);
      clearTimeout(holdTimer);
    };
  }, []);

  const stepsClass = [
    styles.navSteps,
    overflowing ? styles.navStepsDraggable : '',
    dragging ? styles.navStepsDragging : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.nav} data-strip-nav>
      {dragHint && (
        <div className={styles.dragHint}>
          <HandIcon />
          <span className={styles.dragHintMouse}>
            Press and hold, then drag the screens left or right to see the rest
          </span>
          <span className={styles.dragHintTouch}>
            Swipe the screens left or right to see the rest
          </span>
        </div>
      )}
      <div
        ref={stepsRef}
        className={`${stepsClass} ${matchScreens ? styles.navStepsMatched : ''}`}
        style={screenGap !== null ? { gap: screenGap } : undefined}
        role="group"
        aria-label="Choose a screen"
      >
        {images.map((image, i) => (
          <button
            key={i}
            type="button"
            className={`${styles.navStep} ${i === active ? styles.navStepActive : ''}`}
            onClick={() => goTo(i)}
            aria-current={i === active ? 'step' : undefined}
            aria-controls={`strip-${id}`}
            style={screenWidths?.[i] ? { width: screenWidths[i] } : undefined}
          >
            <span className={styles.navNumber}>{i + 1}</span>
            <span className={styles.navLabel} data-text={image.label}>
              {image.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
