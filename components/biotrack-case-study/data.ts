export type BioTrackRole = 'hospital-staff' | 'driver' | 'admin';

export type ScreenConcept = {
  id: string;
  number: string;
  role: BioTrackRole;
  roleLabel: string;
  title: string;
  isProposedMobile?: boolean;
  whatUserCanDo: string;
  designDecision: string;
  lowFi: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  highFi: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
};

export type FlowchartItem = {
  id: string;
  number: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  isProposed?: boolean;
};

const IMG_BASE = '/images/projects/biotrack';

export const BIOTRACK_FIGMA_URL =
  'https://www.figma.com/design/pQcHPQ8Dj1rwQ7u72P71ih/Workspace?node-id=1-1833&t=hJfdfHu3UiIChulR-1';

export const sectionNavLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#the-problem', num: '02', label: 'The Problem' },
  { href: '#understanding-the-users', num: '03', label: 'Users' },
  { href: '#planning-the-screens', num: '04', label: 'Planning the Screens' },
  { href: '#visual-design', num: '05', label: 'Visual Design' },
  { href: '#final-designs', num: '06', label: 'Final Designs' },
  { href: '#contribution-and-reflection', num: '07', label: 'Contribution & Reflection' },
];

export const projectOverviewFacts = [
  { label: 'Project type', value: 'Academic Team Project' },
  { label: 'Concept name', value: 'BioTrack' },
  { label: 'UX/UI work', value: 'Retrospective design exploration' },
  { label: 'Main users', value: 'Hospital Staff, Collection Drivers (Proposed Mobile) & Administrators' },
  { label: 'Tool', value: 'Google Stitch' },
  { label: 'Scope', value: '4 flowcharts, 8 wireframes, 8 high-fi concepts & design system' },
];

export const flowcharts: FlowchartItem[] = [
  {
    id: 'overall-system-flow',
    number: 'Flowchart 01',
    title: 'Overall System Flow',
    src: `${IMG_BASE}/overall-system-flow.png`,
    alt: 'Flowchart 01 showing how Hospital Staff register waste containers, Drivers scan QR codes, and Administrators monitor records',
    caption:
      'Connects container registration by hospital staff, QR scanning during pickup, and tracking for administrators.',
    width: 1080,
    height: 458,
  },
  {
    id: 'hospital-staff-flow',
    number: 'Flowchart 02',
    title: 'Hospital Staff Flow',
    src: `${IMG_BASE}/hospital-staff-flow.png`,
    alt: 'Flowchart 02 mapping Hospital Staff steps from dashboard to container registration, QR assignment, and checking details',
    caption:
      'Moves staff from the dashboard to registering a container, assigning its QR code, and checking details before saving.',
    width: 1080,
    height: 619,
  },
  {
    id: 'driver-scanning-flow',
    number: 'Flowchart 03',
    title: 'Driver Scanning Flow (Proposed Mobile Concept)',
    src: `${IMG_BASE}/driver-scanning-flow.png`,
    alt: 'Flowchart 03 mapping proposed mobile QR scanning flow for collection drivers',
    caption:
      'A short mobile scanning flow where the container record updates automatically after scanning (proposed concept, not implemented).',
    width: 1080,
    height: 418,
    isProposed: true,
  },
  {
    id: 'administrator-flow',
    number: 'Flowchart 04',
    title: 'Administrator Flow',
    src: `${IMG_BASE}/administrator-flow.png`,
    alt: 'Flowchart 04 showing Administrator dashboard branching to hospital management, driver management, reports, and access control',
    caption:
      'Shows how administrators move from the main dashboard to hospital records, driver assignments, reports, and user roles.',
    width: 1080,
    height: 679,
  },
];

