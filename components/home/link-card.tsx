import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowIcon } from '@/components/ui/arrow-icon';
import { RollText } from '@/components/ui/roll-text';
import { usePlayMusic } from '@/hooks/use-play-music';
import card from './card.module.css';
import styles from './link-card.module.css';

export type HoverHandlers = { onHover: () => void; onLeave: () => void };

type LinkCardProps = HoverHandlers & {
  title: string;
  href: string;
  className: string;
  /** Shown above the title. */
  children?: ReactNode;
};

export function LinkCard({ title, href, className, children, onHover, onLeave }: LinkCardProps) {
  const { playMusic } = usePlayMusic();
  const newTab = href.startsWith('http') || href.endsWith('.pdf');

  return (
    <Link
      href={href}
      prefetch={newTab ? false : undefined}
      className={`${card.card} ${styles.link} ${className}`}
      onClick={playMusic}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
      <RollText>{title}</RollText>
      <ArrowIcon className={styles.arrow} />
    </Link>
  );
}
