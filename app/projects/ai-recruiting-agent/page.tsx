import type { Metadata } from 'next';
import { AiRecruitingCaseStudy } from '@/components/ai-recruiting-case-study';

const title = 'AI Recruiter Voice Agent — Tanvi Bhadane';
const description =
  'Exploring a smarter way to approach initial candidate screening through AI-powered voice interviews.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article' },
};

export default function AiRecruiterVoiceAgentPage() {
  return <AiRecruitingCaseStudy />;
}
