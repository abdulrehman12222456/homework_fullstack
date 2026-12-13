import { plural } from '../../utils/format.js';
import styles from './profile.module.css';

export default function AboutCard({ pro, city }) {
  return (
    <section className="card card-pad">
      <h2 className="card-title">Good work starts with trust.</h2>
      <p className={styles.bio}>{pro.bio}</p>

      <div className={styles.facts}>
        <div>
          <p className="label-caps">Experience</p>
          <p className={styles.factValue}>{plural(pro.experienceYears, 'year')} of experience</p>
        </div>
        <div>
          <p className="label-caps">Service area</p>
          <p className={styles.factValue}>
            {pro.area} · {city}
          </p>
        </div>
      </div>

      {pro.skills?.length > 0 && (
        <>
          <h3 className={styles.subTitle}>Skills &amp; services</h3>
          <p className={styles.skills}>{pro.skills.join(' · ')}</p>
        </>
      )}
    </section>
  );
}
