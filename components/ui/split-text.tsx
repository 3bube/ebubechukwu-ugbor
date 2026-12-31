'use client';

import { motion } from 'motion/react';
import styles from './split-text.module.css';

type SplitTextProps = { text: string; by: 'word' | 'letter'; stagger?: number };

const piece = {
  hidden: { opacity: 0, y: '0.4em' },
  shown: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0, duration: 0.8 } },
} as const;

/** Brings text in one word or letter at a time. Screen readers get the plain sentence. */
export function SplitText({ text, by, stagger = 0.03 }: SplitTextProps) {
  const pieces = by === 'word' ? text.split(/(\s+)/) : Array.from(text);

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: stagger }}
      >
        {pieces.map((value, index) =>
          value.trim() ? (
            <motion.span key={index} data-reveal className={styles.piece} variants={piece}>
              {value}
            </motion.span>
          ) : (
            ' '
          ),
        )}
      </motion.span>
    </>
  );
}
