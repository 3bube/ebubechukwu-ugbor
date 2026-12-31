'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import styles from './parallax-image.module.css';

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Sets the frame's aspect ratio and corner radius. */
  className?: string;
  preload?: boolean;
};

/** An image taller than its frame that drifts as the page scrolls. */
export function ParallaxImage({ src, alt, sizes, className = '', preload }: ParallaxImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  // The image overhangs the frame by 15% top and bottom, which is 11.5% of its own height.
  const y = useTransform(scrollYProgress, [0, 1], ['-11.5%', '11.5%']);

  return (
    <div ref={frame} className={`${styles.frame} ${className}`}>
      <motion.div className={styles.image} style={{ y: reducedMotion ? 0 : y }}>
        <Image src={src} alt={alt} fill sizes={sizes} quality={90} preload={preload} />
      </motion.div>
    </div>
  );
}
