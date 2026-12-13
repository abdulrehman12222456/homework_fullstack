import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

// Services, areas and time slots come from the backend (GET /api/meta), loaded once.
const MetaContext = createContext(null);

const EMPTY = { city: 'Lahore, Pakistan', areas: [], timeSlots: [], services: [], totalProfessionals: 0 };

export function MetaProvider({ children }) {
  const [meta, setMeta] = useState(EMPTY);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .meta()
      .then((data) => {
        setMeta(data);
        setError('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const value = useMemo(() => {
    const serviceName = (slug) => meta.services.find((s) => s.slug === slug)?.name || slug;
    return { ...meta, serviceName, loading, error, reload: load };
  }, [meta, loading, error]);

  return <MetaContext.Provider value={value}>{children}</MetaContext.Provider>;
}

export function useMeta() {
  const ctx = useContext(MetaContext);
  if (!ctx) throw new Error('useMeta must be used inside MetaProvider');
  return ctx;
}
