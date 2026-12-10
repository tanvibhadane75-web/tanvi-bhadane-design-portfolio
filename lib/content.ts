export const profile = {
  name: 'Tanvi Bhadane',
  firstName: 'Tanvi',
  role: 'Engineering graduate — technology, data & design',
  email: 'tanvibhadane75@gmail.com',
  phone: '+91 9356933719',
  linkedin: 'https://www.linkedin.com/in/tanvi-bhadane-b22907293/',
  github: 'https://github.com/tanvibhadane75-web',
  location: 'Pune, India',
};

export const hero = {
  heading: "Hello, I'm Tanvi!",
  intro: [
    "Hello, I'm Tanvi!",
    'An engineering graduate curious about people, products and design.',
    'I like understanding why people do things the way they do, spotting little problems and figuring out how to make things work better. With a background in engineering, data analysis and web development, I\'m exploring UX/UI and product design — where curiosity meets problem-solving.',
  ],
  status:
    'Currently learning data analytics, exploring UI/UX and looking for opportunities to grow, create and learn.',
  sideNote: 'currently exploring → data analytics & ui/ux',
};

export type DoodleKind = 'strings' | 'ukulele' | 'portrait' | 'palette' | 'sun' | 'book' | 'sparkle';

export const beyond = {
  heading: 'Beyond the Screen',
  subtitle: "A few things I enjoy when I'm not exploring ideas, designing or figuring things out.",
  groups: [
    {
      id: 'music',
      label: 'Music',
      annotation: 'Somewhere between a melody and a sketch...',
      items: ['Singing', 'Playing the ukulele'],
      doodle: 'strings' as DoodleKind,
    },
    {
      id: 'art',
      label: 'Art',
      annotation: 'Pencil, paper, patience.',
      items: ['Drawing portraits', 'Sketching', 'Painting'],
      doodle: 'portrait' as DoodleKind,
    },
    {
      id: 'moments',
      label: 'Little moments',
      annotation: 'Collecting little moments.',
      items: [
        'Capturing beautiful sunrises and sunsets',
        'Reading books, especially mythology',
        'Exploring creative things',
      ],
      doodle: 'sun' as DoodleKind,
    },
  ],
  closing: 'Stories, mythology and imagination.',
};

export const currently = [
  {
    index: '01',
    title: 'Learning data analytics',
    text: 'Exploring Python, SQL, data cleaning and visualisation.',
    note: 'slowly but surely',
  },
  {
    index: '02',
    title: 'Exploring UI/UX',
    text: 'Learning about design, visual hierarchy, layouts and user experiences.',
    note: 'every screen is a small argument',
  },
  {
    index: '03',
    title: 'Looking for opportunities',
    text: 'Interested in starting my professional journey in technology, data and design-related roles.',
    note: 'open to ideas',
  },
];

export const skills = [
  {
    group: 'Design',
    note: 'where things feel right',
    items: ['Figma', 'Canva', 'UI Design', 'Typography', 'Layout', 'Visual Design'],
  },
  {
    group: 'Development',
    note: 'where things get built',
    items: ['Python', 'SQL', 'HTML', 'CSS', 'PHP', 'FastAPI', 'Next.js'],
  },
  {
    group: 'Data & Analytics',
    note: 'where things make sense',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Data Cleaning', 'Data Analysis', 'PostgreSQL', 'MySQL'],
  },
  {
    group: 'Tools',
    note: 'the quiet helpers',
    items: ['Git', 'GitHub', 'VS Code', 'Excel', 'PowerPoint'],
  },
];

export type CaseStudyDetails = {
  projectType?: string;
  duration?: string;
  team?: string;
  role?: string;
  problem?: string;
  users?: string;
  existingProcess?: string;
  solution?: string;
  recruiterFlow?: string[];
  candidateFlow?: string[];
  informationArchitecture?: string[];
  workflow?: string[];
  features?: string[];
  contributions?: string[];
  technologies?: string[];
  designDecisions?: string[];
  learnings?: string;
  reflection?: string;
  visuals?: { src: string; alt: string; caption: string }[];
};

export type Project = {
  slug: string;
  number: string;
  category: string;
  timeline?: string;
  title: string;
  description: string;
  contribution: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  futureScope?: string;
  size: 'large' | 'medium' | 'small';
  coverNote: string;
  coverImage: string;
  caseStudy: CaseStudyDetails;
};

