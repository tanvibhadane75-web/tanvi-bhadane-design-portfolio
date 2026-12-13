'use client';

import { Lock, ZoomIn } from 'lucide-react';
import {
  BulletList,
  CaseSection,
  CaseSubsection,
  Paragraph,
} from '@/components/ai-recruiting-case-study/primitives';
import { useCaseStudyLightbox, type LightboxImage } from '@/components/ai-recruiting-case-study/image-lightbox';

const publicScreens = [
  {
    src: '/projects/nextgen-school-lms/01-landing-hero.png',
    title: '01. Public Landing Page',
    alt: 'NextGen School public landing page hero with Grades 4-9 badge, Start Learning Now, and Browse Courses buttons',
    whatUserCanDo:
      'See what the platform teaches for Classes 4 to 9, jump into learning, or browse courses right away.',
    designDecision:
      'I used bright colours and clear Start Learning and Browse Courses buttons so students immediately know where to begin.',
  },
  {
    src: '/projects/nextgen-school-lms/02-landing-features-stats.png',
    title: '02. Features & Platform Highlights',
    alt: 'Four core NextGen School feature cards covering Fun Video Lessons, Interactive Quizzes, Earn Certificates, and Track Progress',
    whatUserCanDo:
      'Quickly understand the four main study features: video lessons, quizzes, certificates, and progress tracking.',
    designDecision:
      'I split the features into four simple cards with clear icons instead of long paragraphs so parents and students can scan them quickly.',
  },
  {
    src: '/projects/nextgen-school-lms/03-landing-ai-teaser-cta.png',
    title: '03. AI Buddy Teaser & Role Entry',
    alt: 'Meet Buddy Coming Soon card paired with Create Free Account and Join as Teacher buttons',
    whatUserCanDo:
      'Preview upcoming helper features and choose whether to sign up as a Student or join as a Teacher.',
    designDecision:
      'I separated Create Free Account and Join as Teacher side by side so different users start in the right onboarding flow.',
  },
  {
    src: '/projects/nextgen-school-lms/04-login-screen.png',
    title: '04. Login Screen',
    alt: 'NextGen School Login screen with Student & Teacher tab separated from Institution and Admin entry',
    whatUserCanDo:
      'Switch between Student & Teacher login and Institution login, reset a password, or open Admin login.',
    designDecision:
      'I put role tabs at the top of one login card so students, teachers, and schools do not get mixed up on separate URLs.',
  },
  {
    src: '/projects/nextgen-school-lms/05-register-student.png',
    title: '05. Student Registration Screen',
    alt: 'NextGen School registration form showing role selector, optional Institute dropdown, and Class 4-9 selector',
    whatUserCanDo:
      'Pick an account role, choose their class from 4 to 9 and optional school, and create an account with email verification.',
    designDecision:
      'I showed Class and Institute fields only when Student is selected so teacher and school signups stay shorter.',
  },
];

const galleryItems: LightboxImage[] = publicScreens.map((s) => ({
  src: s.src,
  alt: s.alt,
  title: s.title,
  caption: `${s.whatUserCanDo} ${s.designDecision}`,
}));

const authDashboards = [
  {
    role: 'Student Dashboard & Courses (/dashboard/student · /courses/[courseId] · /quizzes/[id])',
    purpose: 'Shows class-grouped courses, embedded video modules, step-by-step quizzes, and certificate downloads.',
  },
  {
    role: 'Teacher Portal (/dashboard/teacher · /courses/new · /enrollments)',
    purpose: 'Lets approved teachers build Class 4–9 courses, review student enrollment requests, and grade assignments.',
  },
  {
    role: 'Institution Overview (/dashboard/institution)',
    purpose: 'Gives partner schools cohort progress and completion charts across enrolled students.',
  },
  {
    role: 'Admin Approvals (/dashboard/admin)',
    purpose: 'Allows admins to approve pending teacher and school accounts and review newly created courses.',
  },
];

const myContributions = [
  'Understanding the requirements of Students, Teachers, Institutions, and Admins',
  'Planning user flows and journeys across onboarding, learning, and approval tasks',
  'Designing clear interface layouts for each role workspace',
  'Choosing colour combinations and role-based gradient accents to keep workspaces distinct',
  'Selecting typography and designing cards, buttons, tabs, and navigation elements',
  'Maintaining a consistent visual style across the platform',
];

const myReflections = [
  {
    title: 'Designing for students, teachers, and admins',
    text: 'Young students need clear, encouraging screens that highlight one action at a time, while teachers and admins need tidy queues for approvals and grading. Keeping those interfaces separate stopped any single page from feeling crowded.',
  },
  {
    title: 'Keeping consistency across four roles',
    text: 'Planning user flows alongside shared UI elements like cards, buttons, and navigation helped all four role portals feel connected while giving each user a distinct visual identity.',
  },
  {
    title: 'What I would improve next',
    text: 'Formal user interviews and usability tests were not conducted for this project. Testing the flows with Classes 4–9 students and school teachers would show whether registration and quiz screens feel natural in real classrooms.',
  },
];

