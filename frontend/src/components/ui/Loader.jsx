import styles from './Loader.module.css';

export default function Loader({ label = 'Loading…' }) {
  return (
    <div className={styles.wrap} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
