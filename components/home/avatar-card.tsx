import Image from 'next/image';
import { avatar } from '@/content/home';
import styles from './avatar-card.module.css';
import card from './card.module.css';
import type { HoverHandlers } from './link-card';

export function AvatarCard({ className, onHover, onLeave }: HoverHandlers & { className: string }) {
  return (
    <div className={`${card.card} ${className}`} onMouseEnter={onHover} onMouseLeave={onLeave}>
      <Image
        className={styles.image}
        src={avatar.src}
        alt={avatar.alt}
        fill
        sizes="(max-width: 699px) 50vw, (max-width: 1024px) 33vw, 25vw"
        quality={90}
        preload
      />
    </div>
  );
}