export const projects: Project[] = [
  {
    slug: 'ai-recruiting-agent',
    number: '01',
    category: 'UI/UX Design & Research',
    timeline: 'Fourth Year · Sem 1',
    title: 'AI Recruiter Voice Agent',
    description:
      'A dual-sided platform exploring how recruiters can set up structured first-round interviews while candidates speak with a voice-based AI interviewer.',
    contribution:
      'Secondary research, system and user flows, sketches, wireframes, Figma design system and high-fidelity screens (retrospective redesign), plus frontend UI implementation.',
    tags: ['Figma', 'Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'VAPI AI'],
    link: 'https://github.com/tanvibhadane75-web/ai_recuriting_agent',
    linkLabel: 'View project repository',
    size: 'large',
    coverNote: 'a more organised first conversation',
    coverImage: '/project-covers/ai-recruiting.png',
    caseStudy: {
      projectType: 'Academic Team Project',
      duration: 'Fourth Year – Semester 1',
      team: '4 Members',
      role: 'UI/UX Designer & Researcher | Product Development',
      problem: 'Recruiters spend time preparing first-round questions, arranging interviews and keeping track of candidate responses. The project explores how to make that first stage easier to organise.',
      users: 'Recruiters who set up and review interviews, and candidates who complete a voice-based interview.',
      existingProcess: 'Preparing questions, scheduling conversations and reviewing responses can leave recruiters managing several small tasks for each candidate.',
      solution: 'A platform where recruiters create interviews, generate questions and share a link. Candidates use that link to meet a voice-based AI interviewer.',
      recruiterFlow: ['Sign in', 'Dashboard', 'Create interview', 'Generate questions', 'Share link', 'Manage interviews', 'Review results'],
      candidateFlow: ['Receive link', 'Read instructions', 'Start voice interview', 'Answer questions', 'Complete interview', 'View feedback'],
      informationArchitecture: ['Recruiter dashboard', 'Create interview', 'Generate questions', 'Share interview link', 'Manage interviews', 'Results & feedback', 'Candidate instructions', 'Voice interview', 'Completion confirmation'],
      features: [
        'Recruiter dashboard and interview management',
        'Create interviews and generate interview questions',
        'Share a unique interview link with candidates',
        'Voice-based AI interview experience for candidates',
        'Interview results and AI feedback',
      ],
      contributions: [
        'Product understanding and secondary research',
        'Overall system flow, recruiter flow, and candidate flow',
        'Hand-drawn sketches and digital low-fidelity wireframes',
        'UI/UX design, design system, and retrospective high-fidelity screens in Figma',
        'Frontend development and team collaboration',
      ],
      technologies: ['Figma', 'Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'VAPI AI'],
      learnings: 'Recruiters and candidates arrive at the same link from very different places, so each flow had to make sense on its own. Mapping both journeys before drawing screens helped me see where their needs overlapped, and where the interface should stay out of the way.',
    },
  },
  {
    slug: 'nextgen-school-lms',
    number: '02',
    category: 'UI Design & Frontend Development',
    timeline: 'Web Platform · Grades 4–9',
    title: 'NextGen School – Learning Management System (LMS)',
    description:
      'A multi-role K-9 learning management platform (Grades 4–9) with dedicated portals for Students, Teachers, Institutions, and Admins — covering video-led courses, quizzes, assignments, enrollment approvals, and PDF certificates.',
    contribution:
      'UI Design, User Flow Design, and Frontend Development across public and role-based LMS screens.',
    tags: ['UI Design', 'User Flows', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'NextAuth'],
    link: 'https://lms-school-rust.vercel.app/',
    linkLabel: 'Open live site',
    size: 'large',
    coverNote: 'structured learning for four distinct school roles',
    coverImage: '/projects/nextgen-school-lms/01-landing-hero.png',
    caseStudy: {
      projectType: 'Multi-Role Web Application',
      role: 'UI Designer & Frontend Developer | User Flow Design',
      problem:
        'School learning platforms often struggle to balance playful engagement for younger learners (Grades 4–9) with structured course management, approvals, and progress visibility for teachers, institutions, and administrators.',
      users: 'Four distinct roles: Students (Class 4–9), Teachers, Institutions, and Platform Admins.',
      solution:
        'A role-aware web LMS built with Next.js App Router, Tailwind CSS, and NextAuth v5 that pairs an inviting public landing and OTP-verified onboarding flow with separate colour-coded workspaces per role.',
      workflow: [
        'Explore public landing page → login or register by role',
        'Student enrolls in class-grouped courses → watches modules, takes quizzes, submits assignments',
        'Teacher creates courses & approves enrollments · Institution tracks cohort progress · Admin moderates approvals',
        'Student earns PDF certificate verified on a public verification route',
      ],
      features: [
        'Role-based dashboards with distinct visual identities and sidebars',
        'OTP email verification & admin approval gate for teachers/institutions',
        'Video lesson course player, timed MCQ quizzes, and assignment grading',
        'Downloadable PDF certificates with public certificate verification URL',
      ],
      contributions: [
        'Designed user flows and role boundaries across onboarding and portal navigation',
        'Designed the UI hierarchy, colour tokens, and responsive layouts',
        'Implemented interactive frontend screens with Next.js 15, Tailwind CSS, and UI components',
      ],
      technologies: ['Figma', 'Next.js 15', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'NextAuth v5', 'Recharts'],
      learnings:
        'Designing for K-9 learners alongside adult educators requires separating visual tone cleanly between discovery, focused study, and administrative oversight.',
    },
  },
  {
    slug: 'biomedical-waste-management',
    number: '03',
    category: 'Full Stack Web & Database',
    title: 'Smart Biomedical Waste Management System',
    description:
      'A web portal using QR codes and PostgreSQL to track biomedical waste handoffs reliably across hospitals, staff, and collection drivers.',
    contribution:
      'Built role-based dashboards for administrators, hospital staff, and collection drivers.',
    futureScope:
      'Possible next steps include real-time alerts, compliance reports, analytics and support for more hospitals.',
    tags: ['Python', 'REST APIs', 'PostgreSQL', 'QR Code Integration', 'Vercel'],
    size: 'medium',
    coverNote: 'making every handoff count',
    coverImage: '/project-covers/biomedical-waste.png',
    caseStudy: {
      projectType: 'Web Application & Database Project',
      role: 'Dashboard & Web Application Development',
      problem: 'Hospitals need a reliable, traceable way to record biomedical waste handoffs instead of relying on manual tracking.',
      users: 'Three distinct operational roles: administrators overseeing records, hospital staff logging waste, and drivers handling transport.',
      solution: 'A web-based portal combining QR code checkpoints with PostgreSQL storage and separate role-based dashboards.',
      workflow: ['Log waste batch with QR code', 'Driver scans handoff', 'Store record in PostgreSQL', 'Admin reviews trail'],
      features: ['QR-code-supported waste tracking', 'Role-based dashboards for administrators, hospital staff and drivers', 'PostgreSQL data storage'],
      designDecisions: [
        'Separated views by role (admin, hospital staff, driver) so each user sees only the actions and records relevant to their handoff stage.',
        'Used QR code scanning to tie physical waste containers directly to persistent PostgreSQL records.',
      ],
      contributions: [
        'Built role-based dashboards for administrators, hospital staff, and drivers',
        'Connected waste-tracking workflows with backend APIs and PostgreSQL records',
      ],
      technologies: ['Python', 'REST APIs', 'PostgreSQL', 'QR code integration', 'Vercel'],
      learnings: 'Designing around physical handoffs requires tailoring each dashboard to the exact environment and responsibilities of each role.',
    },
  },
];

// Preserved routes kept accessible by direct URL while omitted from public Work showcases and navigation.
export const archivedProjects: Project[] = [
  {
    slug: 'campburger-food-ordering',
    number: '02',
    category: 'Mobile UI/UX Concept',
    title: 'CampBurger – Food Ordering App',
    description:
      'A mobile food-ordering concept focused on moving someone smoothly from browsing the menu to reviewing their cart and checking out.',
    contribution:
      'Designed the end-to-end mobile ordering flow and interface screens in Figma.',
    tags: ['Figma', 'UI/UX', 'Mobile'],
    link: 'https://www.figma.com/design/6dlNjMgQ3ocnTB9AhGPBCf/Camp-Burger',
    linkLabel: 'View in Figma',
    size: 'small',
    coverNote: 'a little more delight in every order',
    coverImage: '/project-covers/campburger.png',
    caseStudy: {
      projectType: 'UI/UX design project',
      role: 'UI/UX Designer (Mobile Ordering Flow)',
      problem: 'Ordering food on mobile can feel cluttered when item choices, cart updates, and checkout steps compete for attention.',
      users: 'Hungry mobile customers looking to browse items quickly, adjust quantities, and complete an order without friction.',
      solution: 'A focused mobile food-ordering flow in Figma that guides people cleanly from menu discovery through cart review to checkout.',
      workflow: ['Browse menu', 'Review cart', 'Continue to checkout'],
      features: ['Clear menu browsing and item hierarchy', 'Dedicated cart review step', 'Streamlined mobile checkout flow'],
      designDecisions: [
        'Kept the ordering sequence linear (menu → cart → checkout) so users always know which step comes next.',
        'Focused card layouts on clear food visuals, pricing, and primary action buttons without extra visual clutter.',
      ],
      contributions: [
        'Planned the mobile ordering flow from menu to checkout',
        'Designed the UI screens and visual layout in Figma',
      ],
      technologies: ['Figma', 'Mobile UI/UX'],
      learnings: 'Keeping mobile screens focused on one clear decision per step makes everyday flows feel lighter and easier to complete.',
    },
  },
  {
    slug: 'document-generator',
    number: '04',
    category: 'Web App & Database',
    title: 'Document Generator',
    description:
      'A college web application that generates Bonafide Certificates, Leaving Certificates, and Form 15A directly from a student roll number.',
    contribution:
      'Built the web application, lookup workflow, and MySQL database behind document generation.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    link: 'https://github.com/Student-section-project/DocumentGenerator',
    linkLabel: 'View project repository',
    size: 'medium',
    coverNote: 'less repetition, more room to focus',
    coverImage: '/project-covers/document-generator.png',
    caseStudy: {
      projectType: 'College Web Application',
      role: 'Web Application & Database Developer',
      problem: 'Creating standard student certificates manually forces administrative staff to re-enter the same student details repeatedly for every document.',
      users: 'College administrative staff preparing official student certificates and forms.',
      solution: 'A database-backed web application that pulls verified student details from a single roll number to generate formatted documents.',
      workflow: ['Enter a student roll number', 'Fetch student record from MySQL', 'Generate the required document'],
      features: ['Bonafide Certificate generation', 'Leaving Certificate generation', 'Form 15A generation'],
      designDecisions: [
        'Centered the workflow around a single roll-number lookup so staff do not have to re-type existing student records.',
        'Grouped the three core document templates (Bonafide, Leaving Certificate, Form 15A) behind a consistent form pattern.',
      ],
      contributions: [
        'Built the web interface using HTML, CSS, and Bootstrap',
        'Implemented the PHP document-generation logic and MySQL database queries',
      ],
      technologies: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
      learnings: 'Even simple internal tools save considerable effort when repetitive data entry is replaced by a single structured lookup.',
    },
  },
];

export const allProjects: Project[] = [...projects, ...archivedProjects];

export const resume = {
  education: [
    {
      title: 'B.Tech — Electronics & Telecommunication Engineering',
      place: 'Vishwakarma Institute of Information Technology, Pune',
      detail: 'CGPA 8.03',
    },
    {
      title: 'Diploma — Information Technology',
      place: 'Government Polytechnic, Nashik',
      detail: '',
    },
  ],
  experience: [
    {
      title: 'Data Analyst Intern',
      place: 'VidyaOps Labs Private Limited',
      detail: 'Cleaned and analysed business data and built dashboards.',
    },
    {
      title: 'Full Stack Web Developer Intern',
      place: 'Creator Research Pvt. Ltd.',
      detail: 'Built and shipped working web features.',
    },
  ],
};

export const achievements = [
  {
    title: '1st Prize — AGRITECH Conclave, VISHWACON 2024',
    place: 'International Conference, VIT Pune',
    detail: 'Awarded for developing an IoT-based Smart Cow Management System using RFID and ESP8266 for real-time livestock monitoring.',
    link: 'https://drive.google.com/drive/folders/1tG0uOb93VRGdlj6I4SdWpd1Lzx9tUyIy',
    linkLabel: 'View certificate',
  },
];

export const extracurricularActivities = [
  {
    title: 'Institute to Industry Connect (I2IC)',
    place: 'Design Lead · Aug 2024 – Aug 2025',
    detail: '',
    link: 'https://drive.google.com/drive/folders/14wdhiFQqTvImUAysPUN7NcKWKJSci0D_',
    linkLabel: 'View certificate',
  },
  {
    title: 'National Service Scheme (NSS)',
    place: 'Volunteer · Sep 2023 – Sep 2025',
    detail: '',
  },
  {
    title: 'Regional Industry Summit 2024',
    place: 'Volunteer · DSCI, IFCCI, IGCC · Hyatt Regency Pune',
    detail: '',
    link: 'https://drive.google.com/drive/folders/1_BWDL-IEHLx5IOc1-s9U_rHMgDujkx3s',
    linkLabel: 'View certificate',
  },
];

export const certifications = [
  {
    id: 'google-ux-design',
    course: 'Foundations of User Experience (UX) Design',
    platform: 'Coursera',
    issuedBy: 'Google',
    date: '2024',
    note: 'understanding people, one screen at a time',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/OY504TN0FP3I?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
  },
];

export const contact = {
  heading: "Let's make something meaningful.",
  intro:
    "Have an opportunity, an interesting idea or just want to talk about design? I'd love to hear from you. I'm currently looking for junior UX/UI and Product Design opportunities. I'm always happy to connect with designers, teams and curious people who enjoy solving problems and making useful things.",
  closingNote: 'Until the next idea,',
};
