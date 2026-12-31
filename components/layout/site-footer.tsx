import { ContactLink } from '@/components/ui/contact-link';
import { Zigzag } from '@/components/ui/zigzag';
import { music } from '@/content/music';
import { emailHref, site } from '@/content/site';
import styles from './site-footer.module.css';

const { credit } = music;

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Zigzag />
      <div className={styles.content}>
        <ContactLink label="Email" href={emailHref}>
          {site.email}
        </ContactLink>
        <div className={styles.links}>
          {site.socials.map((social) => (
            <ContactLink key={social.label} label={social.label} href={social.url}>
              {social.handle}
            </ContactLink>
          ))}
        </div>
      </div>
      <p className={styles.credit}>
        Music:{' '}
        <a href={credit.url} target="_blank" rel="noreferrer">
          {credit.title} by {credit.artist}
        </a>
        , {credit.note},{' '}
        <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
          {credit.license}
        </a>
      </p>
    </footer>
  );
}