export function LmsWalkthroughAndReflectionSections() {
  const { openGallery } = useCaseStudyLightbox();

  return (
    <>
      {/* 06 — FINAL DESIGNS */}
      <CaseSection id="final-designs" number="06" title="Final Designs">
        <Paragraph>
          Below are the five verified public screenshots from the live application at{' '}
          <a
            href="https://lms-school-rust.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#e6c7a8] text-[#e6c7a8] hover:text-[#E9D18E]"
          >
            lms-school-rust.vercel.app ↗
          </a>
          . All logged-in dashboards sit behind authentication, so I kept them documented below
          without creating fake screenshots.
        </Paragraph>

        <div className="flex flex-col gap-10">
          {publicScreens.map((screen, index) => (
            <article
              key={screen.src}
              className="flex flex-col gap-5 border border-white/15 bg-[#2a2420] p-4 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-display text-2xl text-[#f5efe5] md:text-3xl">
                  {screen.title}
                </h3>
                <span className="border border-[#E9D18E]/40 bg-[#221d19] px-2.5 py-0.5 font-hand text-sm text-[#E9D18E]">
                  Live Public Screenshot
                </span>
              </div>

              <button
                type="button"
                onClick={(event) => openGallery(galleryItems, index, event.currentTarget)}
                aria-label={`Inspect ${screen.title}`}
                className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border border-[#e2d9ce] bg-[#fffaf1] text-left focus-visible:outline-2 focus-visible:outline-[#E9D18E]"
              >
                <img
                  src={screen.src}
                  alt={screen.alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.01]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#b9a898]/85 bg-[#fffaf1]/95 px-2.5 py-1 font-hand text-sm !text-[#34312f]"
                >
                  <ZoomIn className="size-3.5" />
                  Zoom screen
                </span>
              </button>

              <dl className="case-note grid gap-4 bg-[#fffaf1] p-4 text-sm leading-relaxed text-[#4a4239] md:grid-cols-2 md:gap-6 md:p-5">
                <div>
                  <dt className="font-hand text-lg !text-[#8a5e4b]">What the user can do</dt>
                  <dd className="mt-1">{screen.whatUserCanDo}</dd>
                </div>
                <div>
                  <dt className="font-hand text-lg !text-[#8a5e4b]">Key design decision &amp; why</dt>
                  <dd className="mt-1">{screen.designDecision}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <CaseSubsection title="Authenticated Dashboards (Behind Login)">
          <Paragraph>
            Because the role dashboards require login sessions, they do not have public captures
            yet. Here is what each logged-in workspace handles inside the platform:
          </Paragraph>
          <div className="grid gap-4 md:grid-cols-2">
            {authDashboards.map((item) => (
              <div key={item.role} className="case-note border border-[#e2d9ce] bg-[#fffaf1] p-5">
                <div className="inline-flex items-center gap-1.5 font-hand text-base text-[#8a5e4b]">
                  <Lock className="size-3.5" aria-hidden="true" />
                  Auth-protected route
                </div>
                <h4 className="mt-1 font-serif-display text-lg text-[#221d19]">{item.role}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4a4239]">{item.purpose}</p>
              </div>
            ))}
          </div>
        </CaseSubsection>
      </CaseSection>

      {/* 07 — MY CONTRIBUTION & REFLECTION */}
      <CaseSection id="contribution-and-reflection" number="07" title="My Contribution &amp; Reflection">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <h3 className="font-serif-display text-2xl text-[#f5efe5]">My Contribution</h3>
            <p className="text-sm leading-relaxed text-[#e3dcd3]">
              My main contribution to this project was UI design and user flow planning. I worked on
              understanding the requirements of different users, such as students, teachers,
              institutions and administrators. Based on their needs, I planned their user journeys
              and designed the interface layouts. I also worked on the visual design, including
              colour combinations, typography, cards and navigation, to make the platform easy to
              understand and use.
            </p>
            <BulletList items={myContributions} />
            <div className="border border-white/15 bg-[#221d19] p-5 text-sm leading-relaxed text-[#d5cec5]">
              <p className="font-hand text-lg text-[#E9D18E]">Collaborative team scope</p>
              <p className="mt-1">
                This was an academic team project. My personal contribution stayed focused on UI
                design and user flow planning, while frontend engineering, backend APIs, database
                setup, and authentication were handled by the development side of the team.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <h3 className="font-serif-display text-2xl text-[#f5efe5]">My Reflection</h3>
            <div className="flex flex-col gap-4">
              {myReflections.map((item) => (
                <div key={item.title} className="border border-white/15 bg-[#221d19] p-5">
                  <p className="font-hand text-lg text-[#D9B7A5]">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#d5cec5]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CaseSection>
    </>
  );
}
