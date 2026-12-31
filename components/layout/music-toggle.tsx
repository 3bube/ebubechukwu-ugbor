'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { autoPlayMusic, isMusicPlaying, subscribeToMusic, toggleMusic } from '@/lib/music-player';
import styles from './music-toggle.module.css';

/** Turns the background music on and off. The line is flat when off and a moving zigzag when on. */
export function MusicToggle() {
  const playing = useSyncExternalStore(subscribeToMusic, isMusicPlaying, () => false);

  useEffect(autoPlayMusic, []);

  return (
    <button
      type="button"
      data-music-toggle
      className={styles.toggle}
      onClick={toggleMusic}
      aria-pressed={playing}
      aria-label="Background music"
    >
      <span className={styles.label}>Music</span>
      <svg className={styles.note} viewBox="0 0 16 16" aria-hidden="true">
        <path d="M6 12.5V3l8-1.5V11" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="4" cy="12.5" r="2.4" fill="currentColor" />
        <circle cx="12" cy="11" r="2.4" fill="currentColor" />
      </svg>
      <svg className={styles.wave} viewBox="0 0 24 12" aria-hidden="true">
        <path
          d="M-12 10 -6 2 0 10 6 2 12 10 18 2 24 10 30 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </button>
  );
}
