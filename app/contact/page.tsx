import type { Metadata } from 'next';
import { ContactDetails } from '@/components/contact/contact-details';
import { ContactForm } from '@/components/contact/contact-form';
import { PageShell } from '@/components/layout/page-shell';
import { PageTitle } from '@/components/ui/page-title';
import { contact } from '@/content/contact';
import styles from './contact.module.css';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <PageShell back={{ label: 'Home', href: '/' }}>
      <div className={styles.contact}>
        <PageTitle>{contact.title}</PageTitle>
        <div className={styles.columns}>
          <ContactDetails />
          <ContactForm />
        </div>
      </div>
    </PageShell>
  );
}
