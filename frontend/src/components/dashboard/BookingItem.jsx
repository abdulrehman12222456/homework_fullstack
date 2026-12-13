import Avatar from '../ui/Avatar.jsx';
import { formatDate, formatPKR, formatPhone, STATUS_LABELS } from '../../utils/format.js';
import styles from './dashboard.module.css';

export function StatusChip({ status }) {
  return <span className={`${styles.chip} ${styles[`chip_${status}`]}`}>{STATUS_LABELS[status] || status}</span>;
}

/**
 * One booking row on a dashboard.
 * view = 'customer' shows the professional; view = 'professional' shows the customer.
 */
export default function BookingItem({ booking, view, actions }) {
  const isCustomer = view === 'customer';
  const title = isCustomer
    ? `${booking.professional.name} · ${booking.professional.serviceName}`
    : `${booking.customer.name} · ${booking.customer.area || 'Lahore'}`;
  const phone = isCustomer ? booking.professional.phone : booking.customer.phone;

  return (
    <li className={styles.item}>
      {isCustomer && <Avatar src={booking.professional.avatarUrl} name={booking.professional.name} size={52} />}
      <div className={styles.itemBody}>
        <div className={styles.itemHead}>
          <h3 className={styles.itemTitle}>{title}</h3>
          <StatusChip status={booking.status} />
        </div>
        <p className={styles.itemMeta}>
          Booking #{booking.code} · {formatDate(booking.serviceDate)} · {booking.timeSlot}
        </p>
        <p className={styles.itemText}>{booking.details}</p>
        <p className={styles.itemMeta}>
          {booking.address ||
            `${booking.area || 'Lahore'}${booking.status === 'pending' ? ' (full address shared after you accept)' : ''}`}
          {' · '}
          {formatPKR(booking.hourlyRate)} / hour
          {phone && ` · ${formatPhone(phone)}`}
        </p>
        {actions && <div className={styles.itemActions}>{actions}</div>}
      </div>
    </li>
  );
}
