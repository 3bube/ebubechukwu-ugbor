import Link from 'next/link';
import { ArrowIcon } from '@/components/ui/arrow-icon';
import { RollText } from '@/components/ui/roll-text';
import { site } from '@/content/site';
import { LocalTime } from './local-time';
import { MusicToggle } from './music-toggle';
import styles from './site-nav.module.css';
import { ThemeToggle } from './theme-toggle';

export type BackLink = { label: string; href: string };

/** Top bar. With `back` it stays on screen and links back instead of showing your name. */
export function SiteNav({ back }: { back?: BackLink }) {
  return (
    <nav className={`${styles.nav} ${back ? styles.fixed : ''}`} aria-label="Main">
      <div className={styles.group}>
        <Link href={back?.href ?? '/'} className={styles.home}>
          {back && <ArrowIcon className={styles.arrow} />}
          <RollText>{back?.label ?? site.name}</RollText>
        </Link>
        <div className={styles.details}>
          <p className={styles.role}>{site.role}</p>
          <div className={styles.phoneTime}>
            <LocalTime />
          </div>
        </div>
      </div>
      <div className={styles.group}>
        <div className={styles.desktopTime}>
          <LocalTime />
        </div>
        <MusicToggle />
        <ThemeToggle />
      </div>
    </nav>
  );
}
