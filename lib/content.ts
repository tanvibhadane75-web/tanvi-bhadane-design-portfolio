export const profile = {
  name: 'Tanvi Bhadane',
  firstName: 'Tanvi',
  role: 'Engineering graduate transitioning toward UX/UI, Product, and Interaction Design',
  targetRole: 'Junior UX/UI Designer | Product Design | Interaction Design',
  email: 'tanvibhadane75@gmail.com',
  phone: '+91 9356933719',
  linkedin: 'https://www.linkedin.com/in/tanvi-bhadane-b22907293/',
  github: 'https://github.com/tanvibhadane75-web',
  portfolio: 'https://v0-tanvi-bhadane.vercel.app/',
  location: 'Pune, India',
};

export const hero = {
  heading: "Hello, I'm Tanvi!",
  intro: [
    "Hello, I'm Tanvi!",
    'An engineering graduate curious about people, products and design.',
    'I like understanding why people do things the way they do, spotting small problems, and figuring out how to fix them. With a background in engineering, data analysis, and web development, I\'m exploring UX/UI and product design.',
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
    title: 'Practicing UX/UI & Product Design',
    text: 'Refining user flows, wireframes, component systems and product case studies in Figma and Google Stitch.',
    note: 'every screen is a small argument',
  },
  {
    index: '02',
    title: 'Applying data & frontend thinking',
    text: 'Using my background in Python, SQL, data cleaning and Next.js to understand constraints and design practical interfaces.',
    note: 'bridging design and build',
  },
  {
    index: '03',
    title: 'Open to junior design opportunities',
    text: 'Looking for Junior UX/UI Designer, UI Designer, Associate Product Designer, Interaction Designer or UX Research Intern roles.',
    note: 'ready to learn and contribute',
  },
];

export const skills = [
  {
    group: 'Design',
    note: 'where structure becomes visual',
    items: ['Figma', 'Canva', 'Wireframing', 'UI Design', 'User Flows', 'Visual Design', 'Typography', 'Layout'],
  },
  {
    group: 'Product & UX',
    note: 'how screens connect for people',
    items: ['Interaction Design', 'Information Architecture', 'Secondary Research', 'Prototyping', 'Design Systems'],
  },
  {
    group: 'Technology',
    note: 'understanding how things get built',
    items: ['HTML', 'CSS', 'TypeScript', 'Next.js', 'Python', 'SQL'],
  },
  {
    group: 'Data',
    note: 'working with structured information',
    items: ['Excel', 'Data Cleaning', 'Data Analysis', 'Pandas', 'NumPy'],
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
      duration: 'Fourth Year, Semester 1',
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
    timeline: 'Web Platform · Grades 4-9',
    title: 'NextGen School (LMS)',
    description:
      'A multi-role learning management platform for Classes 4 to 9 with separate portals for Students, Teachers, Institutions, and Admins, covering video courses, quizzes, assignments, enrollment approvals, and PDF certificates.',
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
        'School learning platforms need to keep lessons engaging for younger students (Grades 4 to 9) while giving teachers, schools, and admins clear tools to manage courses, approvals, and student progress.',
      users: 'Four distinct roles: Students (Classes 4 to 9), Teachers, Institutions, and Platform Admins.',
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
    category: 'UX/UI Design Case Study',
    title: 'Smart Biomedical Waste Management System',
    description:
      'A UX/UI design case study for BioTrack, exploring QR-based biomedical waste tracking across hospital staff, collection drivers (proposed mobile concept) and administrators.',
    contribution:
      'Created retrospective system/user flows, wireframes, high-fidelity screens and a design system in Google Stitch; original academic role to be confirmed.',
    futureScope:
      'Testing the role flows and proposed driver QR scanning concept with people involved in biomedical waste collection.',
    tags: ['Google Stitch', 'UX/UI Design', 'User Flows', 'Wireframing', 'Design System'],
    size: 'medium',
    coverNote: 'making every handoff count',
    coverImage: '/project-covers/biomedical-waste.png',
    caseStudy: {
      projectType: 'Academic Project & Retrospective UX/UI Redesign',
      role: 'UX/UI Design (Retrospective Stitch Redesign) · Academic Role To Be Confirmed',
      problem: 'Biomedical waste passes through different stages of handling and collection. When tracking is manual or hard to access, it becomes harder to follow container status and spot delayed pickups.',
      users: 'Three distinct operational roles: hospital staff registering containers, collection drivers (proposed mobile scanning concept) and administrators reviewing records.',
      solution: 'A role-based system design connecting QR container registration, proposed mobile QR scanning and administrative monitoring.',
      workflow: ['Hospital staff registers container and assigns QR code', 'Driver scans QR code (proposed mobile concept)', 'System logs collection status automatically', 'Admin reviews records and reports'],
      features: ['Role-based interfaces for hospital staff and administrators', 'QR code assignment beside container registration', 'Proposed mobile QR scanning concept for drivers'],
      designDecisions: [
        'Separated navigation by role so each user sees only the tasks and screens relevant to their work.',
        'Placed QR code assignment beside the registration form so identification stays visible while entering details.',
      ],
      contributions: [
        'Created retrospective system flows, user flows, low-fidelity wireframes, high-fidelity screens and design system in Google Stitch',
        'Original academic project responsibilities to be confirmed',
      ],
      technologies: ['Google Stitch (retrospective UI concepts and flowcharts)'],
      learnings: 'Mapping each role separately made it clearer how much information each person needs on screen, especially keeping the driver scanning concept focused on a single action.',
    },
  },
];

