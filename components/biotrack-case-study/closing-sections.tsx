import { designDecisions } from './data';
import { CaseSection, JournalNote, Paragraph } from './primitives';

export function DesignDecisionsSection() {
  return (
    <CaseSection id="design-decisions" number="10" title="A few decisions behind the interface">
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
      <JournalNote label="original academic project (to be confirmed)">
        <p className="font-medium">[Confirm and add my actual responsibilities in the original academic project.]</p>
      </JournalNote>

      <div className="border border-white/15 bg-[#221d19] p-5 md:p-6">
        <p className="font-hand text-lg text-[#D9B7A5]">retrospective ui design note</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#d5cec5] md:text-base">
          The BioTrack wireframes, high-fidelity screens, design system and flowcharts presented on this page were created in Google Stitch as a retrospective UI design exercise. They are not presented as my complete original academic implementation, and the driver QR scanning mobile interface is a proposed concept rather than an implemented application.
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
    </CaseSection>
  );
}
