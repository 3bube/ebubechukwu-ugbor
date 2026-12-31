import Link from 'next/link';
import { ArrowIcon } from '@/components/ui/arrow-icon';
import { RollText } from '@/components/ui/roll-text';
import { type Project, projectPath } from '@/content/projects';
import styles from './project-pager.module.css';

type ProjectPagerProps = { previous?: Project; next?: Project };

export function ProjectPager({ previous, next }: ProjectPagerProps) {
  return (
    <nav className={styles.pager} aria-label="More projects">
      {previous && (
        <Link href={projectPath(previous)} className={`${styles.link} ${styles.previous}`}>
          <ArrowIcon className={styles.arrow} />
          <RollText>Prev</RollText>
          <span className="visually-hidden">: {previous.title}</span>
        </Link>
      )}
      {next && (
        <Link href={projectPath(next)} className={`${styles.link} ${styles.next}`}>
          <RollText>Next</RollText>
          <span className="visually-hidden">: {next.title}</span>
          <ArrowIcon className={styles.arrow} />
        </Link>
      )}
    </nav>
  );
}
