import Link from 'next/link';
import { projects } from '@/lib/content';
import { CaseStudyLightboxProvider } from './image-lightbox';
import { CaseStudyHeader } from './header';
import { ProblemSection, ConceptSection } from './story-sections';
import { MappingSection, SketchesAndWireframesSection } from './journey-sections';
import { VisualSystemSection } from './visual-system-section';
import { HighFidelitySection } from './screens-section';
import { RoleSection, LearningSection } from './reflection-sections';

export function AiRecruitingCaseStudy() {
  const nextProject = projects[1];

  return (
    <CaseStudyLightboxProvider>
      <main className="case-file grid-paper min-h-svh px-5 py-10 md:px-8 md:py-16">
        <article className="mx-auto max-w-5xl">
          <Link href="/#projects" className="font-hand text-xl text-[#e6c7a8] transition-colors hover:text-[#E9D18E]">
            ← Back to Projects
          </Link>

          <CaseStudyHeader />

          <ProblemSection />
          <ConceptSection />
          <MappingSection />
          <SketchesAndWireframesSection />
          <VisualSystemSection />
          <HighFidelitySection />
          <RoleSection />
          <LearningSection />

          <nav className="mt-16 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2" aria-label="Navigate project case studies">
            <Link href="/#projects" className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E]">
              ← Back to Projects
            </Link>
            <Link href={`/projects/${nextProject.slug}`} className="font-hand text-lg text-[#e6c7a8] hover:text-[#E9D18E] sm:text-right">
              Next: {nextProject.title} →
            </Link>
          </nav>
        </article>
      </main>
    </CaseStudyLightboxProvider>
  );
}
