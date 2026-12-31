'use client';

import styles from './theme-toggle.module.css';

function toggleTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme ?? 'dark';
  const next = current === 'dark' ? 'light' : 'dark';

  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
    >
      <span className={styles.dot} />
    </button>
  );
}
