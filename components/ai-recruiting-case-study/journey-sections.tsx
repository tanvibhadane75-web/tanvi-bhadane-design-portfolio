import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';

const assetBase = '/projects/ai-recruiting-agent';

const flowcharts = [
  {
    title: 'Overall System Flow',
    description:
      'The overall system flow helped me visualise the relationship between the recruiter and candidate experiences and understand the broader journey through the product.',
  },
  {
    title: 'Recruiter User Flow',
    description:
      'The recruiter flow focused on the steps involved in accessing the dashboard, creating interviews, managing interview information and reviewing candidate feedback.',
  },
  {
    title: 'Candidate User Flow',
    description:
      'The candidate flow mapped the journey from receiving interview instructions to participating in the voice interview and reaching the completion screen.',
  },
];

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

function SketchWireframePair({ title, sketch, wireframe }: { title: string; sketch?: string; wireframe?: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-serif-display text-2xl text-[#f5efe5]">{title}</h3>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <p className="font-hand text-lg text-[#e6c7a8]">Hand-drawn sketch</p>
          <ImagePlaceholder label={`Hand-drawn sketch: ${title}`} src={sketch} />
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-hand text-lg text-[#e6c7a8]">Digital low-fidelity wireframe</p>
          <ImagePlaceholder label={`Digital wireframe: ${title}`} src={wireframe} />
        </div>
      </div>
    </div>
  );
}

export function MappingSection() {
  return (
    <CaseSection id="mapping-the-experience" number="03" title="Mapping the Experience">
      <Paragraph>Before moving into interface design, I mapped the overall experience using hand-drawn flowcharts.</Paragraph>
      <Paragraph>
        This helped me understand how the different parts of the product connect and what steps each user needs to follow.
      </Paragraph>
      {flowcharts.map((flow, index) => (
        <CaseSubsection key={flow.title} title={`0${index + 1} — ${flow.title}`}>
          <Paragraph>{flow.description}</Paragraph>
          <ImagePlaceholder label={`${flow.title} (digital flowchart)`} aspectClassName="aspect-[16/9]" />
        </CaseSubsection>
      ))}
      <Paragraph>Mapping these journeys gave me a clearer structure for planning the interface screens.</Paragraph>
    </CaseSection>
  );
}

export function SketchesAndWireframesSection() {
  return (
    <CaseSection id="wireframing" number="04" title="Wireframing">
      <Paragraph>Once the user journeys were mapped, I started exploring the screen structure.</Paragraph>
      <Paragraph>
        I began with hand-drawn sketches to quickly explore possible layouts and decide what information each screen should contain.
      </Paragraph>
      <Paragraph>
        After exploring the layouts on paper, I translated the ideas into digital wireframes in Figma. This helped me organise the content,
        understand screen hierarchy and explore how users would navigate through the product.
      </Paragraph>
      <div className="flex flex-col gap-12">
        {screenPairs.map((pair) => (
          <SketchWireframePair key={pair.title} {...pair} />
        ))}
      </div>
      <Paragraph>Moving from sketches to digital wireframes helped me refine the structure before developing the visual design.</Paragraph>
    </CaseSection>
  );
}
