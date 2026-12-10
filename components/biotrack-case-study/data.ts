export type BioTrackScreenId =
  | 'hospital-staff-dashboard'
  | 'container-registration'
  | 'driver-scanning'
  | 'admin-dashboard'
  | 'hospital-management'
  | 'driver-management'
  | 'reports-analytics'
  | 'access-control';

export type BioTrackRole = 'hospital-staff' | 'driver' | 'admin';

export type ScreenPair = {
  id: BioTrackScreenId;
  number: string;
  role: BioTrackRole;
  roleLabel: string;
  title: string;
  isProposedMobile?: boolean;
  hasIllustrativeData?: boolean;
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
  comparisonCaption: string;
};

export type FlowchartItem = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  isProposed?: boolean;
};

const IMG_BASE = '/images/projects/biotrack';

export const sectionNavLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#problem', num: '02', label: 'Problem' },
  { href: '#approach', num: '03', label: 'Approach' },
  { href: '#system-flow', num: '04', label: 'System Flow' },
  { href: '#user-flows', num: '05', label: 'User Flows' },
  { href: '#wireframes', num: '06', label: 'Wireframes' },
  { href: '#high-fidelity-ui', num: '07', label: 'Final UI' },
  { href: '#design-system', num: '08', label: 'Design System' },
  { href: '#design-decisions', num: '09', label: 'Decisions' },
  { href: '#my-contribution', num: '10', label: 'Contribution' },
  { href: '#reflection', num: '11', label: 'Reflection' },
];

export const projectOverviewFacts = [
  { label: 'Project type', value: 'Academic project' },
  { label: 'My role', value: 'To be confirmed' },
  { label: 'Team', value: 'To be confirmed' },
  { label: 'Duration', value: 'To be confirmed' },
  { label: 'Tools', value: 'Google Stitch for retrospective UI concepts' },
];

export const problemPoints = [
  {
    num: '01',
    title: 'Limited visibility',
    description: 'It can be difficult for hospital staff to know the current collection status.',
  },
  {
    num: '02',
    title: 'Manual tracking',
    description: 'Recording container details and collection information manually can lead to errors.',
  },
  {
    num: '03',
    title: 'Collection delays',
    description: 'Missed or delayed pickups can be harder to identify when updates are not easily available.',
  },
];

export const roleCards = [
  {
    id: 'hospital-staff',
    role: 'Hospital Staff',
    badge: 'Desktop Portal',
    description: 'Register waste containers, enter details and follow collection status.',
    previewSrc: `${IMG_BASE}/container-registration-high.png`,
    previewAlt: 'High-fidelity Container Registration screen showing the waste container details form beside the QR code assignment panel',
    previewTitle: 'Hospital Staff: Container Registration',
    previewCaption: 'Structured registration form paired with a live QR code preview.',
  },
  {
    id: 'driver',
    role: 'Drivers',
    badge: 'Proposed Mobile Concept',
    description: 'Scan container QR codes during collection. The proposed scanning experience is designed to keep this action simple.',
    previewSrc: `${IMG_BASE}/driver-scanning-high.png`,
    previewAlt: 'Proposed mobile concept for the Driver QR Scanner showing camera viewfinder, Scan QR Code button, and auto-logged confirmation',
    previewTitle: 'Drivers: Proposed Mobile QR Scanner',
    previewCaption: 'Proposed mobile concept focused on quick QR scanning without manual typing.',
    isMobile: true,
  },
  {
    id: 'admin',
    role: 'Administrators',
    badge: 'Desktop Portal',
    description: 'Manage hospital and driver information, review collection records and access reports.',
    previewSrc: `${IMG_BASE}/admin-dashboard-high.png`,
    previewAlt: 'High-fidelity Admin Dashboard showing registered hospitals, active drivers, collection schedule, and recent QR-logged activity',
    previewTitle: 'Administrators: Admin Dashboard',
    previewCaption: 'System-wide monitoring across hospitals, drivers, schedules and collection records.',
  },
];

