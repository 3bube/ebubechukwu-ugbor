'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type RevealProps = { children: ReactNode; delay?: number; className?: string };

/** Fades its content up into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', bounce: 0, duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}
