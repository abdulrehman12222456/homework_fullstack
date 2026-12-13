import styles from './Alert.module.css';

// Red message box for errors that are not tied to one field
export default function Alert({ children, action, tone = 'error' }) {
  if (!children) return null;
  return (
    <div className={`${styles.alert} ${styles[tone]}`} role={tone === 'error' ? 'alert' : 'status'}>
      <span>{children}</span>
      {action && (
        <button type="button" className={styles.action} onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
