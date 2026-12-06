import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';
import type { LightboxImage } from './image-lightbox';

const assetBase = '/projects/ai-recruiting-agent';

const flowcharts: Array<{
  title: string;
  src: string;
  alt: string;
  caption: string;
  description: string;
  aspectClassName: string;
}> = [
  {
    title: 'Overall System Flow',
    src: `${assetBase}/flows/overall-system-flow.webp`,
    alt: 'Hand-drawn overall system flowchart showing how the Recruiter, AI interview process, Candidate, and Recruiter review results connect',
    caption: 'Hand-drawn system flow connecting interview creation, AI voice screening, candidate responses, and recruiter review.',
    description:
      'Before designing individual screens, I sketched the end-to-end system flow to clarify how interview setup data moves into the AI voice session and returns to the recruiter as structured feedback and scores.',
    aspectClassName: 'aspect-[3/4] max-w-xl',
  },
  {
    title: 'Recruiter User Flow',
    src: `${assetBase}/flows/recruiter-user-flow.webp`,
    alt: 'Hand-drawn recruiter user flowchart from Recruiter login and dashboard through Create interview, Generate interview questions, All interviews, Interview detail, and Review AI feedback and score',
    caption: 'Hand-drawn recruiter flow from login and dashboard setup through question generation and AI feedback review.',
    description:
      'The recruiter flow broke the workspace down into clear sequential tasks: logging in, checking the dashboard, creating an interview with job details, generating questions, managing all interviews, and opening individual feedback details.',
    aspectClassName: 'aspect-[4/3] max-w-2xl',
  },
  {
    title: 'Candidate User Flow',
    src: `${assetBase}/flows/candidate-user-flow.webp`,
    alt: 'Hand-drawn candidate user flowchart from Open interview, View interview instruction, Check microphone and audio, Start AI voice interview, Listen to AI questions, Respond to questions, and Complete interview',
    caption: 'Hand-drawn candidate flow emphasizing pre-flight microphone checks, voice turn-taking, and completion confirmation.',
    description:
      'For candidates, the goal was minimizing drop-off and uncertainty. Mapping each step highlighted the need for clear instructions and an explicit microphone/audio check before the voice agent starts asking questions.',
    aspectClassName: 'aspect-[4/3] max-w-2xl',
  },
];

const flowchartGallery: LightboxImage[] = flowcharts.map((flow, index) => ({
  src: flow.src,
  alt: flow.alt,
  title: `0${index + 1} — ${flow.title}`,
  caption: flow.caption,
}));

const screenPairs = [
  {
    title: 'Recruiter Dashboard',
    sketch: `${assetBase}/sketches/recruiter-dashboard.png`,
    wireframe: `${assetBase}/wireframes/recruiter-dashboard.png`,
  },
  {
    title: 'Create Interview',
    sketch: `${assetBase}/sketches/create-interview.png`,
  },
  {
    title: 'All Interviews',
    sketch: `${assetBase}/sketches/all-interviews.png`,
    wireframe: `${assetBase}/wireframes/all-interviews.png`,
  },
  {
    title: 'Interview Details & AI Feedback',
    sketch: `${assetBase}/sketches/interview-details.png`,
    wireframe: `${assetBase}/wireframes/interview-details.png`,
  },
  {
    title: 'Candidate Interview – Instructions',
    sketch: `${assetBase}/sketches/candidate-interview.png`,
    wireframe: `${assetBase}/wireframes/candidate-interview-instructions.png`,
  },
  {
    title: 'Candidate Voice Interview – Live',
    sketch: `${assetBase}/sketches/candidate-voice-interview.png`,
    wireframe: `${assetBase}/wireframes/candidate-voice-interview.png`,
  },
  {
    title: 'Interview Completed',
    wireframe: `${assetBase}/wireframes/interview-completed.png`,
  },
];

