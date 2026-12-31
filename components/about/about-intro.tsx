import Image from 'next/image';
import { Reveal } from '@/components/ui/reveal';
import { SplitText } from '@/components/ui/split-text';
import { about } from '@/content/about';
import styles from './about-intro.module.css';

export function AboutIntro() {
  return (
    <section className={styles.intro}>
      <h1 className={styles.title}>
        <SplitText text={about.title} by="letter" />
      </h1>
      <p className={styles.bio}>
        <SplitText text={about.bio} by="word" stagger={0.015} />
      </p>
      <Reveal className={styles.portrait}>
        <Image
          src={about.portrait.src}
          alt={about.portrait.alt}
          fill
          sizes="(max-width: 699px) 100vw, (max-width: 1024px) 50vw, 35vw"
          quality={90}
        />
      </Reveal>
    </section>
  );
}
