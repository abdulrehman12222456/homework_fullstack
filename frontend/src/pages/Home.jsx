import Hero from '../components/home/Hero.jsx';
import SearchCard from '../components/home/SearchCard.jsx';
import styles from './pages.module.css';

export default function Home() {
  return (
    <div className={`container ${styles.homeHero}`}>
      <Hero />
      <SearchCard />
    </div>
  );
}
