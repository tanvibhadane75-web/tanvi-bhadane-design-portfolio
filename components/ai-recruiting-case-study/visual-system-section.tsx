import { CaseSection, CaseSubsection, Paragraph } from './primitives';
import { ImagePlaceholder } from './image-placeholder';
import type { LightboxImage } from './image-lightbox';

const assetBase = '/projects/ai-recruiting-agent/visual-system';

const visualSystemGallery: LightboxImage[] = [
  {
    src: `${assetBase}/brand-assets.png`,
    alt: 'Brand assets board showing typography, color tokens, and visual direction for AI Recruiter Voice Agent',
    title: 'Brand Assets',
    caption: 'Visual identity, accent palette, and typography foundation for the retrospective Figma redesign.',
  },
  {
    src: `${assetBase}/components.png`,
    alt: 'Reusable UI component library including buttons, status pills, cards, and inputs',
    title: 'Components',
    caption: 'Reusable buttons, status tags, form inputs, and card components shared across recruiter and candidate screens.',
  },
  {
    src: `${assetBase}/design-system.png`,
    alt: 'Design system overview uniting styles, spacing, and interface patterns',
    title: 'Design System',
    caption: 'Unified design tokens and layout patterns supporting a consistent desktop workspace.',
  },
];

export function VisualSystemSection() {
  return (
    <CaseSection id="design-system" number="06" title="Design System">
      <Paragraph>
        Before building the retrospective high-fidelity desktop screens in Figma, I established a lightweight visual system so the recruiter workspace and candidate voice room felt like one cohesive product despite serving very different tasks.
      </Paragraph>
      <CaseSubsection title="Brand Assets">
        <Paragraph>
          A calm neutral canvas paired with a violet primary accent and soft status tints keeps long review tables readable while highlighting primary actions and active voice states.
        </Paragraph>
        <ImagePlaceholder
          label="Brand Assets"
          src={visualSystemGallery[0].src}
          alt={visualSystemGallery[0].alt}
          caption={visualSystemGallery[0].caption}
          aspectClassName="aspect-[16/10]"
          galleryItems={visualSystemGallery}
          galleryIndex={0}
        />
      </CaseSubsection>
      <CaseSubsection title="Components">
        <Paragraph>
          Standardized status badges, metric cards, form fields, and action buttons helped maintain predictable interaction cues across all seven desktop screens.
        </Paragraph>
        <ImagePlaceholder
          label="Components"
          src={visualSystemGallery[1].src}
          alt={visualSystemGallery[1].alt}
          caption={visualSystemGallery[1].caption}
          aspectClassName="aspect-[16/10]"
          galleryItems={visualSystemGallery}
          galleryIndex={1}
        />
      </CaseSubsection>
      <CaseSubsection title="Design System">
        <Paragraph>
          Bringing typography scales, spacing rules, and reusable states into one system allowed rapid iteration across the recruiter dashboard and candidate interview views.
        </Paragraph>
        <ImagePlaceholder
          label="Design System"
          src={visualSystemGallery[2].src}
          alt={visualSystemGallery[2].alt}
          caption={visualSystemGallery[2].caption}
          aspectClassName="aspect-[16/10]"
          galleryItems={visualSystemGallery}
          galleryIndex={2}
        />
      </CaseSubsection>
    </CaseSection>
  );
}
