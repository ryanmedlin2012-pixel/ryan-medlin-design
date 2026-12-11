import { useState } from 'react';
import styles from './LaptopFinder.module.css';

// PCWorld's "Find the right laptop", rebuilt from Ryan's 2013 design and his
// HTML prototype of it: the old page's long lists of links become four
// dropdowns, with the related categories as tags beneath. The choices are
// the ones the live page listed then.
const FILTERS = [
  {
    name: 'Price',
    options: ['Less than $500', '$500–$700', '$700–$900', '$900–$1,100', '$1,100–$1,500'],
  },
  { name: 'Brand', options: ['Lenovo', 'HP', 'Dell', 'Samsung', 'Apple'] },
  { name: 'Type', options: ['Barebone', 'Netbook', 'Ultrabook'] },
  {
    name: 'Screen size',
    options: ['17 in and larger', '16 in', '15 in', '14 in', 'Up to 13 in'],
  },
];

const ALSO = [
  'Ultrabooks',
  'Carrying cases',
  'Other accessories',
  'Tablet PCs',
  'Docking stations',
  'Wireless networking',
  'Batteries & adapters',
];

export const LaptopFinder = () => {
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const picks = FILTERS.map((f) => chosen[f.name]).filter(Boolean);

  return (
    <div className={styles.finder}>
      <form className={styles.box} onSubmit={(e) => e.preventDefault()}>
        <h4 className={styles.heading}>Find the right laptop</h4>
        <div className={styles.filters}>
          {FILTERS.map((filter) => (
            <label key={filter.name} className={styles.filter}>
              <span className={styles.label}>{filter.name}</span>
              <select
                className={styles.select}
                value={chosen[filter.name] ?? ''}
                onChange={(e) => setChosen({ ...chosen, [filter.name]: e.target.value })}
              >
                <option value="">Choose one</option>
                {filter.options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className={styles.result} aria-live="polite">
          {picks.length ? (
            <>
              <span>Laptops:</span> {picks.join(' · ')}
              <button type="button" className={styles.clear} onClick={() => setChosen({})}>
                Clear
              </button>
            </>
          ) : (
            'Choose any of the four to narrow the list.'
          )}
        </p>
      </form>
      <p className={styles.also}>
        <span className={styles.alsoLabel}>Also:</span>
        {ALSO.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </p>
    </div>
  );
};
