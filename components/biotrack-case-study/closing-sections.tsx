import { BulletList } from '@/components/ai-recruiting-case-study/primitives';
import { BIOTRACK_FIGMA_URL } from './data';
import { CaseSection, JournalNote } from './primitives';

const documentedWork = [
  'Mapping system and user flows across three roles (4 flowcharts)',
  'Creating eight low-fidelity wireframes',
  'Designing eight high-fidelity screen concepts in Google Stitch',
  'Creating the visual design system (colours, typography, status badges, and tables)',
  'Exploring how hospital staff, collection drivers, and administrators use the system',
];

const reflectionPoints = [
  {
    label: 'Designing for different user roles',
    text: 'Hospital staff, pickup drivers, and admins need very different views. Giving drivers a simple proposed scan screen while keeping detailed management tables inside admin views prevents screens from feeling crowded.',
  },
  {
    label: 'Why clear status & QR visibility matter',
    text: 'Showing collection status badges clearly and placing the QR code right beside the container form helps staff notice missing details or delayed pickups right away.',
  },
  {
    label: 'What I would do next',
    text: 'I have not tested these flows with hospital workers, pickup drivers, or facility admins yet. Conducting feedback sessions and usability tests with real users would be my next step to refine the handoff flow.',
  },
];

export function ContributionAndReflectionSection() {
  return (
    <CaseSection id="contribution-and-reflection" number="07" title="My Contribution &amp; Reflection">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <h3 className="font-serif-display text-2xl text-[#f5efe5]">My Contribution</h3>
          <JournalNote label="academic project vs. retrospective stitch work">
            <p>
              BioTrack began as an academic team project. The flows, wireframes, eight high-fidelity
              screens, and design system shown here were created later as a retrospective UX/UI
              exploration in Google Stitch—I am not claiming original backend development or
              implementation of these dashboards.
            </p>
          </JournalNote>
          <BulletList items={documentedWork} />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <h3 className="font-serif-display text-2xl text-[#f5efe5]">My Reflection</h3>
          <div className="flex flex-col gap-4">
            {reflectionPoints.map((item) => (
              <div key={item.label} className="border border-white/15 bg-[#221d19] p-5">
                <p className="font-hand text-lg text-[#D9B7A5]">{item.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d5cec5]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2">
        <a
          href={BIOTRACK_FIGMA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 bg-[#E9D18E] px-5 py-2.5 text-sm font-medium tracking-wide !text-[#2b2620] transition-colors hover:bg-[#D9B7A5]"
        >
          View Figma Design <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </CaseSection>
  );
}
