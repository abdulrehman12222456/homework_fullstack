import styles from './InfoBox.module.css';

// Light green note box shown at the top of forms
export default function InfoBox({ title, children, caps = true }) {
  return (
    <div className={styles.box}>
      {title && <p className={caps ? styles.titleCaps : styles.title}>{title}</p>}
      <p className={styles.text}>{children}</p>
    </div>
  );
}