const sketchWireframeGallery: LightboxImage[] = screenPairs.flatMap((pair) => {
  const items: LightboxImage[] = [];
  if (pair.sketch) {
    items.push({
      src: pair.sketch,
      alt: `Hand-drawn sketch for ${pair.title}`,
      title: `${pair.title} — Hand-drawn sketch`,
      caption: `Early paper layout exploration for ${pair.title}.`,
    });
  }
  if (pair.wireframe) {
    items.push({
      src: pair.wireframe,
      alt: `Low-fidelity digital wireframe for ${pair.title}`,
      title: `${pair.title} — Low-fidelity wireframe`,
      caption: `Low-fidelity desktop wireframe establishing hierarchy for ${pair.title}.`,
    });
  }
  return items;
});

function getGalleryIndex(src?: string) {
  if (!src) return 0;
  const idx = sketchWireframeGallery.findIndex((item) => item.src === src);
  return idx >= 0 ? idx : 0;
}

function SketchWireframePair({ title, sketch, wireframe }: { title: string; sketch?: string; wireframe?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h3 className="font-serif-display text-2xl text-[#f5efe5]">{title}</h3>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-3">
          <p className="font-hand text-lg text-[#e6c7a8]">Hand-drawn sketch</p>
          <ImagePlaceholder
            label={`Hand-drawn sketch: ${title}`}
            src={sketch}
            galleryItems={sketchWireframeGallery}
            galleryIndex={getGalleryIndex(sketch)}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <p className="font-hand text-lg text-[#e6c7a8]">Digital low-fidelity wireframe</p>
          <ImagePlaceholder
            label={`Digital wireframe: ${title}`}
            src={wireframe}
            galleryItems={sketchWireframeGallery}
            galleryIndex={getGalleryIndex(wireframe)}
          />
        </div>
      </div>
    </div>
  );
}

export function MappingSection() {
  return (
    <CaseSection id="mapping-the-experience" number="04" title="Mapping the Experience">
      <Paragraph>
        Before moving into interface layout, I mapped the product architecture using three hand-drawn flowcharts — starting with the overall system loop and then detailing the recruiter and candidate journeys separately.
      </Paragraph>
      {flowcharts.map((flow, index) => (
        <CaseSubsection key={flow.title} title={`0${index + 1} — ${flow.title}`}>
          <Paragraph>{flow.description}</Paragraph>
          <figure className="flex flex-col gap-3">
            <ImagePlaceholder
              label={`${flow.title} (hand-drawn flowchart)`}
              src={flow.src}
              alt={flow.alt}
              caption={flow.caption}
              aspectClassName={flow.aspectClassName}
              galleryItems={flowchartGallery}
              galleryIndex={index}
            />
            <figcaption className="font-hand text-lg text-[#e6c7a8]">{flow.caption}</figcaption>
          </figure>
        </CaseSubsection>
      ))}
      <Paragraph>
        Seeing both journeys side by side made it clear where recruiters needed dense, scannable control and where candidates needed calm, single-task guidance.
      </Paragraph>
    </CaseSection>
  );
}

export function SketchesAndWireframesSection() {
  return (
    <CaseSection id="wireframing" number="05" title="Wireframing">
      <Paragraph>
        With the system and user flows defined, I moved into screen planning on paper first — sketching rough layouts to test what information belonged on each desktop view before locking anything into pixels.
      </Paragraph>
      <Paragraph>
        From there, I translated the sketches into low-fidelity wireframes in Figma to establish desktop hierarchy, navigation placement, and step progression across both journeys. These early explorations later informed the retrospective high-fidelity redesign.
      </Paragraph>
      <div className="flex flex-col gap-12">
        {screenPairs.map((pair) => (
          <SketchWireframePair key={pair.title} {...pair} />
        ))}
      </div>
      <Paragraph>
        Moving from paper sketches to digital wireframes exposed where forms felt crowded and where candidate voice controls needed stronger visual prominence before entering high-fidelity UI design.
      </Paragraph>
    </CaseSection>
  );
}
