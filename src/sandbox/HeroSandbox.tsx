import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import styles from './HeroSandbox.module.css';
import { QuietHeroLayout, workLinkClass } from '../components/HeroQuiet';
import { LEADS } from '../components/HeroAmbient';

// A sandbox for exploring other visual styles for the home page's first
// section. Local only: App.tsx adds its route in development and leaves it
// out of the live build. Each variant keeps the hero's message — "Hi, I'm
// Ryan and I'm a" UX, UI, Product, Graphic, Content, each struck through,
// then "Multidisciplinary designer", the line about craft, and the link to
// the work — and changes only how it looks.

const STRUCK = ['UX', 'UI', 'Product', 'Graphic', 'Content'];
const FINAL = 'Multidisciplinary';
const STATEMENT = 'I craft communications that combine beautiful design & thoughtful strategy.';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=Bricolage+Grotesque:opsz,wght@12..96,300..800&display=swap';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The role words, struck through one at a time, then the final word.
// step: 0..STRUCK.length-1 is the word being shown (then struck);
// step === STRUCK.length means "Multidisciplinary" has arrived.
const useRoleCycle = (play: number, stepMs = 650, delay = 500) => {
  const [step, setStep] = useState(reducedMotion() ? STRUCK.length : -1);
  useEffect(() => {
    if (reducedMotion()) return;
    setStep(-1);
    const timers = Array.from({ length: STRUCK.length + 1 }, (_, i) =>
      setTimeout(() => setStep(i), delay + i * stepMs)
    );
    return () => timers.forEach(clearTimeout);
  }, [play, stepMs, delay]);
  return { step, done: step >= STRUCK.length };
};

