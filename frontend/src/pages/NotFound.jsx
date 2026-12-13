import Button from '../components/ui/Button.jsx';
import styles from './pages.module.css';

export default function NotFound({
  title = 'Page not found.',
  text = 'The page you are looking for does not exist or has moved.',
}) {
  return (
    <div className={`container ${styles.notFound}`}>
      <h1>{title}</h1>
      <p>{text}</p>
      <Button to="/" arrow>
        Back to home
      </Button>
    </div>
  );
}
