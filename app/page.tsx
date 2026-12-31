import { HomeHero } from '@/components/home/home-hero';
import { SiteNav } from '@/components/layout/site-nav';
import styles from './home.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      <SiteNav />
      <HomeHero />
    </div>
  );
}
