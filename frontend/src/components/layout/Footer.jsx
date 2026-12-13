import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { to: '/', label: 'Home' },
      { to: '/services', label: 'Services' },
      { to: '/find-workers', label: 'Find Workers' },
    ],
  },
  {
    title: 'Your account',
    links: [
      { to: '/signup', label: 'Join as a customer' },
      { to: '/join', label: 'Become a professional' },
      { to: '/login', label: 'Log in' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.name}>Home-Work</p>
          <p className={styles.tagline}>Good people. Work well done.</p>
          <p className={styles.tagline}>Connecting homes and skills in Lahore, Pakistan.</p>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} className={styles.column} aria-label={col.title}>
            <p className={styles.heading}>{col.title}</p>
            {col.links.map((l) => (
              <Link key={l.to} to={l.to} className={styles.link}>
                {l.label}
              </Link>
            ))}
          </nav>
        ))}

        <p className={styles.copy}>© {new Date().getFullYear()} Home-Work · All rights reserved.</p>
      </div>
    </footer>
  );
}
