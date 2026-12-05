import { CaseSection, CaseSubsection, BulletList, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';

const sketchScreens = [
  'Recruiter Dashboard',
  'Create Interview',
  'All Interviews',
  'Interview Details & AI Feedback',
  'Candidate Interview',
  'Candidate Voice Interview',
];

const wireframeScreens = [
  'Recruiter Dashboard',
  'Create Interview',
  'All Interviews',
  'Interview Details & AI Feedback',
  'Candidate Interview — Instructions',
  'Candidate Voice Interview — AI Speaking',
  'Interview Completed',
];

export function MappingSection() {
  return (
    <CaseSection id="mapping-the-experience" title="05. Mapping the Experience">
      <Paragraph>
        Before moving into interface design, I mapped the overall experience using hand-drawn flowcharts.
      </Paragraph>
      <Paragraph>
        This helped me understand how the different parts of the product connect and what steps each user needs to follow.
      </Paragraph>
      <CaseSubsection title="01 — Overall System Flow">
        <Paragraph>
          The overall system flow helped me visualise the relationship between the recruiter and candidate experiences and understand
          the broader journey through the product.
        </Paragraph>
        <ImagePlaceholder label="Overall System Flow" aspectClassName="aspect-[16/9]" />
      </CaseSubsection>
      <CaseSubsection title="02 — Recruiter User Flow">
        <Paragraph>
          The recruiter flow focused on the steps involved in accessing the dashboard, creating interviews, managing interview information
          and reviewing candidate feedback.
        </Paragraph>
        <ImagePlaceholder label="Recruiter User Flow" aspectClassName="aspect-[16/9]" />
      </CaseSubsection>
      <CaseSubsection title="03 — Candidate User Flow">
        <Paragraph>
          The candidate flow mapped the journey from receiving interview instructions to participating in the voice interview and reaching
          the completion screen.
        </Paragraph>
        <ImagePlaceholder label="Candidate User Flow" aspectClassName="aspect-[16/9]" />
      </CaseSubsection>
      <Paragraph>Mapping these journeys gave me a clearer structure for planning the interface screens.</Paragraph>
    </CaseSection>
  );
}

export function SketchesAndWireframesSection() {
  return (
    <CaseSection id="paper-to-wireframes" title="06. From Paper Sketches to Digital Wireframes">
      <Paragraph>Once the user journeys were mapped, I started exploring the screen structure.</Paragraph>
      <Paragraph>
        I began with hand-drawn sketches to quickly explore possible layouts and decide what information each screen should contain.
      </Paragraph>
      <CaseSubsection title="Hand-Drawn Sketches">
        <Paragraph>I explored the initial layouts for:</Paragraph>
        <BulletList items={sketchScreens} />
        <div className="grid gap-5 md:grid-cols-2">
          {sketchScreens.map((screen) => (
            <ImagePlaceholder key={screen} label={`Hand-drawn sketch: ${screen}`} />
          ))}
        </div>
      </CaseSubsection>
      <CaseSubsection title="Digital Low-Fidelity Wireframes">
        <Paragraph>
          After exploring the layouts on paper, I translated the ideas into digital wireframes in Figma.
        </Paragraph>
        <Paragraph>
          This helped me organise the content, understand screen hierarchy and explore how users would navigate through the product.
        </Paragraph>
        <Paragraph>The digital wireframes covered:</Paragraph>
        <BulletList items={wireframeScreens} />
        <div className="grid gap-5 md:grid-cols-2">
          {wireframeScreens.map((screen) => (
            <ImagePlaceholder key={screen} label={`Digital wireframe: ${screen}`} />
          ))}
        </div>
      </CaseSubsection>
      <Paragraph>
        Moving from sketches to digital wireframes helped me refine the structure before developing the visual design.
      </Paragraph>
    </CaseSection>
  );
}
