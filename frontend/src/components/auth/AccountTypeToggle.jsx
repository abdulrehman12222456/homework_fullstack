import styles from './auth.module.css';

const TYPES = [
  { value: 'customer', label: 'Customer' },
  { value: 'professional', label: 'Professional' },
];

export default function AccountTypeToggle({ value, onChange }) {
  return (
    <div className={styles.toggleBlock}>
      <p className={styles.toggleLabel} id="account-type-label">
        Account type
      </p>
      <div className={styles.toggle} role="radiogroup" aria-labelledby="account-type-label">
        {TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={value === t.value}
            className={`${styles.toggleBtn} ${value === t.value ? styles.toggleOn : ''}`}
            onClick={() => onChange(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className={styles.loggingAs}>
        Logging in as: <strong>{value === 'professional' ? 'Professional' : 'Customer'}</strong>
      </p>
    </div>
  );
}
