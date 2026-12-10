import type { Metadata } from 'next';
import { AiRecruitingCaseStudy } from '@/components/ai-recruiting-case-study';

const title = 'AI Recruiter Voice Agent | Tanvi Bhadane';
const description =
  'A case study on designing initial candidate screening through voice-based AI interviews for recruiters and candidates.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article' },
};

export default function AiRecruiterVoiceAgentPage() {
  return <AiRecruitingCaseStudy />;
}
