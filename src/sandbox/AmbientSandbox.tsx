import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { QuietIndex } from './HeroSandbox';
import { HeroOrbs } from '../components/HeroOrbs';
import { BACKDROPS, LEADS } from '../components/HeroAmbient';
import heroStyles from './HeroSandbox.module.css';
import styles from './AmbientSandbox.module.css';
import ambient from '../components/HeroAmbient.module.css';

// A sandbox for subtle background texture and ambient motion behind the
// Quiet index hero. Local only, like the hero sandbox. Same idea as the
// live hero's blobs — soft organic shapes drifting and bouncing — drawn in
// different ways. Every canvas variant renders one shared field of blobs,
// so the motion is the same and only the execution changes.

const VARIANTS = [
  { id: 'current', name: 'Current blobs', note: 'The earlier hero’s outlined blobs, for comparison.', backdrop: <div className={ambient.layer}><HeroOrbs /></div> },
  ...BACKDROPS,
];

export const AmbientSandbox = () => {
  const [params, setParams] = useSearchParams();
  const idx = Math.max(0, VARIANTS.findIndex((v) => v.id === params.get('v')));
  const [seed, setSeed] = useState(0);
  const lead = Math.min(LEADS.length - 1, Math.max(0, Number(params.get('lead')) || 0));
  const setLead = (i: number) => {
    const next = new URLSearchParams(params);
    next.set('lead', String((i + LEADS.length) % LEADS.length));
    setParams(next, { replace: true });
  };
  const go = (i: number) => {
    const next = new URLSearchParams(params);
    next.set('v', VARIANTS[(i + VARIANTS.length) % VARIANTS.length].id);
    setParams(next, { replace: true });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(idx + 1);
      if (e.key === 'ArrowLeft') go(idx - 1);
      if (e.key === 'r') setSeed((s) => s + 1);
      if (e.key === 'ArrowDown') { e.preventDefault(); setLead(lead + 1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setLead(lead - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const { name, note, backdrop } = VARIANTS[idx];
  return (
    <div className={heroStyles.stage}>
      <QuietIndex key={`${idx}-${seed}`} backdrop={backdrop} lead={[LEADS[lead].label, LEADS[lead].value]} />
      <div className={styles.leadPicker} aria-label="First item explorations">
        <div className={styles.leadNav}>
          <button onClick={() => setLead(lead - 1)} title="Previous (↑)">‹</button>
          <strong>First item {lead + 1}/{LEADS.length}</strong>
          <button onClick={() => setLead(lead + 1)} title="Next (↓)">›</button>
        </div>
        <span>{LEADS[lead].note}</span>
      </div>
      <nav className={heroStyles.switcher} aria-label="Background explorations">
        <div className={heroStyles.switchInfo}>
          <strong>{idx === 0 ? 'Current' : `${idx}. ${name}`}</strong>
          <span>{note}</span>
        </div>
        <div className={heroStyles.switchButtons}>
          {VARIANTS.map((v, i) => (
            <button key={v.id} onClick={() => go(i)} aria-current={i === idx} title={v.name}>
              {i === 0 ? '0' : i}
            </button>
          ))}
          <button onClick={() => setSeed((s) => s + 1)} title="New layout (R)">↻</button>
          <Link to="/sandbox/hero?v=index" className={heroStyles.switchCurrent}>Hero</Link>
        </div>
      </nav>
    </div>
  );
};