// Portland's time, for the variants with a small live clock.
const usePortlandTime = () => {
  const fmt = () =>
    new Date().toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const WorkLink = ({ className, children }: { className?: string; children?: React.ReactNode }) => (
  <Link to="/" state={{ section: 1 }} className={className}>
    {children ?? <>View my work <span aria-hidden="true">→</span></>}
  </Link>
);

// ── 1. Swiss grid ──────────────────────────────────────────────────────────
const Swiss = ({ play }: { play: number }) => {
  const { step, done } = useRoleCycle(play);
  return (
    <section className={styles.swiss}>
      <div className={styles.swissMeta}>
        <span>Ryan Medlin</span>
        <span>Designer, Portland, Oregon</span>
        <span>Brand · Editorial · Product</span>
        <WorkLink />
      </div>
      <p className={styles.swissHi}>Hi, I’m Ryan and I’m a</p>
      <ul className={styles.swissStruck}>
        {STRUCK.map((w, i) => (
          <li key={w} className={step > i ? styles.struck : step === i ? styles.on : styles.off}>{w}</li>
        ))}
      </ul>
      <h1 className={`${styles.swissFinal} ${done ? styles.in : ''}`}>{FINAL}</h1>
      <div className={styles.swissFoot}>
        <span className={styles.swissDesigner}>designer.</span>
        <p>{STATEMENT}</p>
      </div>
    </section>
  );
};

// ── 2. Editorial proof ─────────────────────────────────────────────────────
// A page of proofs: the struck words get a proofreader's red delete line,
// and "Multidisciplinary" is written in above a caret.
const Editorial = ({ play }: { play: number }) => {
  const { step, done } = useRoleCycle(play, 700);
  return (
    <section className={styles.ed}>
      <header className={styles.edMast}>
        <span>No. 01</span>
        <span className={styles.edMastTitle}>The Ryan Medlin Review</span>
        <span>Portland, Oregon</span>
      </header>
      <h1 className={styles.edLede}>
        Hi, I’m Ryan and I’m a{' '}
        <span className={styles.edRoles}>
          {STRUCK.map((w, i) => (
            <React.Fragment key={w}>
              <span className={step > i ? styles.edDeleted : step === i ? styles.edOn : styles.edOff}>{w}</span>{' '}
            </React.Fragment>
          ))}
          <span className={`${styles.edInsert} ${done ? styles.in : ''}`}>
            <span className={styles.edCaret} aria-hidden="true">‸</span>
            <em>{FINAL}</em>
          </span>
        </span>{' '}
        designer.
      </h1>
      <div className={styles.edCols}>
        <p className={styles.edDeck}>{STATEMENT}</p>
        <WorkLink className={styles.edLink}>Turn to the work <span aria-hidden="true">→</span></WorkLink>
      </div>
    </section>
  );
};

// ── 3. Terminal ────────────────────────────────────────────────────────────
const Terminal = ({ play }: { play: number }) => {
  const { step, done } = useRoleCycle(play, 420, 900);
  const [lines, setLines] = useState(reducedMotion() ? 9 : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    setLines(0);
    const at = [0, 350, 700, 3700, 4100, 4500, 4900];
    const timers = at.map((ms, i) => setTimeout(() => setLines(i + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, [play]);
  const prompt = <span className={styles.termPrompt}>ryan@portland ~ %</span>;
  return (
    <section className={styles.term}>
      <div className={styles.termWin}>
        <div className={styles.termBar}><i /><i /><i /><span>ryan — zsh — 96×24</span></div>
        <div className={styles.termBody}>
          {lines >= 1 && <p>{prompt} whoami</p>}
          {lines >= 2 && <p className={styles.termOut}>Hi, I’m Ryan</p>}
          {lines >= 3 && <p>{prompt} role --list</p>}
          {lines >= 3 && (
            <p className={styles.termOut}>
              {STRUCK.map((w, i) =>
                step >= i ? (
                  <span key={w} className={step > i ? styles.termStruck : ''}>{w} </span>
                ) : null
              )}
            </p>
          )}
          {lines >= 3 && done && (
            <p className={styles.termFinal}>→ {FINAL} designer.</p>
          )}
          {lines >= 5 && <p>{prompt} cat about.txt</p>}
          {lines >= 6 && <p className={styles.termOut}>{STATEMENT}</p>}
          {lines >= 7 && (
            <p>
              {prompt} <WorkLink className={styles.termLink}>open ./work</WorkLink>
              <span className={styles.termCursor} aria-hidden="true">▍</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

// ── 4. Kinetic ─────────────────────────────────────────────────────────────
// Struck role words run past in outline, behind the one that stuck.
const Kinetic = ({ play }: { play: number }) => {
  const { done } = useRoleCycle(play, 300, 600);
  const row = [...STRUCK, ...STRUCK, ...STRUCK];
  return (
    <section className={styles.kin}>
      <div className={styles.kinRows} aria-hidden="true">
        {[0, 1, 2, 3].map((r) => (
          <div key={r} className={`${styles.kinRow} ${r % 2 ? styles.kinRev : ''}`}>
            <div className={styles.kinTrack}>
              {[...row, ...row].map((w, i) => <span key={i}>{w}</span>)}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.kinFront}>
        <p className={styles.kinHi}>Hi, I’m Ryan and I’m a</p>
        <h1 className={`${styles.kinFinal} ${done ? styles.in : ''}`}>{FINAL}</h1>
        <p className={styles.kinDesigner}>designer.</p>
        <p className={styles.kinStatement}>{STATEMENT}</p>
        <WorkLink className={styles.kinLink} />
      </div>
      <div className={styles.grain} aria-hidden="true" />
    </section>
  );
};

// ── 5. Quiet index ─────────────────────────────────────────────────────────
// Now the home page's hero (components/HeroQuiet); shown here from the same
// source, its work link going to the home page. Also the base for the
// ambient sandbox, which passes a backdrop and a first item.
export const QuietIndex = ({ backdrop, lead }: { backdrop?: React.ReactNode; lead?: [React.ReactNode, React.ReactNode] }) => (
  <QuietHeroLayout backdrop={backdrop} lead={lead ?? [LEADS[0].label, LEADS[0].value]} work={<WorkLink className={workLinkClass} />} />
);

// ── 6. Bento ───────────────────────────────────────────────────────────────
const Bento = ({ play }: { play: number }) => {
  const { step, done } = useRoleCycle(play, 650);
  const time = usePortlandTime();
  const current = done ? FINAL : STRUCK[Math.max(step, 0)];
  return (
    <section className={styles.bento}>
      <div className={`${styles.tile} ${styles.tHi}`}>
        <span className={styles.tLabel}>Hello</span>
        <h1>Hi, I’m Ryan<br />and I’m a</h1>
      </div>
      <div className={`${styles.tile} ${styles.tRole}`}>
        <span className={styles.tLabel}>Role</span>
        <p key={current} className={`${styles.tRoleWord} ${!done && step >= 0 ? styles.tRoleStrike : ''}`}>
          {current}
        </p>
        <p className={styles.tRoleDesigner}>designer.</p>
      </div>
      <div className={`${styles.tile} ${styles.tStatement}`}>
        <span className={styles.tLabel}>Approach</span>
        <p>{STATEMENT}</p>
      </div>
      <div className={`${styles.tile} ${styles.tChips}`}>
        <span className={styles.tLabel}>Not just</span>
        <div>{STRUCK.map((w) => <s key={w}>{w}</s>)}</div>
      </div>
      <div className={`${styles.tile} ${styles.tPlace}`}>
        <span className={styles.tLabel}>Portland, Oregon</span>
        <p className={styles.tTime}>{time}</p>
      </div>
      <WorkLink className={`${styles.tile} ${styles.tWork}`}>
        <span className={styles.tLabel}>Selected work</span>
        <span className={styles.tWorkText}>View my work <span aria-hidden="true">→</span></span>
      </WorkLink>
    </section>
  );
};

const VARIANTS = [
  { id: 'swiss', name: 'Swiss grid', note: 'Oversized grotesk on a strict grid, meta row up top: the international-style look many studio sites use now.', C: Swiss },
  { id: 'editorial', name: 'Editorial proof', note: 'A magazine masthead and a proof page: the roles get a proofreader’s red delete, “Multidisciplinary” is written in above a caret.', C: Editorial },
  { id: 'terminal', name: 'Terminal', note: 'Monospace, dark, a shell session: the designer-who-codes look. The roles are listed, struck, then resolved.', C: Terminal },
  { id: 'kinetic', name: 'Kinetic', note: 'Dark and grainy, the struck roles stream past in outline behind the one that stuck. Kinetic type is the big 2025–26 trend.', C: Kinetic },
  { id: 'index', name: 'Quiet index', note: 'Small type, lots of air, no motion. A live Portland clock and the roles as an overline. Edges line up with the nav.', C: () => <QuietIndex /> },
  { id: 'bento', name: 'Bento', note: 'The message broken into tiles: greeting, role, approach, place and a work link. Friendly and product-like.', C: Bento },
];

export const HeroSandbox = () => {
  const [params, setParams] = useSearchParams();
  const idx = Math.max(0, VARIANTS.findIndex((v) => v.id === params.get('v')));
  const [play, setPlay] = useState(0);
  const go = (i: number) => {
    setParams({ v: VARIANTS[(i + VARIANTS.length) % VARIANTS.length].id }, { replace: true });
    setPlay((p) => p + 1);
  };

  useEffect(() => {
    if (document.querySelector('link[data-sandbox-fonts]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS;
    link.dataset.sandboxFonts = '';
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(idx + 1);
      if (e.key === 'ArrowLeft') go(idx - 1);
      if (e.key === 'r') setPlay((p) => p + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const { C, name, note } = VARIANTS[idx];
  return (
    <div className={styles.stage}>
      <C key={`${idx}-${play}`} play={play} />
      <nav className={styles.switcher} aria-label="Hero explorations">
        <div className={styles.switchInfo}>
          <strong>{idx + 1}. {name}</strong>
          <span>{note}</span>
        </div>
        <div className={styles.switchButtons}>
          {VARIANTS.map((v, i) => (
            <button key={v.id} onClick={() => go(i)} aria-current={i === idx} title={v.name}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => setPlay((p) => p + 1)} title="Replay (R)">↻</button>
          <Link to="/" className={styles.switchCurrent}>Current</Link>
        </div>
      </nav>
    </div>
  );
};
