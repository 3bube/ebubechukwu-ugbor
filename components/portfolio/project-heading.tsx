import { ParallaxImage } from '@/components/ui/parallax-image';
import { SplitText } from '@/components/ui/split-text';
import type { Project } from '@/content/projects';
import frame from './image-frame.module.css';
import styles from './project-heading.module.css';

export function ProjectHeading({ project }: { project: Project }) {
  return (
    <header className={styles.heading}>
      <div>
        <h1 className={styles.title}>
          <SplitText text={project.title} by="word" />
        </h1>
        <p className={styles.category}>{project.category}</p>
      </div>
      <ParallaxImage
        className={frame.wide}
        src={project.cover}
        alt={`${project.title} cover`}
        sizes="110vw"
        preload
      />
    </header>
  );
}
