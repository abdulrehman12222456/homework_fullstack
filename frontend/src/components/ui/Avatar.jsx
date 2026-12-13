import { useState } from 'react';
import { initials } from '../../utils/format.js';
import styles from './Avatar.module.css';

// Round photo. Falls back to initials when there is no photo.
export default function Avatar({ src, name, size = 72 }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size, fontSize: Math.round(size * 0.36) };

  if (!src || failed) {
    return (
      <span className={`${styles.avatar} ${styles.fallback}`} style={style} aria-hidden="true">
        {initials(name)}
      </span>
    );
  }
  return (
    <img
      className={styles.avatar}
      style={style}
      src={src}
      alt={name ? `Photo of ${name}` : ''}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
