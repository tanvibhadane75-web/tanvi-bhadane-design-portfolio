export type NewsletterPage = {
  pdfPage: number;
  printedPage: string;
  src: string;
  title: string;
  section: string;
  alt: string;
};

export type NewsletterSectionJump = {
  label: string;
  pdfPage: number;
  printedRange: string;
};

export const newsletterMeta = {
  slug: 'i2ic-newsletter',
  title: 'I2IC Yearly Magazine — Editorial Design',
  organisation: 'I2IC VIIT (Institute to Industry Interaction Cell)',
  academicYear: 'A.Y. 2023–2024',
  category: 'Editorial & Publication Design',
  tool: 'Canva',
  role: 'Design Team Member (credited on printed page 26, Editor & Design Team)',
  responsibilities:
    'Worked alongside the Design Head and editorial teams on page layout, multi-page formatting, committee tables, and visual accents in Canva (separate from my later role as I2IC Design Lead in 2024–2025).',
  pdfPath: '/projects/i2ic-newsletter/i2ic-newsletter.pdf',
  pdfFilename: 'i2ic-newsletter.pdf',
  coverSrc: '/projects/i2ic-newsletter/pages/page-01.webp',
  totalPages: 28,
  pageAspectRatio: 1132 / 1600,
};

export const newsletterPages: NewsletterPage[] = [
  {
    pdfPage: 1,
    printedPage: 'Cover',
    src: '/projects/i2ic-newsletter/pages/page-01.webp',
    title: 'Front Cover — Empowering Students',
    section: 'Cover',
    alt: 'I2IC VIIT Yearly Magazine front cover with VIIT and I2IC logos, grayscale team collaboration photo, and summary blocks for Mock interview, Industry Visit, and SkillSync',
  },
  {
    pdfPage: 2,
    printedPage: 'Index',
    src: '/projects/i2ic-newsletter/pages/page-02.webp',
    title: 'Index & Table of Contents',
    section: 'Contents',
    alt: 'Index table mapping seven publication sections across pages 1 to 26 with the I2IC VIIT crest below',
  },
  {
    pdfPage: 3,
    printedPage: '01',
    src: '/projects/i2ic-newsletter/pages/page-03.webp',
    title: 'About Industry Relations',
    section: 'About Industry Relations',
    alt: 'Yearly Magazine page 01 featuring a portrait and message from Dr. Atul P. Kulkarni, Dean Corporate Relations at VIIT',
  },
  {
    pdfPage: 4,
    printedPage: '02',
    src: '/projects/i2ic-newsletter/pages/page-04.webp',
    title: 'Objectives & T&P Officers',
    section: 'Objectives',
    alt: 'Page 02 listing Objectives of Dean Industry Relations alongside T&P Officers Prof. K.S. Shirsath and Prof. Pallavi Mandhare',
  },
  {
    pdfPage: 5,
    printedPage: '03',
    src: '/projects/i2ic-newsletter/pages/page-05.webp',
    title: 'Top Placement at VIIT',
    section: 'Top Placement',
    alt: 'Page 03 table presenting Top Placement student records across companies and packages',
  },
  {
    pdfPage: 6,
    printedPage: '04',
    src: '/projects/i2ic-newsletter/pages/page-06.webp',
    title: 'Training & Placement Cell Committee',
    section: 'Committees',
    alt: 'Page 04 organisational hierarchy diagram for the Training and Placement Cell core leadership team',
  },
  {
    pdfPage: 7,
    printedPage: '05',
    src: '/projects/i2ic-newsletter/pages/page-07.webp',
    title: 'I2IC Committee for A.Y. 2023–2024 (Part 1)',
    section: 'Committees',
    alt: 'Page 05 committee roster table for I2IC student members in A.Y. 2023–2024',
  },
  {
    pdfPage: 8,
    printedPage: '06',
    src: '/projects/i2ic-newsletter/pages/page-08.webp',
    title: 'I2IC Committee for A.Y. 2023–2024 (Part 2)',
    section: 'Committees',
    alt: 'Page 06 continuation of the I2IC student committee roster table',
  },
  {
    pdfPage: 9,
    printedPage: '07',
    src: '/projects/i2ic-newsletter/pages/page-09.webp',
    title: 'Committee Portraits — Group 1',
    section: 'Committees',
    alt: 'Page 07 portrait grid of I2IC committee members with department labels',
  },
  {
    pdfPage: 10,
    printedPage: '08',
    src: '/projects/i2ic-newsletter/pages/page-10.webp',
    title: 'Committee Portraits — Group 2',
    section: 'Committees',
    alt: 'Page 08 portrait grid of I2IC committee members with department labels',
  },
  {
    pdfPage: 11,
    printedPage: '09',
    src: '/projects/i2ic-newsletter/pages/page-11.webp',
    title: 'Committee Portraits — Group 3',
    section: 'Committees',
    alt: 'Page 09 portrait grid of I2IC committee members with department labels',
  },
  {
    pdfPage: 12,
    printedPage: '10',
    src: '/projects/i2ic-newsletter/pages/page-12.webp',
    title: 'Committee Portraits — Group 4',
    section: 'Committees',
    alt: 'Page 10 portrait grid of I2IC committee members with department labels',
  },
  {
    pdfPage: 13,
    printedPage: '11',
    src: '/projects/i2ic-newsletter/pages/page-13.webp',
    title: 'TechSaksham Event at I2IC',
    section: 'Events at I2IC',
    alt: 'Page 11 report and two campus lab photographs covering the six-day TechSaksham placement foundation course',
  },
  {
    pdfPage: 14,
    printedPage: '12',
    src: '/projects/i2ic-newsletter/pages/page-14.webp',
    title: 'Nischay Event at I2IC',
    section: 'Events at I2IC',
    alt: 'Page 12 report and event photographs from the Nischay session at I2IC',
  },
  {
    pdfPage: 15,
    printedPage: '13',
    src: '/projects/i2ic-newsletter/pages/page-15.webp',
    title: 'Saturday Club Session 1',
    section: 'Events at I2IC',
    alt: 'Page 13 report and event photographs from the first Saturday Club interaction session',
  },
  {
    pdfPage: 16,
    printedPage: '14',
    src: '/projects/i2ic-newsletter/pages/page-16.webp',
    title: 'Saturday Club Session 2',
    section: 'Events at I2IC',
    alt: 'Page 14 report and photographs from the second Saturday Club session',
  },
  {
    pdfPage: 17,
    printedPage: '15',
    src: '/projects/i2ic-newsletter/pages/page-17.webp',
    title: 'Guest Speaker from TCS',
    section: 'Events at I2IC',
    alt: 'Page 15 coverage of the guest speaker session from Tata Consultancy Services',
  },
  {
    pdfPage: 18,
    printedPage: '16',
    src: '/projects/i2ic-newsletter/pages/page-18.webp',
    title: 'Video Resume Building',
    section: 'Events at I2IC',
    alt: 'Page 16 summary and visual highlights from the Video Resume Building session',
  },
  {
    pdfPage: 19,
    printedPage: '17',
    src: '/projects/i2ic-newsletter/pages/page-19.webp',
    title: 'Mentor To Go Workshop — Day 1',
    section: 'Events at I2IC',
    alt: 'Page 17 overview and photos from Day 1 of the Mentor To Go workshop',
  },
  {
    pdfPage: 20,
    printedPage: '18',
    src: '/projects/i2ic-newsletter/pages/page-20.webp',
    title: 'Mentor To Go Workshop — Day 2',
    section: 'Events at I2IC',
    alt: 'Page 18 overview and photos from Day 2 of the Mentor To Go workshop',
  },
  {
    pdfPage: 21,
    printedPage: '19',
    src: '/projects/i2ic-newsletter/pages/page-21.webp',
    title: 'CoCubes Assessment',
    section: 'Events at I2IC',
    alt: 'Page 19 report and photographs from the CoCubes assessment program',
  },
  {
    pdfPage: 22,
    printedPage: '20',
    src: '/projects/i2ic-newsletter/pages/page-22.webp',
    title: 'Resume Building Session',
    section: 'Events at I2IC',
    alt: 'Page 20 coverage and session photographs from the Resume Building workshop',
  },
  {
    pdfPage: 23,
    printedPage: '21',
    src: '/projects/i2ic-newsletter/pages/page-23.webp',
    title: 'Generative AI Workshop',
    section: 'Events at I2IC',
    alt: 'Page 21 report and photos from the Generative AI student workshop',
  },
  {
    pdfPage: 24,
    printedPage: '22',
    src: '/projects/i2ic-newsletter/pages/page-24.webp',
    title: 'LTI Mindtree Gen AI Session',
    section: 'Events at I2IC',
    alt: 'Page 22 overview and photographs from the LTI Mindtree Generative AI seminar',
  },
  {
    pdfPage: 25,
    printedPage: '23',
    src: '/projects/i2ic-newsletter/pages/page-25.webp',
    title: 'BMC Mainframe Session',
    section: 'Events at I2IC',
    alt: 'Page 23 report and event photographs from the BMC Mainframe orientation',
  },
  {
    pdfPage: 26,
    printedPage: '24',
    src: '/projects/i2ic-newsletter/pages/page-26.webp',
    title: 'LTI Mindtree Industry Visit',
    section: 'Events at I2IC',
    alt: 'Page 24 report and group photographs from the student industry visit to LTI Mindtree',
  },
  {
    pdfPage: 27,
    printedPage: '25',
    src: '/projects/i2ic-newsletter/pages/page-27.webp',
    title: 'Barclays Training Program',
    section: 'Events at I2IC',
    alt: 'Page 25 report and photographs from the Barclays industry training initiative',
  },
  {
    pdfPage: 28,
    printedPage: '26',
    src: '/projects/i2ic-newsletter/pages/page-28.webp',
    title: 'Editor & Design Team Credits',
    section: 'Credits',
    alt: 'Page 26 portrait grid crediting the Editor & Design Team, including Tanvi Bhadane as Design Team Member alongside Design, Documentation, Content, and Photo teams',
  },
];

