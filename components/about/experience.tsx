import { Reveal } from '@/components/ui/reveal';
import { experience } from '@/content/about';
import styles from './experience.module.css';

export function Experience() {
  return (
    <section className={styles.list} aria-label="Experience">
      {experience.map(({ period, position, company, summary }) => (
        <Reveal key={period} className={styles.job}>
          <p>{period}</p>
          <div>
            <h2 className={styles.position}>{position}</h2>
            <p className={styles.company}>{company}</p>
          </div>
          <p className={styles.summary}>{summary}</p>
        </Reveal>
      ))}
    </section>
  );
}
