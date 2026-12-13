import styles from './PageHeader.module.css';

// Eyebrow line, big title and lead text used at the top of every page
export function Eyebrow({ children, dot = false, className = '' }) {
  return (
    <p className={`${styles.eyebrow} ${className}`}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </p>
  );
}

export default function PageHeader({ eyebrow, title, lead, children, size = 'lg', className = '' }) {
  return (
    <div className={`${styles.header} ${size === 'md' ? styles.md : ''} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className={styles.title}>{title}</h1>
      {lead && <p className={styles.lead}>{lead}</p>}
      {children}
    </div>
  );
}
