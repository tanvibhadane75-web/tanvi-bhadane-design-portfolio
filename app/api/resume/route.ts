import { NextResponse } from 'next/server';
import {
  achievements,
  certifications,
  extracurricularActivities,
  profile,
  resume,
  skills,
} from '@/lib/content';

export async function GET() {
  const lines: string[] = [
    profile.name.toUpperCase(),
    profile.targetRole,
    `${profile.location} | ${profile.phone} | ${profile.email}`,
    `Portfolio: ${profile.portfolio}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    '',
    'PROFESSIONAL SUMMARY',
    'Engineering graduate (B.Tech ENTC, Diploma in IT) transitioning into UX/UI and Product Design. Experienced in mapping user flows, wireframing, designing reusable component systems and crafting multi-role interfaces in Figma and Google Stitch, backed by internship experience in frontend development (Next.js, TypeScript, Tailwind CSS) and data analysis (Python, SQL, Excel).',
    '',
    'DESIGN & TECHNICAL SKILLS',
    ...skills.map((group) => `${group.group}: ${group.items.join(', ')}`),
    '',
    'SELECTED UX/UI & PRODUCT PROJECTS',
    'AI Recruiter Voice Agent (Academic Team Project · 4 Members)',
    'Role: UI/UX Designer & Researcher | Product Development',
    '- Conducted secondary research into first-round recruiter screening and candidate voice interview workflows.',
    '- Created overall system flow, recruiter and candidate user flows, paper sketches, wireframes, design system, 7 retrospective 1440px Figma screens and frontend UI in Next.js, React and TypeScript.',
    '',
    'NextGen School (LMS) (Multi-Role Web Platform · Grades 4-9)',
    'Role: UI Designer & Frontend Developer | User Flow Design',
    '- Designed role-separated user flows and visual hierarchy across Student, Teacher, Institution and Admin portals.',
    '- Implemented interactive frontend screens in Next.js 15, React, TypeScript and Tailwind CSS.',
    '',
    'Smart Biomedical Waste Management System (BioTrack)',
    'Role: UX/UI Design Case Study (Retrospective Google Stitch Redesign · Original Academic Role To Be Confirmed)',
    '- Created retrospective overall system flow, role user flows, 8 low-fidelity wireframes, 8 high-fidelity screens (including a proposed driver mobile QR scanning concept) and a clinical design system in Google Stitch.',
    '',
    'RELEVANT EXPERIENCE',
    ...resume.experience.flatMap((item) => [
      `${item.title} | ${item.place}`,
      `- ${item.detail}`,
    ]),
    '',
    'LEADERSHIP & EXTRACURRICULAR ACTIVITIES',
    ...extracurricularActivities.map((item) => `${item.title} | ${item.place}`),
    '',
    'EDUCATION',
    ...resume.education.map((item) => `${item.title} | ${item.place} | ${item.detail}`),
    '',
    'CERTIFICATIONS & ACHIEVEMENTS',
    ...certifications.map((cert) => `${cert.course} | ${cert.issuedBy} (${cert.platform}, ${cert.date})`),
    ...achievements.map((item) => `${item.title} | ${item.place} - ${item.detail}`),
  ];

  const text = lines.join('\n');

  return new NextResponse(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Tanvi-Bhadane-Resume.txt"',
    },
  });
}
