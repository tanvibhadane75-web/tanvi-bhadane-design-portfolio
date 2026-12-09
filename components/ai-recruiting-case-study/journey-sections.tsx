import { CaseSection, Paragraph } from './primitives';
import { SystemUserFlowsDiagram } from './flow-diagrams';

export function MappingSection() {
  return (
    <CaseSection id="mapping-the-experience" number="04" title="Mapping the Experience">
      <Paragraph>
        Before moving into interface layout, I mapped how a single System Entry Point branches into the Recruiter workspace and the Candidate voice interview experience. Use the three views below to inspect the overall system branching or step through each role individually.
      </Paragraph>
      <SystemUserFlowsDiagram />
      <Paragraph>
        Seeing both journeys side by side made it clear where recruiters needed dense, scannable control and where candidates needed calm, single-task guidance.
      </Paragraph>
    </CaseSection>
  );
}

export { SketchesAndWireframesSection } from './wireframes-section';
