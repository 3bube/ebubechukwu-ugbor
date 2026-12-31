import type { CSSProperties, ReactNode } from 'react';
import styles from './marquee.module.css';

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration: number;
  /** How often to repeat the content per loop. Raise it if a wide screen shows a gap. */
  repeat?: number;
  className?: string;
};

/** Endless horizontal ticker. Only the first copy is exposed to screen readers. */
export function Marquee({ children, duration, repeat = 1, className = '' }: MarqueeProps) {
  return (
    <div
      className={`${styles.marquee} ${className}`}
      style={{ '--duration': `${duration}s` } as CSSProperties}
    >
      <div className={styles.track}>
        {Array.from({ length: repeat * 2 }, (_, copy) => (
          <div key={copy} className={styles.group} aria-hidden={copy > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
