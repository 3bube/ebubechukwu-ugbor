import { Reveal } from '@/components/ui/reveal';
import { testimonials } from '@/content/about';
import styles from './testimonials.module.css';

export function Testimonials() {
  return (
    <section className={styles.grid} aria-label="Testimonials">
      {testimonials.map(({ quote, author, company }, index) => (
        <Reveal key={author} delay={0.2 + (index % 3) * 0.1}>
          <figure>
            <blockquote className={styles.quote}>{quote}</blockquote>
            <figcaption className={styles.author}>
              <span>{author}</span>
              <span className={styles.company}>{company}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </section>
  );
}