export const overallSystemFlow: FlowchartItem = {
  id: 'overall-system-flow',
  number: 'Flowchart 01',
  title: 'Overall System Flow',
  subtitle: 'BioTrack End-to-End Architecture',
  src: `${IMG_BASE}/overall-system-flow.png`,
  alt: 'Flowchart 01 Overall System Flow showing Start, Hospital Staff, Register Waste Container, Assign QR Code, Driver Scans QR Code, Automatic Data Logging, Collection Status Update, Administrator Monitoring, Reports and Analytics, and End',
  caption: 'Connects hospital staff container registration, QR assignment, driver QR scanning, automatic logging, status updates and administrative reporting.',
  width: 1080,
  height: 458,
};

export const userFlows: FlowchartItem[] = [
  {
    id: 'hospital-staff-flow',
    number: 'Flowchart 02',
    title: 'Hospital Staff Flow',
    subtitle: 'Container Registration & QR Assignment',
    src: `${IMG_BASE}/hospital-staff-flow.png`,
    alt: 'Flowchart 02 Hospital Staff Flow mapping Start, Open BioTrack, Hospital Staff Dashboard, Select Register Container, Enter Hospital and Waste Details, Assign QR Code, Review Information, Details Correct decision loop, Register Container, Registration Recorded, Return to Dashboard, and End',
    caption: 'From the dashboard to container registration, QR assignment and confirmation.',
    width: 1080,
    height: 619,
  },
  {
    id: 'driver-scanning-flow',
    number: 'Flowchart 03',
    title: 'Driver Scanning Flow',
    subtitle: 'Automated QR Collection Logging (Proposed Mobile Concept)',
    src: `${IMG_BASE}/driver-scanning-flow.png`,
    alt: 'Flowchart 03 Driver Scanning Flow showing Start, Open Driver Scanning Interface, Scan Container QR Code, System Reads Container Details, Automatically Record Collection Event, Update Collection Information, and End',
    caption: 'A short scanning process where container information is captured automatically.',
    width: 1080,
    height: 418,
    isProposed: true,
  },
  {
    id: 'administrator-flow',
    number: 'Flowchart 04',
    title: 'Administrator Flow',
    subtitle: 'Management Modules, Analytics & Role Access Control',
    src: `${IMG_BASE}/administrator-flow.png`,
    alt: 'Flowchart 04 Administrator Flow branching from Admin Dashboard into Hospital Management, Driver Management, Reports and Analytics, and Access Control before returning to the Admin Dashboard',
    caption: 'The main administrative tasks, including hospital management, driver assignments, reports and access control.',
    width: 1080,
    height: 679,
  },
];

