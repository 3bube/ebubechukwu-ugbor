import { contact } from '@/content/contact';
import styles from './availability.module.css';

export function Availability() {
  return (
    <p className={styles.availability}>
      <span className={styles.dot} />
      {contact.availability}
    </p>
  );
}
