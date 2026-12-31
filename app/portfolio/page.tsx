import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/page-shell';
import { ProjectGrid } from '@/components/portfolio/project-grid';
import { PageTitle } from '@/components/ui/page-title';
import { portfolio } from '@/content/projects';
import styles from './portfolio.module.css';

export const metadata: Metadata = { title: 'Portfolio' };

export default function PortfolioPage() {
  return (
    <PageShell back={{ label: 'Home', href: '/' }}>
      <div className={styles.portfolio}>
        <PageTitle>{portfolio.title}</PageTitle>
        <ProjectGrid />
      </div>
    </PageShell>
  );
}
