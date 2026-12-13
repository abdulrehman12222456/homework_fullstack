import styles from './profile.module.css';

export default function PrepCard() {
  return (
    <section className="card card-pad">
      <h2 className={styles.prepTitle}>A little preparation helps</h2>
      <p className={styles.prepText}>
        Share photos or details of the job when your professional arrives. Materials are agreed separately.
      </p>
    </section>
  );
}
