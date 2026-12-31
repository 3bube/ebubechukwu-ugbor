import styles from './roll-text.module.css';

/** A label that rolls up and is replaced by a copy of itself while its link is hovered. */
export function RollText({ children }: { children: string }) {
  return (
    <span className={styles.roll}>
      <span className={`${styles.line} ${styles.current}`}>{children}</span>
      <span className={`${styles.line} ${styles.next}`} aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
