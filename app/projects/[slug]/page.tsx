import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyPage } from '@/components/case-study-page';
import { allProjects } from '@/lib/content';

type PageProps = { params: Promise<{ slug: string }> };

function findProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: 'Project not found — Tanvi Bhadane' };

  return {
    title: `${project.title} — Tanvi Bhadane`,
    description: project.description,
    openGraph: { title: `${project.title} — Tanvi Bhadane`, description: project.description, type: 'article' },
  };
}

export default async function ProjectCaseFile({ params }: PageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return <CaseStudyPage project={project} />;
}