export const screenConcepts: ScreenConcept[] = [
  {
    id: 'hospital-staff-dashboard',
    number: '01',
    role: 'hospital-staff',
    roleLabel: 'Hospital Staff',
    title: 'Hospital Staff Dashboard',
    whatUserCanDo:
      'Check registered container counts, spot delayed pickup alerts, register a new container, or search past logs.',
    designDecision:
      'I placed delayed pickup alerts directly above the table so overdue pickups stand out before staff scroll through routine records.',
    lowFi: {
      src: `${IMG_BASE}/hospital-staff-dashboard-low.png`,
      alt: 'Low-fidelity wireframe of Hospital Staff Dashboard',
      caption: 'Planned summary counts, alert banner, and container status table.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/hospital-staff-dashboard-high.png`,
      alt: 'High-fidelity Hospital Staff Dashboard concept with sample numbers 128 registered, 14 scheduled, and 2 delayed alerts',
      caption: 'Retrospective Google Stitch design with sample container numbers.',
      width: 1280,
      height: 1024,
    },
  },
  {
    id: 'container-registration',
    number: '02',
    role: 'hospital-staff',
    roleLabel: 'Hospital Staff',
    title: 'Container Registration',
    whatUserCanDo:
      'Enter hospital ward, waste category, weight, and pickup time, then assign a QR tracking code to the container.',
    designDecision:
      'I put the live QR preview right beside the form instead of on another page so staff can check the container ID while typing the details.',
    lowFi: {
      src: `${IMG_BASE}/container-registration-low.png`,
      alt: 'Low-fidelity wireframe of Container Registration placing the form next to a QR preview card',
      caption: 'Paired the details form on the left with the QR preview on the right.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/container-registration-high.png`,
      alt: 'High-fidelity Container Registration screen showing waste form beside the teal-framed QR assignment card with sample ID BT-2026-0413',
      caption: 'Added a teal border and monospace ID (sample BT-2026-0413) to highlight the QR card.',
      width: 1280,
      height: 1024,
    },
  },
  {
    id: 'driver-scanning',
    number: '03',
    role: 'driver',
    roleLabel: 'Collection Driver · Proposed Mobile Concept',
    title: 'Driver QR Scanner',
    isProposedMobile: true,
    whatUserCanDo:
      'Scan a container QR code with one tap during pickup and confirm the auto-filled container and hospital details.',
    designDecision:
      'I removed sidebars and forms on this proposed mobile screen so drivers can simply scan a label without typing anything manually.',
    lowFi: {
      src: `${IMG_BASE}/driver-scanning-low.png`,
      alt: 'Low-fidelity proposed mobile wireframe of Driver QR Scanner',
      caption: 'Proposed mobile wireframe stacking the camera viewfinder and Scan button.',
      width: 390,
      height: 884,
    },
    highFi: {
      src: `${IMG_BASE}/driver-scanning-high.png`,
      alt: 'High-fidelity proposed mobile Driver QR Scanner screen showing sample driver Marcus Chen, viewfinder, Scan button, and Scan Confirmed card',
      caption: 'Proposed mobile concept with sample driver name and container BT-2026-0412.',
      width: 390,
      height: 884,
    },
  },
  {
    id: 'admin-dashboard',
    number: '04',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Admin Dashboard',
    whatUserCanDo:
      'Monitor active hospitals, drivers, daily collections, delayed pickups, and recent QR collection logs across the system.',
    designDecision:
      'I grouped daily totals, weekly activity, upcoming schedules, and delay alerts into one overview so admins spot problems fast.',
    lowFi: {
      src: `${IMG_BASE}/admin-dashboard-low.png`,
      alt: 'Low-fidelity wireframe of Admin Dashboard',
      caption: 'Mapped 4 top counters, chart box, schedule panel, and activity table.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/admin-dashboard-high.png`,
      alt: 'High-fidelity Admin Dashboard concept displaying sample hospital and driver counts, weekly bar chart, and collection records',
      caption: 'Retrospective Stitch overview with sample collection numbers.',
      width: 1280,
      height: 1024,
    },
  },
  {
    id: 'hospital-management',
    number: '05',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Hospital Management',
    whatUserCanDo:
      'Search hospital profiles, check active or pending status, or fill in the form to add a new hospital.',
    designDecision:
      'I reused the same table-beside-form layout as Container Registration so admins can check existing hospitals before adding a new one.',
    lowFi: {
      src: `${IMG_BASE}/hospital-management-low.png`,
      alt: 'Low-fidelity wireframe of Hospital Management screen',
      caption: 'Placed the hospital list next to an Add Hospital panel.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/hospital-management-high.png`,
      alt: 'High-fidelity Hospital Management concept displaying sample hospital list with Active and Pending pills next to Add Hospital form',
      caption: 'Added Active and Pending status labels across sample hospital entries.',
      width: 1280,
      height: 1024,
    },
  },
  {
    id: 'driver-management',
    number: '06',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Driver Management',
    whatUserCanDo:
      'View driver contacts and pickup schedules, and assign a driver to a hospital and pickup time.',
    designDecision:
      'I kept each driver’s current schedule visible beside the assignment form so admins avoid double-booking pickup times.',
    lowFi: {
      src: `${IMG_BASE}/driver-management-low.png`,
      alt: 'Low-fidelity wireframe of Driver Management screen',
      caption: 'Grouped driver contact schedules next to the hospital assignment form.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/driver-management-high.png`,
      alt: 'High-fidelity Driver Management screen showing sample drivers Marcus Chen, Priya Nair, and David Okafor beside Assign Driver form',
      caption: 'Retrospective screen with sample driver profiles and route schedules.',
      width: 1280,
      height: 1024,
    },
  },
  {
    id: 'reports-analytics',
    number: '07',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Reports & Analytics',
    whatUserCanDo:
      'Filter collection logs by hospital, waste category, and date range to review totals and individual records.',
    designDecision:
      'I put the filter bar right at the top and marked sample charts clearly so admins can narrow down missing or past records quickly.',
    lowFi: {
      src: `${IMG_BASE}/reports-analytics-low.png`,
      alt: 'Low-fidelity wireframe of Reports & Analytics screen',
      caption: 'Arranged filter dropdowns above summary boxes, charts, and records table.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/reports-analytics-high.png`,
      alt: 'High-fidelity Reports & Analytics concept tagged Illustrative Sample Data showing filters, category volume bars, and table',
      caption: 'Styled category bars and tagged sample numbers transparently.',
      width: 1280,
      height: 1024,
    },
  },
  {
    id: 'access-control',
    number: '08',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Access Control',
    whatUserCanDo:
      'Search user accounts, view whether someone is Staff, Driver, or Manager, and check their plain-language permissions.',
    designDecision:
      'I wrote permissions in simple phrases like "Register Containers" instead of technical codes so admins can review access clearly.',
    lowFi: {
      src: `${IMG_BASE}/access-control-low.png`,
      alt: 'Low-fidelity wireframe of Access Control table',
      caption: 'Listed accounts, assigned roles, permissions, and Edit buttons.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/access-control-high.png`,
      alt: 'High-fidelity Access Control table showing sample staff, driver, and manager names with colour-coded role badges',
      caption: 'Added distinct role pills beside sample user accounts.',
      width: 1280,
      height: 1024,
    },
  },
];

export const corePalette = [
  { name: 'Deep Teal', hex: '#00514F', text: '#FFFFFF', role: 'Main buttons and active icons' },
  { name: 'Dark Forest Green', hex: '#28503E', text: '#FFFFFF', role: 'Disposed status and secondary accents' },
  { name: 'Clinical Light Surface', hex: '#F7FAF9', text: '#181C1C', role: 'Clean app background' },
  { name: 'White Card', hex: '#FFFFFF', text: '#181C1C', role: 'Forms, tables, and summary cards' },
];

export const statusColours = [
  { label: 'Scheduled', hex: '#103950', bg: '#D8ECF6' },
  { label: 'In Transit', hex: '#5C3600', bg: '#FDE8C8' },
  { label: 'Collected', hex: '#0E3721', bg: '#D7F0E1' },
  { label: 'Disposed', hex: '#28503E', bg: '#E3EFE8' },
  { label: 'Delayed', hex: '#7A0909', bg: '#FFDAD6' },
];
