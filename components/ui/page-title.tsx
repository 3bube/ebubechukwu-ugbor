import styles from './page-title.module.css';
import { SplitText } from './split-text';

/** Opening sentence of a page. */
export function PageTitle({ children }: { children: string }) {
  return (
    <h1 className={styles.title}>
      <SplitText text={children} by="word" />
    </h1>
  );
}
