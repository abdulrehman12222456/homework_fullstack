import { Crosshair } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import ServiceCard from '../components/services/ServiceCard.jsx';
import CtaPanel from '../components/services/CtaPanel.jsx';
import Loader from '../components/ui/Loader.jsx';
import { useMeta } from '../context/MetaContext.jsx';
import { plural } from '../utils/format.js';
import styles from './pages.module.css';

export default function Services() {
  const { services, totalProfessionals, city, loading } = useMeta();

  return (
    <div className="container page">
      <PageHeader
        title="Explore home services."
        lead="Big projects or small repairs. Find the right hands for the job."
      >
        <div className={styles.metaRow}>
          <span className={styles.metaPlace}>
            <Crosshair size={14} strokeWidth={1.6} aria-hidden="true" />
            {city}
          </span>
          <span className={styles.metaCount}>
            {plural(totalProfessionals, 'local professional')} across {plural(services.length, 'service')}
          </span>
        </div>
      </PageHeader>

      {loading ? (
        <Loader />
      ) : (
        <div className={styles.serviceGrid}>
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      )}

      <CtaPanel />
    </div>
  );
}
