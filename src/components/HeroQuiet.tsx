import React, { useEffect, useState } from 'react';
import styles from './HeroQuiet.module.css';
import { useLayout } from '../context/LayoutContext';
import { BACKDROPS, LEADS } from './HeroAmbient';

// The home page's first section: small type and a lot of air. An overline
// of the disciplines, then "Hi, I’m Ryan and I’m a multidisciplinary
// designer." with the line about craft below it in grey. At the foot, one
// row of four equal columns from the nav name's left edge to the right edge,
// each item at a fixed x, first lines on one baseline: an opening beat,
// Portland and its live time, what Ryan's doing now, and the link to the work.
//
// Behind it, one of five faint ambient backgrounds (HeroAmbient), and the
// row's opening beat one of eight — both picked at random on each load.

const ROLES = ['UX', 'UI', 'Product', 'Graphic', 'Content', 'Agentic'];

// Chosen once per page load (not per mount, so a layout change — the window
// resized to phone width, say — doesn't reshuffle them).
const pick = <T,>(options: T[]) => options[Math.floor(Math.random() * options.length)];
const LOAD = { backdrop: pick(BACKDROPS), lead: pick(LEADS) };

// Portland's time, refreshed every 15 seconds.
export const usePortlandTime = () => {
  const fmt = () =>
    new Date().toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

interface QuietHeroProps {
  backdrop?: React.ReactNode;
  /** The foot row's first item: label, then the grey line under it. */
  lead: [React.ReactNode, React.ReactNode];
  /** The link to the work. By default, the home page's next section. */
  work?: React.ReactNode;
}

export const QuietHeroLayout = ({ backdrop, lead, work }: QuietHeroProps) => {
  const time = usePortlandTime();
  return (
    <section id="hero" className={styles.hero} data-quiet-hero="">
      {backdrop}
      <div className={styles.main}>
        <p className={styles.roles}>
          {/* Real spaces between the words (so they're read as words), widened in CSS. */}
          {ROLES.join(' ')}
        </p>
        <h1 className={styles.lede} data-section-heading="true" tabIndex={-1}>
          Hi, I’m Ryan and I’m a multidisciplinary designer.{' '}
          {/* The second sentence starts its own line — except on phones,
              where the first one wraps anyway and the break would strand a
              short line; there the sentences simply run on. */}
          <br className={styles.break} />
          <span className={styles.grey}>I craft communications that combine beautiful design &amp; thoughtful strategy.</span>
        </h1>
      </div>
      <div className={styles.foot}>
        <p>{lead[0]}<br /><span>{lead[1]}</span></p>
        <p>Portland, Oregon<br /><span>{time} local</span></p>
        <p>Currently<br /><span>Open to new projects</span></p>
        {work}
      </div>
    </section>
  );
};

export const workLinkClass = styles.link;

export const HeroQuiet = () => {
  const { goToSection } = useLayout();
  return (
    <QuietHeroLayout
      backdrop={LOAD.backdrop.backdrop}
      lead={[LOAD.lead.label, LOAD.lead.value]}
      work={
        <button type="button" className={styles.link} onClick={() => goToSection(1)}>
          View my work <span aria-hidden="true">→</span>
        </button>
      }
    />
  );
};
