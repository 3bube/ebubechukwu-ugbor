import { Reveal } from '@/components/ui/reveal';
import { projects } from '@/content/projects';
import { ProjectCard } from './project-card';
import styles from './project-grid.module.css';

/** Two cards, then one wide card, repeating. A last card with no neighbour is wide too. */
export function ProjectGrid() {
  return (
    <div className={styles.grid}>
      {projects.map((project, index) => {
        const alone = index % 3 === 0 && index === projects.length - 1;
        const wide = index % 3 === 2 || alone;
        return (
          <Reveal key={project.slug} className={wide ? styles.wide : undefined}>
            <ProjectCard project={project} wide={wide} preload={index < 2} />
          </Reveal>
        );
      })}
    </div>
  );
}
