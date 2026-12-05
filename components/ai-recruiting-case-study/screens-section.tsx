import { CaseSection, Paragraph, StickyNote } from './primitives';
import { ImagePlaceholder } from './image-placeholder';

const screenAssetBase = '/images/ai-recruiting/high-fidelity';

type Screen = {
  title: string;
  label: string;
  src: string;
  descriptions: string[];
};

const recruiterScreens: Screen[] = [
  {
    title: '01 — Recruiter Dashboard',
    label: 'Recruiter Dashboard',
    src: `${screenAssetBase}/01-recruiter-dashboard.png`,
    descriptions: [
      'The dashboard provides an overview of the recruiter experience and acts as the main starting point.',
      'It brings important interview-related information into one place and provides navigation to the main sections of the product.',
    ],
  },
  {
    title: '02 — Create Interview',
    label: 'Create Interview',
    src: `${screenAssetBase}/02-create-interview.png`,
    descriptions: [
      'This screen allows recruiters to set up an interview by entering the required interview information.',
      'The layout focuses on presenting the available fields in a clear and organised structure.',
    ],
  },
  {
    title: '03 — All Interviews',
    label: 'All Interviews',
    src: `${screenAssetBase}/03-all-interviews.png`,
    descriptions: [
      'The All Interviews screen provides a central place to view interview records.',
      'The structured layout helps recruiters browse and keep track of interview information.',
    ],
  },
  {
    title: '04 — Interview Details & AI Feedback',
    label: 'Interview Details & AI Feedback',
    src: `${screenAssetBase}/04-interview-details-ai-feedback.png`,
    descriptions: [
      'This screen presents the details of an individual interview along with candidate information and AI-generated feedback.',
      'It is designed to help recruiters review the interview information from one place.',
    ],
  },
];

const candidateScreens: Screen[] = [
  {
    title: '05 — Candidate Interview Instructions',
    label: 'Candidate Interview Instructions',
    src: `${screenAssetBase}/05-candidate-interview-instructions.png`,
    descriptions: [
      'Before starting the interview, candidates are presented with an instructions screen.',
      'The purpose is to explain the interview process and help candidates understand what to expect before proceeding.',
    ],
  },
  {
    title: '06 — Candidate Voice Interview',
    label: 'Candidate Voice Interview',
    src: `${screenAssetBase}/06-candidate-voice-interview.png`,
    descriptions: [
      'The voice interview screen focuses on the interaction between the candidate and the AI interviewer.',
      'The interface explores different interview states, including when the AI is speaking and when it is listening.',
      'Visual indicators and microphone controls help communicate the interview interaction.',
    ],
  },
  {
    title: '07 — Interview Completed',
    label: 'Interview Completed',
    src: `${screenAssetBase}/07-interview-completed.png`,
    descriptions: [
      'After the candidate finishes the interview, the completion screen provides a clear confirmation.',
      'This gives the candidate a simple indication that the interview process has been completed.',
    ],
  },
];

function DesktopFrame({ src, label }: { src: string; label: string }) {
  return (
    <figure className="overflow-hidden border border-white/15 bg-[#2a2420] shadow-[0_18px_30px_-24px_rgba(0,0,0,.7)]">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#9c604e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E9D18E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8a9a7b]" />
      </div>
      <img src={src} alt={label} loading="lazy" className="block h-auto w-full" />
    </figure>
  );
}

function ScreenEntry({ screen }: { screen: Screen }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h3 className="font-serif-display text-2xl text-[#f5efe5]">{screen.title}</h3>
        {screen.descriptions.map((text) => (
          <Paragraph key={text}>{text}</Paragraph>
        ))}
      </div>
      <DesktopFrame label={screen.label} src={screen.src} />
    </div>
  );
}

export function HighFidelitySection() {
  return (
    <CaseSection id="final-ui" number="07" title="Final UI">
      <Paragraph>After exploring the layouts and visual system, I developed the high-fidelity screens in Figma.</Paragraph>
      <Paragraph>
        I grouped the final screens into two experiences: the recruiter dashboard and management journey, followed by the candidate
        interview journey.
      </Paragraph>

      <div className="flex flex-col gap-14">
        <div className="flex flex-col gap-10">
          <StickyNote>Recruiter Experience</StickyNote>
          {recruiterScreens.map((screen) => (
            <ScreenEntry key={screen.title} screen={screen} />
          ))}
        </div>

        <div className="flex flex-col gap-10 bg-[#221d19] p-6 ring-1 ring-[#E9D18E]/25 md:p-10">
          <StickyNote>Candidate Experience</StickyNote>
          {candidateScreens.map((screen) => (
            <ScreenEntry key={screen.title} screen={screen} />
          ))}
        </div>
      </div>
    </CaseSection>
  );
}
