import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';

export function VisualSystemSection() {
  return (
    <CaseSection id="visual-language" title="07. Creating a Consistent Visual Language">
      <Paragraph>After planning the screen layouts, I explored a consistent visual direction for the product.</Paragraph>
      <Paragraph>
        The design system helped bring the different screens together and maintain consistency across recruiter and candidate interfaces.
      </Paragraph>
      <CaseSubsection title="Brand Assets">
        <Paragraph>The brand assets established the visual identity of the product.</Paragraph>
        <ImagePlaceholder label="Brand Assets" src="/projects/ai-recruiting-agent/visual-system/brand-assets.png" />
      </CaseSubsection>
      <CaseSubsection title="Components">
        <Paragraph>I organised reusable interface elements to maintain consistency across screens.</Paragraph>
        <Paragraph>
          These included the interface components visible in my Figma design, such as buttons, input fields, navigation elements, cards
          and other reusable elements.
        </Paragraph>
        <ImagePlaceholder label="Components" src="/projects/ai-recruiting-agent/visual-system/components.png" />
      </CaseSubsection>
      <CaseSubsection title="Design System">
        <Paragraph>
          The design system brought together the visual styles and reusable elements used throughout the interface.
        </Paragraph>
        <ImagePlaceholder label="Design System" src="/projects/ai-recruiting-agent/visual-system/design-system.png" />
      </CaseSubsection>
      <Paragraph>The intention was to create an interface that felt consistent, organised and easy to understand.</Paragraph>
    </CaseSection>
  );
}
