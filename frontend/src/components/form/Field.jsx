import { useId, cloneElement, isValidElement } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Field.module.css';

/**
 * Label + control + error message.
 * <Field label="Email" required error={errors.email}><Input name="email" … /></Field>
 */
export default function Field({ label, required = false, error, hint, children, className = '' }) {
  const id = useId();
  const errorId = `${id}-error`;
  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': error ? errorId : undefined,
        invalid: Boolean(error),
      })
    : children;

  return (
    <div className={`${styles.field} ${className}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      {control}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ invalid, className = '', ...props }) {
  return <input className={`${styles.control} ${invalid ? styles.invalid : ''} ${className}`} {...props} />;
}

export function Textarea({ invalid, className = '', ...props }) {
  return (
    <textarea
      className={`${styles.control} ${styles.textarea} ${invalid ? styles.invalid : ''} ${className}`}
      {...props}
    />
  );
}

/**
 * options: array of strings or { value, label }
 * placeholder: first empty option, shown in grey
 */
export function Select({ invalid, options = [], placeholder, className = '', value, ...props }) {
  return (
    <div className={styles.selectWrap}>
      <select
        className={`${styles.control} ${styles.select} ${!value ? styles.empty : ''} ${invalid ? styles.invalid : ''} ${className}`}
        value={value}
        {...props}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
      <ChevronDown className={styles.chevron} size={15} strokeWidth={1.8} aria-hidden="true" />
    </div>
  );
}

export function FieldRow({ children }) {
  return <div className={styles.row}>{children}</div>;
}
