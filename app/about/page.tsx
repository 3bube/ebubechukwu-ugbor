import type { Metadata } from 'next';
import { AboutIntro } from '@/components/about/about-intro';
import { Experience } from '@/components/about/experience';
import { Testimonials } from '@/components/about/testimonials';
import { PageShell } from '@/components/layout/page-shell';
import { TextMarquee } from '@/components/ui/text-marquee';
import { about, testimonials } from '@/content/about';
import styles from './about.module.css';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <PageShell back={{ label: 'Home', href: '/' }}>
      <div className={styles.about}>
        <AboutIntro />
        {testimonials.length > 0 && <Testimonials />}
        <Experience />
        <TextMarquee phrases={about.services} duration={68} />
      </div>
    </PageShell>
  );
}
