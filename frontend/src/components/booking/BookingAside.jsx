import { Check } from 'lucide-react';
import { formatPKR } from '../../utils/format.js';
import styles from './booking.module.css';

export default function BookingAside({ pro, serviceName, city, loggedIn }) {
  return (
    <aside className={styles.aside}>
      <p className="label-caps">Your professional</p>
      <h2 className={styles.proName}>{pro.name}</h2>
      <p className={styles.proService}>{serviceName}</p>
      <p className={styles.proMeta}>
        {pro.verified && <Check size={14} strokeWidth={2} aria-hidden="true" />}
        {pro.verified ? 'Verified' : 'Verification pending'} · {city}
      </p>

      <p className={styles.price}>{formatPKR(pro.hourlyRate)}</p>
      <p className={styles.priceNote}>per hour · labour only</p>

      <h3 className={styles.nextTitle}>What happens next?</h3>
      <ol className={styles.steps}>
        <li>Add your service details.</li>
        <li>{loggedIn ? 'Send your request.' : 'Create an account or log in.'}</li>
        <li>{pro.name} accepts and your visit is confirmed.</li>
      </ol>
      <p className={styles.note}>No payment required. Materials and the final cost are agreed separately.</p>
    </aside>
  );
}
