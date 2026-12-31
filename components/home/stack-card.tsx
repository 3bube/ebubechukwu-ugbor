import Image from 'next/image';
import { Marquee } from '@/components/ui/marquee';
import { stack } from '@/content/home';
import card from './card.module.css';
import type { HoverHandlers } from './link-card';
import styles from './stack-card.module.css';

/** The tools you work with, as a scrolling row of logos. */
export function StackCard({ className, onHover, onLeave }: HoverHandlers & { className: string }) {
  return (
    <div
      className={`${card.card} ${styles.stack} ${className}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <Marquee className={styles.ticker} duration={23}>
        {stack.map((tool) => (
          <span key={tool.name} className={styles.tile}>
            <Image src={tool.logo} alt={tool.name} width={36} height={36} className={styles.logo} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
