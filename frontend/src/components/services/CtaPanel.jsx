import Button from '../ui/Button.jsx';
import styles from './CtaPanel.module.css';

export default function CtaPanel({
  title = 'Not sure who to book?',
  text = 'Browse professionals and find someone with the right skills for your home.',
  buttonLabel = 'Find Workers',
  to = '/find-workers',
}) {
  return (
    <section className={styles.panel}>
      <div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
      </div>
      <Button to={to} arrow>
        {buttonLabel}
      </Button>
    </section>
  );
}