export const newsletterSectionJumps: NewsletterSectionJump[] = [
  { label: 'Cover', pdfPage: 1, printedRange: 'Cover' },
  { label: 'Index', pdfPage: 2, printedRange: 'Index' },
  { label: 'About Industry Relations', pdfPage: 3, printedRange: 'p. 01' },
  { label: 'Objectives & T&P Officers', pdfPage: 4, printedRange: 'p. 02' },
  { label: 'Top Placement at VIIT', pdfPage: 5, printedRange: 'p. 03' },
  { label: 'T&P & I2IC Committees', pdfPage: 6, printedRange: 'pp. 04–10' },
  { label: 'Events Happened at I2IC', pdfPage: 13, printedRange: 'pp. 11–25' },
  { label: 'Editor & Design Team', pdfPage: 28, printedRange: 'p. 26' },
];

export const behindThePagesNotes = [
  {
    title: 'Layout & Composition',
    detail:
      'Every inside page follows a repeating frame: an academic-year running header, generous white breathing margins, and either a two-photo event breakdown, structured table, or 4-column portrait grid depending on the density of the content.',
  },
  {
    title: 'Typography & Hierarchy',
    detail:
      'Uppercase red headings anchor each section title immediately on scan, followed by scannable bullet summaries above the visual gallery, with smaller uppercase sub-labels underneath leadership and committee portraits.',
  },
  {
    title: 'Colour Selection',
    detail:
      'A disciplined four-tone system ties the 28 pages together: crisp white paper surfaces, deep slate navy (#2F455C range) for the cover block and table headers, warm red accents for titles, and a cyan-to-blue gradient bar anchoring the bottom margin.',
  },
  {
    title: 'Image & Graphic Placement',
    detail:
      'Photographs carry thin L-shaped slate corner anchors and paired diamond markers (filled and outlined) so candid campus event shots, speaker portraits, and team photos sit intentionally inside the grid instead of floating loosely.',
  },
  {
    title: 'Multi-Page Consistency',
    detail:
      'Consistent running headers (2023-24 · I2IC VIIT | Page), aligned bottom rule accents, and predictable table styling keep 15 event reports, 6 committee roster/photo pages, and formal placement records cohesive across the whole issue.',
  },
  {
    title: 'Visual Storytelling',
    detail:
      'The cover introduces the academic year theme with three concise pillars (Mock interview, Industry Visit, SkillSync), the index maps all seven sections clearly, and the final page closes by crediting the full editorial, content, photo, and design team.',
  },
];
