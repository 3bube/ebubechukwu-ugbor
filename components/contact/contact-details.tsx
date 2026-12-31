import { ContactLink } from '@/components/ui/contact-link';
import { emailHref, site } from '@/content/site';
import styles from './contact-details.module.css';

export function ContactDetails() {
  return (
    <div className={styles.details}>
      <ContactLink label="Email" href={emailHref}>
        {site.email}
      </ContactLink>
    </div>
  );
}
