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
    title: 'AI Recruiter Voice Agent',
    description:
      'What if a first interview felt more organised for both recruiters and candidates? This project explored a platform where recruiters set up interviews and candidates speak with a voice-based AI interviewer.',
    contribution:
      'My part was understanding the problem, UI/UX design, user flows, dashboards and frontend product development. The AI and backend systems were built by the wider team.',
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'VAPI AI'],
    link: 'https://github.com/tanvibhadane75-web/ai_recuriting_agent',
    linkLabel: 'View project repository',
    size: 'large',
    coverNote: 'a more organised first conversation',
    coverImage: '/project-covers/ai-recruiting.png',
    caseStudy: {
      projectType: 'Academic Team Project',
      duration: 'Fourth Year – Semester 1',
      role: 'UI/UX Designer & Researcher | Product Development',
      problem: 'Recruiters spend time preparing first-round questions, arranging interviews and keeping track of candidate responses. The project explores how to make that first stage easier to organise.',
      users: 'Recruiters who set up and review interviews, and candidates who complete a voice-based interview.',
      existingProcess: 'Preparing questions, scheduling conversations and reviewing responses can leave recruiters managing several small tasks for each candidate.',
      solution: 'A platform where recruiters create interviews, generate questions and share a link. Candidates use that link to meet a voice-based AI interviewer.',
      recruiterFlow: ['Sign in', 'Dashboard', 'Create interview', 'Generate questions', 'Share link', 'Manage interviews', 'Review results'],
      candidateFlow: ['Receive link', 'Read instructions', 'Start voice interview', 'Answer questions', 'Complete interview', 'View feedback'],
      informationArchitecture: ['Recruiter dashboard', 'Create interview', 'Generate questions', 'Share interview link', 'Manage interviews', 'Results & feedback', 'Candidate instructions', 'Voice interview', 'Interview history', 'Profile & CV'],
      features: [
        'Recruiter dashboard and interview management',
        'Create interviews and generate interview questions',
        'Share a unique interview link with candidates',
        'Voice-based AI interview experience for candidates',
        'Interview results and feedback',
        'Interview history, profile and CV upload for candidates',
        'Interview credits and management tools',
      ],
      contributions: [
        'Understanding the problem and user needs',
        'UI/UX design and planning user flows',
        'Designing dashboards and application screens',
        'Frontend and product development',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'VAPI AI', 'AI APIs'],
      learnings: 'Recruiters and candidates arrive at the same link from very different places, so each flow had to make sense on its own. Mapping both journeys before drawing screens helped me see where their needs overlapped, and where the interface should stay out of the way.',
    },
  },
  {
    slug: 'campburger-food-ordering',
    number: '02',
    title: 'CampBurger – Food Ordering App',
    description:
      'Ordering food should feel quick and clear. This concept explores a mobile flow that takes someone from browsing the menu to checkout.',
    contribution:
      'Designed a simple mobile ordering flow, with clear movement between the menu, cart and checkout.',
    tags: ['Figma', 'UI/UX', 'Mobile'],
    link: 'https://www.figma.com/design/6dlNjMgQ3ocnTB9AhGPBCf/Camp-Burger',
    linkLabel: 'View in Figma',
    size: 'small',
    coverNote: 'a little more delight in every order',
    coverImage: '/project-covers/campburger.png',
    caseStudy: {
      projectType: 'UI/UX design project',
      role: 'Designed the mobile ordering flow',
      solution: 'A mobile food-ordering concept that guides people through the menu, cart and checkout.',
      workflow: ['Browse menu', 'Review cart', 'Continue to checkout'],
      features: ['Menu navigation', 'Cart', 'Checkout flow'],
      technologies: ['Figma', 'Mobile UI/UX'],
    },
  },
  {
    slug: 'biomedical-waste-management',
    number: '03',
    title: 'Smart Biomedical Waste Management System',
    description:
      'Every handoff of biomedical waste matters. This web portal uses QR codes and a PostgreSQL database to keep the trail clear across hospitals.',
    contribution:
      'Built role-based dashboards for administrators, hospital staff and drivers.',
    futureScope:
      'Possible next steps include real-time alerts, compliance reports, analytics and support for more hospitals.',
    tags: ['Python', 'REST APIs', 'PostgreSQL', 'QR Code Integration', 'Vercel'],
    size: 'medium',
    coverNote: 'making every handoff count',
    coverImage: '/project-covers/biomedical-waste.png',
    caseStudy: {
      problem: 'Hospitals need a reliable way to trace biomedical waste instead of relying on manual tracking.',
      users: 'The existing project includes separate dashboards for administrators, hospital staff and drivers.',
      solution: 'A web-based portal uses QR codes to support waste tracking between hospitals and stores its records in PostgreSQL.',
      features: ['QR-code-supported waste tracking', 'Role-based dashboards for administrators, hospital staff and drivers', 'PostgreSQL data storage'],
      technologies: ['Python', 'REST APIs', 'PostgreSQL', 'QR code integration', 'Vercel'],
    },
  },
  {
    slug: 'document-generator',
    number: '04',
    title: 'Document Generator',
    description:
      'Typing the same student details again for every certificate takes time. This college application generates Bonafide Certificates, Leaving Certificates and Form 15A from a student roll number.',
    contribution:
      'I built the web application and database behind this document-generation workflow.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    link: 'https://github.com/Student-section-project/DocumentGenerator',
    linkLabel: 'View project repository',
    size: 'medium',
    coverNote: 'less repetition, more room to focus',
    coverImage: '/project-covers/document-generator.png',
    caseStudy: {
      problem: 'Creating these college documents manually can involve repeating the same information for each student.',
      solution: 'The application uses a student roll number to generate Bonafide Certificates, Leaving Certificates and Form 15A.',
      workflow: ['Enter a student roll number', 'Generate the required document'],
      features: ['Bonafide Certificate generation', 'Leaving Certificate generation', 'Form 15A generation'],
      technologies: ['HTML', 'CSS', 'Bootstrap', 'PHP', 'MySQL'],
    },
  },
];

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
