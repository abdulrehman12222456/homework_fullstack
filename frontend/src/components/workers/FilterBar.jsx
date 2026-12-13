import { useEffect, useState } from 'react';
import { Input, Select } from '../form/Field.jsx';
import Button from '../ui/Button.jsx';
import { useMeta } from '../../context/MetaContext.jsx';
import styles from './FilterBar.module.css';

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'top-rated', label: 'Top rated' },
  { value: 'price-low', label: 'Price: low to high' },
];

/**
 * filters: { q, area, service, sort }
 * onChange(nextFilters) is called when a dropdown changes or Search is pressed.
 */
export default function FilterBar({ filters, onChange, onReset }) {
  const { services, areas, city } = useMeta();
  const [q, setQ] = useState(filters.q || '');

  useEffect(() => setQ(filters.q || ''), [filters.q]);

  const submit = (e) => {
    e.preventDefault();
    onChange({ ...filters, q: q.trim() });
  };

  const set = (key) => (e) => onChange({ ...filters, q: q.trim(), [key]: e.target.value });

  return (
    <form className={styles.bar} onSubmit={submit} role="search">
      <div className={styles.searchRow}>
        <label className="sr-only" htmlFor="worker-search">
          Search by name or service
        </label>
        <Input
          id="worker-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="All professionals"
          maxLength={60}
          className={styles.search}
        />
        <Button type="submit" arrow>
          Search
        </Button>
      </div>

      <div className={styles.filterRow}>
        <div className={styles.filter}>
          <label className="sr-only" htmlFor="filter-area">
            Location
          </label>
          <Select
            id="filter-area"
            value={filters.area || ''}
            onChange={set('area')}
            placeholder={city}
            options={areas.map((a) => ({ value: a, label: `${a}, Lahore` }))}
          />
        </div>
        <div className={styles.filter}>
          <label className="sr-only" htmlFor="filter-service">
            Service
          </label>
          <Select
            id="filter-service"
            value={filters.service || ''}
            onChange={set('service')}
            placeholder="All services"
            options={services.map((s) => ({ value: s.slug, label: s.name }))}
          />
        </div>
        <div className={styles.filter}>
          <label className="sr-only" htmlFor="filter-sort">
            Sort
          </label>
          <Select id="filter-sort" value={filters.sort || 'recommended'} onChange={set('sort')} options={SORT_OPTIONS} />
        </div>
        <Button variant="outline" onClick={onReset} className={styles.reset}>
          Reset filters
        </Button>
      </div>
    </form>
  );
}