// Preserved routes kept accessible by direct URL while omitted from public Work showcases and navigation.
export const archivedProjects: Project[] = [
  {
    slug: 'campburger-food-ordering',
    number: '02',
    category: 'Mobile UI/UX Concept',
    title: 'CampBurger: Food Ordering App',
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
      title: 'B.Tech in Electronics & Telecommunication Engineering',
      place: 'Vishwakarma Institute of Information Technology, Pune · May 2026',
      detail: 'CGPA: 8.03',
    },
    {
      title: 'Diploma in Information Technology',
      place: 'Government Polytechnic, Nashik · Jun 2023',
      detail: 'Percentage: 87%',
    },
  ],
  experience: [
    {
      title: 'Data Analyst Intern',
      place: 'VidyaOps Labs Private Limited · Jul 2026 - Sep 2026',
      detail: 'Collected, cleaned and validated business datasets, analysed trends, and prepared analytical reports and dashboards for stakeholders.',
    },
    {
      title: 'Full Stack Web Developer Intern',
      place: 'Creator Research Pvt. Ltd. · Jan 2026 - Jun 2026',
      detail: 'Built client-facing web interfaces with Next.js, TypeScript, Tailwind CSS and APIs, testing and deploying live features with Git/GitHub and Vercel.',
    },
  ],
};

export const achievements = [
  {
    title: '1st Prize: AGRITECH Conclave, VISHWACON 2024',
    place: 'International Conference, VIT Pune',
    detail: 'Awarded for developing an IoT-based Smart Cow Management System using RFID and ESP8266 for real-time livestock monitoring.',
    link: 'https://drive.google.com/drive/folders/1tG0uOb93VRGdlj6I4SdWpd1Lzx9tUyIy',
    linkLabel: 'View certificate',
  },
];

export const extracurricularActivities = [
  {
    title: 'Institute to Industry Connect (I2IC)',
    place: 'Design Lead · Aug 2024 - Aug 2025',
    detail: '',
    link: 'https://drive.google.com/drive/folders/14wdhiFQqTvImUAysPUN7NcKWKJSci0D_',
    linkLabel: 'View certificate',
  },
  {
    title: 'National Service Scheme (NSS)',
    place: 'Volunteer · Sep 2023 - Sep 2025',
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
    note: 'learning how people interact with screens',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/OY504TN0FP3I?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course',
  },
];

export const contact = {
  heading: "Let's make something meaningful.",
  intro:
    "Have an opportunity, an interesting idea or just want to talk about design? I'd love to hear from you. I'm currently looking for junior UX/UI and Product Design opportunities. I'm always happy to connect with designers, teams and curious people who enjoy solving problems and making useful things.",
  closingNote: 'Until the next idea,',
};
