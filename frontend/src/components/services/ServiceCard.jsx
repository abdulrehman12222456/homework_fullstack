import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from './ServiceIcon.jsx';
import { plural } from '../../utils/format.js';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ service }) {
  const to = `/find-workers?service=${service.slug}`;
  return (
    <article className={styles.card}>
      <span className={styles.icon}>
        <ServiceIcon name={service.icon} />
      </span>
      <h2 className={styles.title}>
        <Link to={to} className={styles.cover}>
          {service.name}
        </Link>
      </h2>
      <p className={styles.desc}>{service.description}</p>
      <p className={styles.link}>
        {plural(service.professionalCount, 'professional')}
        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
      </p>
    </article>
  );
}
