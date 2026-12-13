import CheckList from '../ui/CheckList.jsx';
import styles from './auth.module.css';

// Green side panel next to the login and signup forms
export default function AuthAside({
  title = (
    <>
      Good people.
      <br />
      Less on your plate.
    </>
  ),
  text = 'Find trusted professionals, keep track of your bookings and get back to what matters.',
  items = ['Compare local professionals', 'Know your rates upfront', 'Manage everything in one place'],
}) {
  return (
    <aside className={styles.aside}>
      <h2 className={styles.asideTitle}>{title}</h2>
      <p className={styles.asideText}>{text}</p>
      <CheckList items={items} size="lg" />
      <p className={styles.asideFoot}>
        Made for homes and skilled people
        <br />
        in Lahore, Pakistan.
      </p>
    </aside>
  );
}
