import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { House, Menu, X } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useAuth, dashboardPath } from '../../context/AuthContext.jsx';
import styles from './Navbar.module.css';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/find-workers', label: 'Find Workers' },
];

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`${styles.logo} ${className}`} aria-label="Home-Work home">
      <House size={27} strokeWidth={2} aria-hidden="true" />
      <span>Home-Work</span>
    </Link>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Logo />

        <button
          type="button"
          className={styles.menuButton}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Main">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}

          {user ? (
            <>
              <NavLink to={dashboardPath(user)} className={linkClass}>
                My dashboard
              </NavLink>
              <Button variant="outline" size="md" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Log in
              </NavLink>
              <Button to="/join" size="md">
                Join as a Professional
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
