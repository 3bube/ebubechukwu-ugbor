import styles from './contact-link.module.css';

type ContactLinkProps = { label: string; href: string; children: string };

/** A small label above a link, such as "Email" above an address. */
export function ContactLink({ label, href, children }: ContactLinkProps) {
  const external = href.startsWith('http');

  return (
    <div className={styles.item}>
      <span className={styles.label}>{label}</span>
      <a
        className={styles.value}
        href={href}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {children}
      </a>
    </div>
  );
}
