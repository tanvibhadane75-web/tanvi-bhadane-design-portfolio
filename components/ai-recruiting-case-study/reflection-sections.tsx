import { BulletList, CaseSection, CaseSubsection, Paragraph } from './primitives';

const contributions = [
  'Exploring the product concept and its two main user journeys.',
  'Mapping the overall system, recruiter and candidate flows.',
  'Planning the structure and content of the interface screens.',
  'Creating initial hand-drawn sketches.',
  'Developing digital low-fidelity wireframes.',
  'Exploring the visual direction and design system in Figma.',
  'Creating high-fidelity UI screens.',
  'Contributing to frontend development.',
  'Collaborating with the team throughout the project.',
];

const learnings = [
  'Understand the problem before planning the interface.',
  'Consider the different needs of multiple user groups.',
  'Map user journeys before designing individual screens.',
  'Move from rough sketches to structured digital wireframes.',
  'Use reusable components to maintain design consistency.',
  'Think about how interface decisions support the overall product experience.',
  'Connect design thinking with frontend development.',
];

export function RoleSection() {
  return (
    <CaseSection id="my-contribution" number="07" title="My Contribution">
      <Paragraph>This was a four-member academic team project during my Fourth Year, Semester 1.</Paragraph>
      <Paragraph>
        My primary focus was understanding the product from a user and interface perspective, particularly the challenges associated with
        initial candidate screening.
      </Paragraph>
      <Paragraph>My contributions included:</Paragraph>
      <BulletList items={contributions} />
      <Paragraph>
        My work involved both product understanding and interface exploration, with additional involvement in frontend development.
      </Paragraph>
    </CaseSection>
  );
}

export function LearningSection() {
  return (
    <CaseSection id="reflection" number="08" title="Reflection">
      <CaseSubsection title="Key learnings">
        <Paragraph>
          Working on this project helped me understand that designing a product involves more than creating visually appealing screens.
        </Paragraph>
        <Paragraph>I learned to:</Paragraph>
        <BulletList items={learnings} />
        <Paragraph>
          One of my biggest takeaways was understanding how important the initial planning stage is in the design process.
        </Paragraph>
        <Paragraph>
          Mapping the recruiter and candidate journeys helped me see the product as a complete experience rather than a collection of
          individual screens.
        </Paragraph>
      </CaseSubsection>
      <CaseSubsection title="Future improvements">
        <Paragraph>
          If I continue developing this project, I would like to gather feedback from actual recruiters and candidates, conduct usability
          testing and refine the experience based on their feedback.
        </Paragraph>
        <p className="max-w-3xl text-sm italic leading-relaxed text-[#e6c7a8]">
          Note: These decisions represent the design intentions explored in the interface, rather than usability outcomes validated through
          testing.
        </p>
      </CaseSubsection>
      <p className="font-serif-display text-2xl text-[#f5efe5]">Designing with purpose, one screen at a time.</p>
    </CaseSection>
  );
}
