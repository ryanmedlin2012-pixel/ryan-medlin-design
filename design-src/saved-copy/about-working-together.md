# About section, third column: "Working together"

Removed from the home page's About section on 2026-12-10, saved to restore later.
It sat in the third card of `src/components/About.tsx` (the list uses `styles.listIntro` and `styles.list`,
both still in `About.module.css`).

```tsx
<div className={styles.card}>
  <h3 className={styles.cardTitle}>Working together</h3>
  <p className={styles.listIntro}>
    I work with a few teams and studios at a time, on contract or a fixed scope:
  </p>
  <ul className={styles.list}>
    <li>
      <span>Senior product and visual design</span> for agencies and product teams
    </li>
    <li>
      <span>Fractional design lead</span>, a day or two a week
    </li>
    <li>
      <span>Design and build</span>: sites and design systems, hand‑coded
    </li>
    <li>
      <span>AI agent experience</span>: how an agent asks, answers and hands off
    </li>
  </ul>
</div>
```
