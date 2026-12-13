import styles from './dashboard.module.css';

// Card with a title, an optional count and a list of bookings (or an empty message)
export default function DashboardSection({ id, title, count, empty, children }) {
  const hasItems = Array.isArray(children) ? children.length > 0 : Boolean(children);
  return (
    <section className="card card-pad" id={id}>
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        {typeof count === 'number' && <span className={styles.count}>{count}</span>}
      </div>
      {hasItems ? <ul className={styles.list}>{children}</ul> : <p className={styles.empty}>{empty}</p>}
    </section>
  );
}
