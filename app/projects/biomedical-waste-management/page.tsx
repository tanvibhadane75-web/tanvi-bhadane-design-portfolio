import type { Metadata } from 'next';
import { BiotrackCaseStudy } from '@/components/biotrack-case-study';

const title = 'Smart Biomedical Waste Management System | Tanvi Bhadane';
const description =
  'BioTrack UX/UI case study: designing a clearer way to manage biomedical waste collection and tracking across hospital staff, drivers and administrators.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article' },
};

export default function BiomedicalWasteManagementPage() {
  return <BiotrackCaseStudy />;
}
