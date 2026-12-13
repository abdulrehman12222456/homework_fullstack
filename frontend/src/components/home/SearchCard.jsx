import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { useMeta } from '../../context/MetaContext.jsx';
import styles from './SearchCard.module.css';

// "What do you need?" + "Your location" search box under the hero
export default function SearchCard() {
  const { services, areas, city } = useMeta();
  const [service, setService] = useState('');
  const [area, setArea] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (service) params.set('service', service);
    if (area) params.set('area', area);
    navigate(`/find-workers${params.toString() ? `?${params}` : ''}`);
  };

  return (
    <form className={styles.card} onSubmit={submit} role="search">
      <label className={styles.group}>
        <span className={styles.label}>What do you need?</span>
        <span className={styles.selectWrap}>
          <select className={styles.select} value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">All services</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </span>
      </label>

      <label className={styles.group}>
        <span className={styles.label}>Your location</span>
        <span className={styles.selectWrap}>
          <select className={styles.select} value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">{city}</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {a}, Lahore
              </option>
            ))}
          </select>
        </span>
      </label>

      <Button type="submit" arrow className={styles.button}>
        Find a Worker
      </Button>
    </form>
  );
}
