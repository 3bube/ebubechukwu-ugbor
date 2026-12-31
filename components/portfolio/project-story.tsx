import type { Project } from '@/content/projects';
import styles from './project-story.module.css';

export function ProjectStory({ project }: { project: Project }) {
  const chapters = {
    Challenge: project.challenge,
    Objective: project.objective,
    Results: project.results,
  };

  return (
    <section className={styles.story}>
      <div className={styles.chapters}>
        {Object.entries(chapters).map(([title, text]) => (
          <div key={title} className={styles.chapter}>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
