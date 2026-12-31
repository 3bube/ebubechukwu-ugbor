import styles from './rolling-title.module.css';

type RollingTitleProps = {
  /** Shown while nothing is hovered. */
  name: string;
  titles: string[];
  /** The title that gets a waving hand. */
  waveOn: string;
  active: string | null;
};

export function RollingTitle({ name, titles, waveOn, active }: RollingTitleProps) {
  return (
    <div className={styles.window}>
      <h1 className={`${styles.title} ${styles.name} ${active ? '' : styles.active}`}>{name}</h1>
      {titles.map((title) => (
        <span
          key={title}
          aria-hidden="true"
          className={`${styles.title} ${active === title ? styles.active : ''}`}
        >
          {title}
          {title === waveOn && (
            // A small static SVG: the image optimizer has nothing to improve.
            <img className={styles.wave} src="/images/wave.svg" alt="" />
          )}
        </span>
      ))}
    </div>
  );
}
