import styles from './RevisitCard.module.css';

// A typeset card for a case study's strip: an overline, a serif heading and
// deck, then numbered points in two columns. Laid out on a 740-unit-wide
// artboard and scaled to its frame, so it reads the same at any size.

export interface RevisitPoint {
  lead: string;
  text: string;
}

export const RevisitCard = ({
  overline,
  heading,
  deck,
  points,
}: {
  overline: string;
  heading: string;
  deck: string;
  points: RevisitPoint[];
}) => (
  <div className={styles.card} aria-hidden="true">
    <p className={styles.over}>{overline}</p>
    <p className={styles.heading}>{heading}</p>
    <p className={styles.deck}>{deck}</p>
    <ol className={styles.points}>
      {points.map((p, i) => (
        <li key={p.lead}>
          <b>{String(i + 1).padStart(2, '0')}</b>
          <span>
            <em>{p.lead}</em> {p.text}
          </span>
        </li>
      ))}
    </ol>
  </div>
);
