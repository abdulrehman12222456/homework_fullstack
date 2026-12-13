import Button from '../ui/Button.jsx';
import { formatPKR } from '../../utils/format.js';
import styles from './profile.module.css';

export default function PlanVisitCard({ pro }) {
  return (
    <section className="card card-pad">
      <h2 className={styles.asideTitle}>Plan your visit</h2>

      <p className="label-caps">Hourly rate</p>
      <p className={styles.rate}>{formatPKR(pro.hourlyRate)}</p>

      <p className="label-caps">Daily rate · up to 8 hours</p>
      <p className={styles.rate}>{formatPKR(pro.dailyRate)}</p>

      <p className={styles.hours}>
        {pro.availableToday ? 'Available today' : 'Not available today'} · {pro.workingHours}
      </p>

      <Button to={`/book/${pro.id}`}>Choose a date &amp; book</Button>

      <p className={styles.note}>
        No advance payment.
        <br />
        You’ll review details before confirming.
      </p>
    </section>
  );
}
