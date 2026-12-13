import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import styles from './Modal.module.css';

/**
 * Popup card in the style of the Figma "Demo" frames.
 * Closes with Escape or a click outside. Focus moves into the card when it opens.
 */
export default function Modal({ open, onClose, eyebrow, title, success = false, children, actions, wide = false }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    cardRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div
        ref={cardRef}
        className={`${styles.card} ${wide ? styles.wide : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        {success && <Check className={styles.check} size={26} strokeWidth={2} aria-hidden="true" />}
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 id="modal-title" className={`${styles.title} ${success ? styles.successTitle : ''}`}>
          {title}
        </h2>
        <div className={styles.body}>{children}</div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </div>,
    document.body
  );
}
