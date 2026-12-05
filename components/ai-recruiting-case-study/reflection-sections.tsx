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

export function DecisionsSection() {
  return (
    <CaseSection id="key-design-decisions" title="09. Key Design Decisions">
      <Paragraph>During the design process, I focused on a few important interface decisions.</Paragraph>
      <CaseSubsection title="Separate Experiences for Different Users">
        <Paragraph>
          Recruiters and candidates have different goals, so I explored separate interfaces for each user group rather than combining
          everything into one experience.
        </Paragraph>
      </CaseSubsection>
      <CaseSubsection title="Organised Recruiter Navigation">
        <Paragraph>
          The recruiter interface uses dedicated sections for Dashboard, Create Interview, All Interviews and Profile to keep the main
          navigation organised.
        </Paragraph>
      </CaseSubsection>
      <CaseSubsection title="Clear Information Hierarchy">
        <Paragraph>
          I structured information according to its purpose so recruiters could distinguish between interview records, individual
          candidate details and feedback.
        </Paragraph>
      </CaseSubsection>
      <CaseSubsection title="Understandable Voice Interaction">
        <Paragraph>
          The candidate voice interview interface explores clear speaking and listening states so candidates can understand what is
          happening during the interaction.
        </Paragraph>
      </CaseSubsection>
      <CaseSubsection title="Consistent Components">
        <Paragraph>
          Reusable components and a consistent visual language helped maintain continuity across the different screens.
        </Paragraph>
      </CaseSubsection>
      <Paragraph>
        These decisions represent the design intentions explored in the interface, rather than usability outcomes validated through
        testing.
      </Paragraph>
    </CaseSection>
  );
}

export function RoleSection() {
  return (
    <CaseSection id="my-role" title="10. My Role & Contribution">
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
    <CaseSection id="what-i-learned" title="11. What I Learned">
      <Paragraph>
        Working on this project helped me understand that designing a product involves more than creating visually appealing screens.
      </Paragraph>
      <Paragraph>I learned to:</Paragraph>
      <BulletList items={learnings} />
      <CaseSubsection title="Reflection">
        <Paragraph>
          One of my biggest takeaways was understanding how important the initial planning stage is in the design process.
        </Paragraph>
        <Paragraph>
          Mapping the recruiter and candidate journeys helped me see the product as a complete experience rather than a collection of
          individual screens.
        </Paragraph>
        <Paragraph>
          If I continue developing this project, I would like to gather feedback from actual recruiters and candidates, conduct usability
          testing and refine the experience based on their feedback.
        </Paragraph>
      </CaseSubsection>
      <p className="font-serif-display text-2xl text-[#f5efe5]">Designing with purpose, one screen at a time.</p>
    </CaseSection>
  );
}
