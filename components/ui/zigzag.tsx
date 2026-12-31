import styles from './zigzag.module.css';

/** The zigzag stripe from the shirt in the portrait, drifting sideways. One row by default; `rows` fills its box. */
export function Zigzag({ rows = false, className = '' }: { rows?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.zigzag} ${rows ? styles.rows : ''} ${className}`}
    />
  );
}
