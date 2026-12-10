import { designDecisions } from './data';
import { CaseSection, JournalNote, Paragraph } from './primitives';

export function DesignDecisionsSection() {
  return (
    <CaseSection id="design-decisions" number="10" title="Key interface decisions">
      <div className="grid gap-4 md:grid-cols-2">
        {designDecisions.map((item) => (
          <div key={item.num} className="flex flex-col gap-2 border border-white/15 bg-[#221d19] p-5">
            <span className="font-hand text-lg text-[#E9D18E]">{item.num}</span>
            <h3 className="font-serif-display text-xl text-[#f5efe5]">{item.title}</h3>
            <p className="text-sm leading-relaxed text-[#d5cec5]">{item.description}</p>
          </div>
        ))}
      </div>
    </CaseSection>
  );
}

export function ContributionSection() {
  return (
    <CaseSection id="my-contribution" number="12" title="My actual contribution">
      <JournalNote label="project origin & retrospective ux/ui scope">
        <p className="font-medium">
          BioTrack began as an academic team project. My exact original implementation responsibilities are not documented in the material available to me. The user flows, wireframes, high-fidelity screens and design system shown here were created later as a retrospective UX/UI exploration in Google Stitch.
        </p>
      </JournalNote>

      <div className="border border-white/15 bg-[#221d19] p-5 md:p-6">
        <p className="font-hand text-lg text-[#D9B7A5]">what this case study represents</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#d5cec5] md:text-base">
          Rather than claiming original backend or full-stack ownership of every dashboard, this case study presents a retrospective UX/UI exploration in Google Stitch examining how role-separated interfaces can clarify handoffs—with the driver QR scanning screen kept strictly as a proposed mobile concept and all metrics, hospital details, and names marked as illustrative sample data.
        </p>
      </div>
    </CaseSection>
  );
}

export function ReflectionSection() {
  return (
    <CaseSection id="reflection" number="13" title="Reflection and future improvements">
      <div className="flex max-w-3xl flex-col gap-4">
        <Paragraph>
          Working through the different roles made me think about how much information each person actually needs. The hospital staff experience centres on registration and tracking, the driver concept keeps scanning as the main action, and the administrator experience brings management and reporting together.
        </Paragraph>
        <Paragraph>
          If I continued developing this project, I would want to test the flows with people who handle biomedical waste collection and refine the screens based on what they find difficult.
        </Paragraph>
      </div>
      <div className="pt-2">
        <a
          href="https://www.figma.com/design/pQcHPQ8Dj1rwQ7u72P71ih/Workspace?node-id=1-1833&t=hJfdfHu3UiIChulR-1"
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
