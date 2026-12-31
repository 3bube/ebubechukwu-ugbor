import Image from 'next/image';
import { featuredProjects } from '@/content/home';
import { findProject } from '@/content/projects';
import styles from './portfolio-preview.module.css';

/** Project covers inside the Portfolio card. Phones show the first two. */
export function PortfolioPreview() {
  return (
    <div className={styles.covers}>
      {featuredProjects.map((slug) => {
        const match = findProject(slug);
        return (
          match && (
            <div key={slug} className={styles.cover}>
              <Image
                src={match.project.cover}
                alt=""
                fill
                sizes="(max-width: 699px) 45vw, 25vw"
                quality={90}
              />
            </div>
          )
        );
      })}
    </div>
  );
}
