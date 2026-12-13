import heroImage from '../../assets/hero.jpg';
import { Eyebrow } from '../ui/PageHeader.jsx';
import CheckList from '../ui/CheckList.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <Eyebrow dot>A little help. A better home.</Eyebrow>
        <h1 className={styles.title}>
          Find trusted help
          <br />
          for your home.
        </h1>
        <p className={styles.lead}>
          From small fixes to fresh starts, connect with skilled local professionals who care for your home
          like their own.
        </p>
        <CheckList inline items={['Verified professionals', 'Clear, upfront rates']} />
      </div>

      <figure className={styles.figure}>
        <img
          src={heroImage}
          alt="A bright, tidy living room with sofas, plants and framed pictures"
          className={styles.image}
          width="500"
          height="370"
        />
        <figcaption className={styles.caption}>
          <span className={styles.captionLabel}>Good help is closer than you think</span>
          <span>Lahore, PK</span>
        </figcaption>
      </figure>
    </section>
  );
}
