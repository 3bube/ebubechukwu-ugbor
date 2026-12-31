import { Marquee } from './marquee';
import styles from './text-marquee.module.css';

type TextMarqueeProps = { phrases: string[]; duration: number; repeat?: number };

/** Large scrolling phrases, separated by dashes. */
export function TextMarquee({ phrases, duration, repeat = 2 }: TextMarqueeProps) {
  return (
    <Marquee duration={duration} repeat={repeat}>
      {phrases.map((phrase) => (
        <span key={phrase} className={styles.phrase}>
          {phrase} –
        </span>
      ))}
    </Marquee>
  );
}
