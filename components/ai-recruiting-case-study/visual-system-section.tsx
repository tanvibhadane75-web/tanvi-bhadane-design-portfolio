import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';

const assetBase = '/projects/ai-recruiting-agent/visual-system';

export function VisualSystemSection() {
  return (
    <CaseSection id="design-system" number="06" title="Design System">
      <Paragraph>
        After planning the screen layouts, I explored a consistent visual direction for the product. The design system helped bring the
        different screens together and maintain consistency across recruiter and candidate interfaces.
      </Paragraph>
      <CaseSubsection title="Brand Assets">
        <Paragraph>The brand assets established the visual identity of the product.</Paragraph>
        <ImagePlaceholder label="Brand Assets" src={`${assetBase}/brand-assets.png`} aspectClassName="aspect-[16/10]" />
      </CaseSubsection>
      <CaseSubsection title="Components">
        <Paragraph>I organised reusable interface elements to maintain consistency across screens.</Paragraph>
        <ImagePlaceholder label="Components" src={`${assetBase}/components.png`} aspectClassName="aspect-[16/10]" />
      </CaseSubsection>
      <CaseSubsection title="Design System">
        <Paragraph>The design system brought together the visual styles and reusable elements used throughout the interface.</Paragraph>
        <ImagePlaceholder label="Design System" src={`${assetBase}/design-system.png`} aspectClassName="aspect-[16/10]" />
      </CaseSubsection>
      <Paragraph>The intention was to create an interface that felt consistent, organised and easy to understand.</Paragraph>
    </CaseSection>
  );
}
