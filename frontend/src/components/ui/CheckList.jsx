import { Check } from 'lucide-react';
import styles from './CheckList.module.css';

// List with small check marks. inline = items in one row (home page hero)
export default function CheckList({ items, inline = false, size = 'md' }) {
  return (
    <ul className={`${styles.list} ${inline ? styles.inline : ''} ${styles[size]}`}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <Check size={size === 'lg' ? 15 : 14} strokeWidth={2} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
