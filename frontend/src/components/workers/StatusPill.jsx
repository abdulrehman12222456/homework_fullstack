import { Check } from 'lucide-react';
import styles from './StatusPill.module.css';

// "✓ Verified  ● Available today" pill on professional cards
export default function StatusPill({ verified, availableToday }) {
  return (
    <p className={styles.pill}>
      {verified ? (
        <span className={styles.part}>
          <Check size={13} strokeWidth={2} aria-hidden="true" /> Verified
        </span>
      ) : (
        <span className={styles.part}>Verification pending</span>
      )}
      <span className={styles.part}>
        <span className={`${styles.dot} ${availableToday ? '' : styles.off}`} aria-hidden="true" />
        {availableToday ? 'Available today' : 'Not available today'}
      </span>
    </p>
  );
}
