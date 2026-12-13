import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader.jsx';
import FilterBar from '../components/workers/FilterBar.jsx';
import ProfessionalCard from '../components/workers/ProfessionalCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import Alert from '../components/ui/Alert.jsx';
import Button from '../components/ui/Button.jsx';
import { api } from '../api/client.js';
import { useMeta } from '../context/MetaContext.jsx';
import { plural } from '../utils/format.js';
import styles from './pages.module.css';

export default function FindWorkers() {
  const [params, setParams] = useSearchParams();
  const { city } = useMeta();
  const [pros, setPros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters live in the URL, so results can be shared and the back button works
  const filters = useMemo(
    () => ({
      q: params.get('q') || '',
      area: params.get('area') || '',
      service: params.get('service') || '',
      sort: params.get('sort') || 'recommended',
    }),
    [params]
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    api
      .professionals(filters)
      .then((data) => active && setPros(data.professionals))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [filters]);

  const updateFilters = (next) => {
    const clean = Object.fromEntries(
      Object.entries(next).filter(([k, v]) => v && !(k === 'sort' && v === 'recommended'))
    );
    setParams(clean);
  };

  const hasSamples = pros.some((p) => p.isSample);
  const placeLabel = filters.area ? `${filters.area}, Lahore` : city;

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Local expertise. Real peace of mind."
        title="Skilled people. Reliable work."
        lead="Find a professional who’s right for your home, your schedule and your budget."
      />

      <FilterBar filters={filters} onChange={updateFilters} onReset={() => setParams({})} />

      <div className={styles.resultsHead}>
        <h2 className={styles.resultsTitle}>{loading ? 'Finding professionals…' : `${plural(pros.length, 'professional')} near you`}</h2>
        <p className={styles.resultsMeta}>
          {placeLabel}
          {hasSamples ? ' · Sample profiles' : ''}
        </p>
      </div>

      {error && <Alert>{error}</Alert>}

      {loading ? (
        <Loader />
      ) : pros.length === 0 && !error ? (
        <div className={styles.emptyBox}>
          <p>No professionals match your search.</p>
          <p>Try another service or area, or reset the filters.</p>
          <div style={{ marginTop: 20 }}>
            <Button variant="outline" onClick={() => setParams({})}>
              Reset filters
            </Button>
          </div>
        </div>
      ) : (
        <div className={styles.proGrid}>
          {pros.map((p) => (
            <ProfessionalCard key={p.id} pro={p} />
          ))}
        </div>
      )}
    </div>
  );
}
