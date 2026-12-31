import type { Project } from '@/content/projects';
import styles from './project-summary.module.css';

export function ProjectSummary({ project }: { project: Project }) {
  const facts = [
    ['Client', project.client],
    ['Role', project.role],
    ['Year', project.year],
  ].filter(([, value]) => value);

  return (
    <section className={styles.summary}>
      <p className={styles.text}>{project.summary}</p>
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}:</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {project.liveUrl && (
          <div>
            <dt>Live site:</dt>
            <dd>
              <a
                className={styles.link}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {new URL(project.liveUrl).host.replace('www.', '')}
              </a>
            </dd>
          </div>
        )}
      </dl>
    </section>
  );
}
