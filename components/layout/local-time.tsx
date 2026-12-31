'use client';

import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import styles from './local-time.module.css';

const { city, timeZone } = site.location;

const formatTime = () =>
  new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone });

/** Your city and the current time there. */
export function LocalTime() {
  // Pages are built ahead of time, so the clock can only be filled in by the browser.
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatTime());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className={styles.localTime}>
      <span>{city}</span>
      <span aria-hidden="true">•</span>
      <span className={time ? undefined : styles.pending}>{time ?? '12:00 PM'}</span>
    </p>
  );
}
