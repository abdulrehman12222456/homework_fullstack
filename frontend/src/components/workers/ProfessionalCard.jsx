import { Crosshair } from 'lucide-react';
import Avatar from '../ui/Avatar.jsx';
import Button from '../ui/Button.jsx';
import StatusPill from './StatusPill.jsx';
import { useMeta } from '../../context/MetaContext.jsx';
import { formatPKR, plural } from '../../utils/format.js';
import styles from './ProfessionalCard.module.css';

export default function ProfessionalCard({ pro }) {
  const { serviceName } = useMeta();

  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <Avatar src={pro.avatarUrl} name={pro.name} size={72} />
        <div>
          <h3 className={styles.name}>{pro.name}</h3>
          <p className={styles.service}>{serviceName(pro.service)}</p>
          <p className={styles.rating}>
            {pro.reviewCount > 0 ? `★ ${pro.rating.toFixed(1)} (${plural(pro.reviewCount, 'review')})` : 'New on Home-Work'}
          </p>
        </div>
      </div>

      <StatusPill verified={pro.verified} availableToday={pro.availableToday} />

      <p className={styles.area}>
        <Crosshair size={14} strokeWidth={1.6} aria-hidden="true" />
        {pro.area}, Lahore
      </p>
      <p className={styles.exp}>{plural(pro.experienceYears, 'year')} of experience</p>

      <p className={styles.price}>
        <strong>{formatPKR(pro.hourlyRate)}</strong>
        <span>/ hour</span>
      </p>

      <div className={styles.actions}>
        <Button variant="outline" to={`/professionals/${pro.id}`}>
          View Profile
        </Button>
        <Button to={`/book/${pro.id}`}>Book Now</Button>
      </div>
    </article>
  );
}
