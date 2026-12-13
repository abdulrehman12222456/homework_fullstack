import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './Button.module.css';

/**
 * One button for the whole site.
 * variant: primary | outline | text
 * size:    lg (50px) | md (45px) | sm (40px)
 * Pass "to" for a router link, "href" for a normal link, or neither for a <button>.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  to,
  href,
  arrow = false,
  block = false,
  loading = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = [styles.btn, styles[variant], styles[size], block ? styles.block : '', className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{loading ? 'Please wait…' : children}</span>
      {arrow && !loading && <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    // eslint-disable-next-line react/button-has-type
    <button type={type} className={classes} disabled={loading || rest.disabled} {...rest}>
      {content}
    </button>
  );
}