export const screenPairs: ScreenPair[] = [
  {
    id: 'hospital-staff-dashboard',
    number: '01',
    role: 'hospital-staff',
    roleLabel: 'Hospital Staff',
    title: 'Hospital Staff Dashboard',
    hasIllustrativeData: true,
    lowFi: {
      src: `${IMG_BASE}/hospital-staff-dashboard-low.png`,
      alt: 'Low-fidelity wireframe of Hospital Staff Dashboard with sidebar navigation, four summary metric cards, collection alerts, and recent registered containers table',
      caption: 'Organises summary counters, delayed pickup alerts and recent registered containers in one workspace.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/hospital-staff-dashboard-high.png`,
      alt: 'High-fidelity Hospital Staff Dashboard in clinical teal and light neutral surfaces showing 128 registered containers, 14 scheduled pickups, 112 collected or disposed, 2 delayed alerts, and container status table',
      caption: 'A quick overview of registered containers, scheduled pickups and delayed collections.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'A quick overview of registered containers, scheduled pickups and delayed collections.',
  },
  {
    id: 'container-registration',
    number: '02',
    role: 'hospital-staff',
    roleLabel: 'Hospital Staff',
    title: 'Container Registration',
    lowFi: {
      src: `${IMG_BASE}/container-registration-low.png`,
      alt: 'Low-fidelity wireframe of Container Registration placing the waste container details form on the left and the QR code assignment preview on the right',
      caption: 'Pairs the container details form on the left with a live QR code assignment preview on the right.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/container-registration-high.png`,
      alt: 'High-fidelity Container Registration screen showing Hospital Facility, Department or Ward, Waste Category, Container Type, Weight, Scheduled Collection Date and Time, Handling Notes, and QR Code Assignment panel for BT-2026-0413',
      caption: 'A structured form for recording container details and assigning a QR code.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'A structured form for recording container details and assigning a QR code.',
  },
  {
    id: 'driver-scanning',
    number: '03',
    role: 'driver',
    roleLabel: 'Driver (Proposed Mobile Concept)',
    title: 'Driver QR Scanning',
    isProposedMobile: true,
    lowFi: {
      src: `${IMG_BASE}/driver-scanning-low.png`,
      alt: 'Low-fidelity proposed mobile wireframe of Driver QR Scanner showing Proposed Mobile Concept banner, QR viewfinder box, Scan QR Code button, and auto-logged scan confirmation card',
      caption: 'Proposed mobile wireframe stacking the QR viewfinder, primary scan trigger and auto-logged confirmation card.',
      width: 390,
      height: 884,
    },
    highFi: {
      src: `${IMG_BASE}/driver-scanning-high.png`,
      alt: 'High-fidelity proposed mobile concept of Driver QR Scanner showing Driver Marcus Chen On Duty, camera viewfinder frame, Scan QR Code button, and Scan Confirmed Auto-Logged card for container BT-2026-0412',
      caption: 'A proposed mobile concept focused on scanning and recording a container.',
      width: 390,
      height: 884,
    },
    comparisonCaption: 'A proposed mobile concept focused on scanning and recording a container.',
  },
  {
    id: 'admin-dashboard',
    number: '04',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Admin Dashboard',
    hasIllustrativeData: true,
    lowFi: {
      src: `${IMG_BASE}/admin-dashboard-low.png`,
      alt: 'Low-fidelity wireframe of Admin Dashboard with five-link sidebar, four summary cards, weekly activity bar placeholder, collection schedule list, delayed alert bar, and recent collection activity table',
      caption: 'Combines hospital and driver totals, collection activity overview, upcoming schedule, delay alerts and recent QR-logged activity.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/admin-dashboard-high.png`,
      alt: 'High-fidelity Admin Dashboard showing 18 registered hospitals, 9 active drivers, 46 today collections, 3 delayed collections, weekly bar chart, collection schedule, alert banner, and recent collection activity table',
      caption: 'An overview of hospital, driver and collection activity.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'An overview of hospital, driver and collection activity.',
  },
  {
    id: 'hospital-management',
    number: '05',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Hospital Management',
    lowFi: {
      src: `${IMG_BASE}/hospital-management-low.png`,
      alt: 'Low-fidelity wireframe of Hospital Management with Registered Hospitals table on the left and Add Hospital form on the right',
      caption: 'Places the registered hospitals directory beside an Add Hospital form for updating facility records.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/hospital-management-high.png`,
      alt: 'High-fidelity Hospital Management screen showing facility directory table with Active and Pending status badges alongside the Add Hospital form',
      caption: 'A place to review and manage hospital profiles.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'A place to review and manage hospital profiles.',
  },
  {
    id: 'driver-management',
    number: '06',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Driver Management',
    lowFi: {
      src: `${IMG_BASE}/driver-management-low.png`,
      alt: 'Low-fidelity wireframe of Driver Management with Collection Drivers and Assignments table next to Assign Driver to Hospital form',
      caption: 'Shows driver contacts and collection schedules next to the driver-to-hospital assignment form.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/driver-management-high.png`,
      alt: 'High-fidelity Driver Management screen showing Marcus Chen, Priya Nair, and David Okafor assignments alongside the Assign Driver to Hospital panel',
      caption: 'A view of driver details, assignments and collection schedules.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'A view of driver details, assignments and collection schedules.',
  },
  {
    id: 'reports-analytics',
    number: '07',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Reports & Analytics',
    hasIllustrativeData: true,
    lowFi: {
      src: `${IMG_BASE}/reports-analytics-low.png`,
      alt: 'Low-fidelity wireframe of Reports and Analytics with hospital, waste category, and date filters, three summary cards, two chart placeholders, and Collection Records table',
      caption: 'Arranges hospital, category and date filters above summary counts, chart placeholders and collection records.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/reports-analytics-high.png`,
      alt: 'High-fidelity Reports and Analytics screen tagged Illustrative Sample Data showing filters, 342 containers logged, 3,890 kg collected, waste volume bars, status distribution, and collection records table',
      caption: 'Filters and records for reviewing collection information.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'Filters and records for reviewing collection information.',
  },
  {
    id: 'access-control',
    number: '08',
    role: 'admin',
    roleLabel: 'Administrator',
    title: 'Access Control',
    lowFi: {
      src: `${IMG_BASE}/access-control-low.png`,
      alt: 'Low-fidelity wireframe of Access Control showing User Roles and Permissions table for Staff, Driver, and Manager accounts with Edit actions',
      caption: 'Lists user accounts alongside their assigned role (Staff, Driver or Manager) and permissions.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/access-control-high.png`,
      alt: 'High-fidelity Access Control screen showing Dr. Elena Vance (Staff), Marcus Chen (Driver), Priya Nair (Driver), and Sarah Jenkins (Manager) with role badges and Edit buttons',
      caption: 'A simple view of user roles and their permissions.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'A simple view of user roles and their permissions.',
  },
];

export const designDecisions = [
  {
    num: '01',
    title: 'Role-based navigation',
    description: 'Each role has its own navigation and relevant tasks. This avoids showing every module to every user.',
  },
  {
    num: '02',
    title: 'Clear collection statuses',
    description: 'Status indicators make scheduled, in-transit, collected and disposed records easier to distinguish.',
  },
  {
    num: '03',
    title: 'QR code visibility',
    description: 'QR code assignment is placed beside the registration form so the identification step is visible while recording container details.',
  },
  {
    num: '04',
    title: 'Structured information',
    description: 'Tables, filters and grouped form fields help organise operational information without making every screen feel crowded.',
  },
];

export const corePalette = [
  {
    name: 'Deep clinical teal',
    token: 'light-primary',
    hex: '#00514F',
    textHex: '#FFFFFF',
    usage: 'Primary actions, active navigation icons and QR code highlights.',
  },
  {
    name: 'Dark forest green',
    token: 'light-tertiary',
    hex: '#28503E',
    textHex: '#FFFFFF',
    usage: 'Completed or disposed accents and hover states on primary actions.',
  },
  {
    name: 'Slate-teal',
    token: 'light-secondary',
    hex: '#4A6361',
    textHex: '#FFFFFF',
    usage: 'Supporting controls, filters and secondary metadata.',
  },
  {
    name: 'Light neutral background',
    token: 'light-surface',
    hex: '#F7FAF9',
    textHex: '#181C1C',
    usage: 'Main workspace canvas across desktop and mobile screens.',
  },
  {
    name: 'White surface',
    token: 'light-surface-container-lowest',
    hex: '#FFFFFF',
    textHex: '#181C1C',
    usage: 'Cards, tables, sidebar and grouped form panels with 1px #C9D3D1 outlines.',
  },
];

export const statusPalette = [
  {
    label: 'Scheduled',
    role: 'info',
    hex: '#1F5A7A',
    bgHex: '#D8ECF6',
    textHex: '#103950',
  },
  {
    label: 'In Transit',
    role: 'warning',
    hex: '#8A5300',
    bgHex: '#FDE8C8',
    textHex: '#5C3600',
  },
  {
    label: 'Collected',
    role: 'primary-container',
    hex: '#00514F',
    bgHex: '#D4EEEC',
    textHex: '#003735',
  },
  {
    label: 'Disposed',
    role: 'success',
    hex: '#1B5E3A',
    bgHex: '#D7F0E1',
    textHex: '#0E3721',
  },
  {
    label: 'Delayed',
    role: 'error',
    hex: '#BA1A1A',
    bgHex: '#FFDAD6',
    textHex: '#7A0909',
  },
];

export const layoutTokens = [
  { token: 'gutter-xs', value: '4px', note: 'Tight label-to-input gaps' },
  { token: 'gutter-sm', value: '8px', note: 'Button icon spacing and stacked card gaps' },
  { token: 'gutter-md', value: '16px', note: 'Grid gutters, table cells and mobile page padding' },
  { token: 'gutter-lg', value: '24px', note: 'Desktop page margins, sidebar and card padding' },
  { token: 'gutter-xl', value: '32px', note: 'Major section spacing' },
];
