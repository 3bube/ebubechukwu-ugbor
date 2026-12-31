import { ParallaxImage } from '@/components/ui/parallax-image';
import frame from './image-frame.module.css';
import styles from './project-gallery.module.css';

type ProjectGalleryProps = {
  title: string;
  /** Full-width images, stacked. */
  wide: string[];
  /** Portrait images shown side by side below the wide ones. */
  pair?: string[];
};

export function ProjectGallery({ title, wide, pair = [] }: ProjectGalleryProps) {
  if (wide.length + pair.length === 0) return null;

  return (
    <section className={styles.gallery} aria-label={`${title} images`}>
      {wide.map((src) => (
        <ParallaxImage
          key={src}
          className={`${frame.wide} ${styles.full}`}
          src={src}
          alt={`${title} design`}
          sizes="110vw"
        />
      ))}
      {pair.map((src) => (
        <ParallaxImage
          key={src}
          className={frame.tall}
          src={src}
          alt={`${title} design`}
          sizes="(max-width: 699px) 110vw, 105vw"
        />
      ))}
    </section>
  );
}
