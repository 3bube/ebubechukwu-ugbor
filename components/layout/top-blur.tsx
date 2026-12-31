import styles from './top-blur.module.css';

const LAYERS = 8;
const STEP = 100 / LAYERS;

/** Blurs content as it scrolls under the nav, from soft at the bottom to strong at the top. */
export function TopBlur() {
  return (
    <div className={styles.blur} aria-hidden="true">
      {Array.from({ length: LAYERS }, (_, layer) => {
        const start = layer * STEP;
        const mask = `linear-gradient(to top, transparent ${start}%, #000 ${start + STEP}%, #000 ${start + 2 * STEP}%, transparent ${start + 3 * STEP}%)`;
        const blur = `blur(${2 ** layer / 16}px)`;
        return (
          <div
            key={layer}
            className={styles.layer}
            style={{
              maskImage: mask,
              WebkitMaskImage: mask,
              backdropFilter: blur,
              WebkitBackdropFilter: blur,
            }}
          />
        );
      })}
    </div>
  );
}
