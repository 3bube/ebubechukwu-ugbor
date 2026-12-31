import type { ReactNode } from 'react';
import styles from './page-shell.module.css';
import { SiteFooter } from './site-footer';
import { type BackLink, SiteNav } from './site-nav';
import { TopBlur } from './top-blur';

/** Frame shared by every page except home: fixed nav, content and footer. */
export function PageShell({ back, children }: { back: BackLink; children: ReactNode }) {
  return (
    <>
      <SiteNav back={back} />
      <TopBlur />
      <div className={styles.shell}>
        <main className={styles.main}>{children}</main>
        <SiteFooter />
      </div>
    </>
  );
}
