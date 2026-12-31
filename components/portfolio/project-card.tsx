import Image from 'next/image';
import Link from 'next/link';
import { RollText } from '@/components/ui/roll-text';
import { type Project, projectPath } from '@/content/projects';
import styles from './project-card.module.css';

type ProjectCardProps = { project: Project; wide?: boolean; preload?: boolean };

export function ProjectCard({ project, wide, preload }: ProjectCardProps) {
  return (
    <Link href={projectPath(project)} className={`${styles.card} ${wide ? styles.wide : ''}`}>
      <div className={styles.image}>
        <Image
          src={project.cover}
          alt=""
          fill
          sizes={wide ? '100vw' : '(max-width: 699px) 100vw, 50vw'}
          quality={90}
          preload={preload}
        />
      </div>
      <div className={styles.caption}>
        <h2 className={styles.title}>
          <RollText>{project.title}</RollText>
        </h2>
        <p className={styles.category}>{project.category}</p>
      </div>
    </Link>
  );
}
