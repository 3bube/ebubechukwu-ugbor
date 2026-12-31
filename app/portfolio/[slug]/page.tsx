import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/layout/page-shell';
import { ProjectGallery } from '@/components/portfolio/project-gallery';
import { ProjectHeading } from '@/components/portfolio/project-heading';
import { ProjectPager } from '@/components/portfolio/project-pager';
import { ProjectStory } from '@/components/portfolio/project-story';
import { ProjectSummary } from '@/components/portfolio/project-summary';
import { TextMarquee } from '@/components/ui/text-marquee';
import { findProject, projects } from '@/content/projects';
import styles from './project.module.css';

type ProjectPageProps = { params: Promise<{ slug: string }> };

/** Builds one page per entry in content/projects.ts. Any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const found = findProject((await params).slug);
  if (!found) return {};
  const { title, summary, cover } = found.project;
  return { title, description: summary, openGraph: { title, images: [cover] } };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const found = findProject((await params).slug);
  if (!found) notFound();
  const { project, previous, next } = found;

  return (
    <PageShell back={{ label: 'Back', href: '/portfolio' }}>
      <article className={styles.project}>
        <ProjectHeading project={project} />
        <ProjectSummary project={project} />
        <ProjectGallery title={project.title} wide={project.gallery.slice(0, 2)} />
        <TextMarquee phrases={['Explore the full story']} duration={43} repeat={3} />
        <ProjectStory project={project} />
        <ProjectGallery
          title={project.title}
          wide={project.gallery.slice(2, 4)}
          pair={project.gallery.slice(4)}
        />
        <ProjectPager previous={previous} next={next} />
      </article>
    </PageShell>
  );
}
