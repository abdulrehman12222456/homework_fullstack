import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import Avatar from '../ui/Avatar.jsx';
import Button from '../ui/Button.jsx';
import { formatPKR, plural } from '../../utils/format.js';
import styles from './profile.module.css';

export default function ProfileHeader({ pro, serviceName, city }) {
  return (
    <section className={styles.band}>
      <div className="container">
        <Link to="/find-workers" className={styles.back}>
          <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" /> Back to worker results
        </Link>

        <div className={styles.headGrid}>
          <Avatar src={pro.avatarUrl} name={pro.name} size={120} />

          <div className={styles.headInfo}>
            <div className={styles.nameRow}>
              <h1 className={styles.name}>{pro.name}</h1>
              {pro.verified ? (
                <span className={styles.verified}>
                  <Check size={14} strokeWidth={2} aria-hidden="true" /> Verified professional
                </span>
              ) : (
                <span className={styles.verified}>Verification pending</span>
              )}
            </div>
            <p className={styles.service}>{serviceName}</p>
            <p className={styles.rating}>
              {pro.reviewCount > 0
                ? `${pro.rating.toFixed(1)} (${plural(pro.reviewCount, 'review')})`
                : 'No reviews yet'}
            </p>
            <p className={styles.place}>
              {pro.area} · {city}
            </p>
          </div>

          <div className={styles.headPrice}>
            <p className={styles.bigPrice}>{formatPKR(pro.hourlyRate)}</p>
            <p className={styles.priceNote}>per hour · clear, upfront rates</p>
            <Button to={`/book/${pro.id}`} arrow>
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
