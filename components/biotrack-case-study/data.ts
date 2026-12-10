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
  purpose: string;
  mainInformation: string;
  keyAction: string;
  layoutStructure: string;
  designReasoning: string;
  whatChanged: string;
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
  reasoning?: string;
  width: number;
  height: number;
  isProposed?: boolean;
};

const IMG_BASE = '/images/projects/biotrack';

export const sectionNavLinks = [
  { href: '#overview', num: '01', label: 'Overview' },
  { href: '#context', num: '02', label: 'Context' },
  { href: '#problem', num: '03', label: 'Problem' },
  { href: '#users', num: '04', label: 'Users' },
  { href: '#system-flow', num: '05', label: 'System Map' },
  { href: '#user-flows', num: '06', label: 'User Flows' },
  { href: '#wireframes', num: '07', label: 'Wireframes' },
  { href: '#high-fidelity-ui', num: '08', label: 'High-Fi UI' },
  { href: '#design-system', num: '09', label: 'Design System' },
  { href: '#design-decisions', num: '10', label: 'Decisions' },
  { href: '#exceptions', num: '11', label: 'Exceptions' },
  { href: '#my-contribution', num: '12', label: 'Contribution' },
  { href: '#reflection', num: '13', label: 'Reflection' },
];

export const projectOverviewFacts = [
  { label: 'Category', value: 'UX/UI Design Case Study' },
  { label: 'Project origin', value: 'Academic team project (with retrospective Stitch UX/UI exploration)' },
  { label: 'UX/UI scope', value: 'Retrospective flows, 8 wireframes, 8 high-fi screens & design system in Google Stitch' },
  { label: 'User roles', value: 'Hospital Staff, Collection Drivers (Proposed Mobile) & Administrators' },
  { label: 'Tools', value: 'Google Stitch for retrospective UI concepts and flowcharts' },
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
    userNeed: 'Staff working in wards or labs need to log container details quickly without losing track of delayed pickups.',
    interfaceFocus: 'Focuses on two daily views: a status dashboard with delay alerts and a registration form paired with live QR assignment.',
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
    userNeed: 'During physical pickups, drivers need a fast way to confirm a container without typing IDs or hospital names by hand.',
    interfaceFocus: 'Proposed mobile concept (not an implemented feature) keeping only a QR viewfinder, a large 48px scan button and an auto-logged confirmation card.',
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
    userNeed: 'Operations managers need one workspace to spot missed pickups, keep hospital and driver records updated and filter past logs.',
    interfaceFocus: 'Separates five tasks cleanly in a persistent 240px sidebar: Dashboard, Hospital Management, Driver Management, Reports & Analytics and Access Control.',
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
    reasoning: 'Includes a "Details Correct?" review loop after QR assignment so staff can catch mistakes and return to edit the form before recording the container.',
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
    caption: 'A short scanning process where container information is captured automatically (proposed mobile concept, not an implemented feature).',
    reasoning: 'Keeps the sequence strictly linear with no manual typing or branch menus, because the container details are already stored when hospital staff assign the QR code.',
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
    reasoning: 'Branches from one Admin Dashboard hub into four focused management tasks so each admin workflow stays separate and returns cleanly to the overview.',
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
    purpose: 'Give ward and lab staff a quick overview of registered containers, scheduled pickups and delayed collections.',
    mainInformation: 'Summary counts (Registered Containers, Scheduled Pickups, Collected/Disposed, Delayed Alerts), active delay alert banners and a searchable Recent Registered Containers table.',
    keyAction: 'Click + Register Container or search by container ID or ward.',
    layoutStructure: '240px staff sidebar beside 4 metric cards, a dedicated Collection Alerts block, and a searchable container status table.',
    designReasoning: 'Placing delayed pickup alerts right below the summary counters ensures overdue containers stand out before staff scroll through the full container table. In high-fidelity, colour-coded status pills separate Scheduled, In Transit, Collected and Disposed states at a glance.',
    whatChanged: 'Added clinical teal navigation active states, alert border emphasis for the 2 illustrative delayed pickups, and distinct tinted status badges so scheduled and collected states separate without scanning row text.',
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
    hasIllustrativeData: true,
    purpose: 'Log a new biomedical waste container and assign its QR tracking code before pickup.',
    mainInformation: 'Hospital facility, department or ward, waste category, container type, weight (kg), scheduled collection date and time, handling notes and an auto-generated QR preview.',
    keyAction: 'Assign QR Code & Register (or Clear Form).',
    layoutStructure: '12-column content grid split into an 8-column Waste Container Details form and a 4-column QR Code Assignment panel.',
    designReasoning: 'Keeping the QR preview beside the form instead of pushing it onto a second screen lets staff visually match the generated container ID (illustrative sample BT-2026-0413) and waste category while filling out facility, ward, weight and pickup time.',
    whatChanged: 'Added deep clinical teal framing to set the live QR card apart from left-side form inputs, switched container ID typography to monospaced Source Code Pro so characters stay distinct on quick inspection, grouped dropdowns cleanly with visible field padding, and separated the primary Assign QR Code & Register action from secondary Clear Form controls.',
    lowFi: {
      src: `${IMG_BASE}/container-registration-low.png`,
      alt: 'Low-fidelity wireframe of Container Registration placing the waste container details form on the left and the QR code assignment preview on the right',
      caption: 'Wireframe establishes the 8:4 form-to-QR spatial split before applying visual weight or status colour.',
      width: 1280,
      height: 1024,
    },
    highFi: {
      src: `${IMG_BASE}/container-registration-high.png`,
      alt: 'High-fidelity Container Registration screen showing Hospital Facility, Department or Ward, Waste Category, Container Type, Weight, Scheduled Collection Date and Time, Handling Notes, and QR Code Assignment panel for illustrative ID BT-2026-0413',
      caption: 'High-fi view applies teal containment, Source Code Pro ID styling, and clear button hierarchy to guide registration.',
      width: 1280,
      height: 1024,
    },
    comparisonCaption: 'Key Low-Fi → High-Fi transformation: turning the structural 8:4 form wireframe into a guided registration and live QR confirmation flow.',
  },
  {
    id: 'driver-scanning',
    number: '03',
    role: 'driver',
    roleLabel: 'Driver (Proposed Mobile Concept)',
    title: 'Driver QR Scanning',
    isProposedMobile: true,
    hasIllustrativeData: true,
    purpose: 'Proposed mobile concept allowing drivers to scan a container QR label during pickup without manual entry.',
    mainInformation: 'Driver duty status, camera QR viewfinder, and auto-logged confirmation details (Container ID, Waste Category, Hospital Name, Collection Time).',
    keyAction: 'Scan QR Code to log the pickup event automatically.',
    layoutStructure: '390px single-column mobile layout with a proposed-concept banner, camera QR viewfinder, 48px primary Scan button and auto-logged confirmation card.',
    designReasoning: 'Desktop sidebars and multi-column tables were dropped for this proposed concept so a driver can scan a label with one tap. Once scanned, the confirmation card shows Container ID, Waste Category, Hospital Name and Collection Time automatically.',
    whatChanged: 'Added On Duty status badge, crisp camera viewfinder corner guides, high-contrast 48px primary Scan button, and an auto-logged confirmation card keeping the Proposed Mobile Concept banner prominent.',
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
    purpose: 'Monitor hospital, driver and daily collection activity across all participating facilities.',
    mainInformation: '4 summary KPI cards (Hospitals, Drivers, Today Collections, Delayed Collections), weekly activity bar chart, upcoming Collection Schedule, alert banner and Recent Collection Activity table.',
    keyAction: 'Review Alerts or jump directly to Hospital Management, Driver Management or Reports & Analytics.',
    layoutStructure: '5-link admin sidebar, 4 KPI cards, a 7:5 split between Collection Activity Overview and Collection Schedule, an alert banner, and Recent Collection Activity.',
    designReasoning: 'Groups daily oversight into one screen so administrators can compare weekly activity against upcoming pickups and see delayed alerts without jumping between separate management tabs.',
    whatChanged: 'Replaced placeholder bar rectangles with a clinical teal weekly activity chart, elevated the Delayed Collections alert bar with semantic red borders, and styled monospaced collection timestamps.',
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
    hasIllustrativeData: true,
    purpose: 'Review existing hospital profiles, coordinator contacts and facility onboarding status, or register a new hospital.',
    mainInformation: 'Searchable Registered Hospitals table (name, campus zone, email, phone, Active/Pending status) paired with an Add Hospital form.',
    keyAction: 'Add Hospital or search existing hospital records.',
    layoutStructure: '8-column Registered Hospitals table with search and status badges paired beside a 4-column Add Hospital form.',
    designReasoning: 'Using the same 8:4 split pattern as Container Registration lets administrators check existing hospital locations and coordinator contacts while adding a new facility.',
    whatChanged: 'Introduced Active and Pending status pills inside the directory table, clearer spacing inside the Add Hospital panel, and consistent clinical primary button hierarchy.',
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
    hasIllustrativeData: true,
    purpose: 'View driver contact information and assign drivers to specific hospitals and pickup windows.',
    mainInformation: 'Collection Drivers & Assignments table (driver name, contact details, assigned hospital, collection schedule) and Assign Driver to Hospital panel.',
    keyAction: 'Assign Driver after selecting driver, hospital, collection days and pickup time.',
    layoutStructure: '8-column Collection Drivers and Assignments table alongside a 4-column Assign Driver to Hospital form.',
    designReasoning: 'Keeping driver contact details, current hospital assignments and pickup windows visible right next to the assignment form helps prevent overlapping schedules when updating routes.',
    whatChanged: 'Grouped pickup schedules and driver contacts into clean scannable columns while highlighting the Assign Driver CTA and active sidebar navigation item.',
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
    purpose: 'Filter historical waste collection records by hospital, waste category and date range.',
    mainInformation: 'Filter dropdowns, summary cards (containers logged, weight collected, disposed count), waste volume by category, status distribution and Collection Records table (illustrative sample data).',
    keyAction: 'Filter by Hospital, Waste Category or Date range to inspect matching records.',
    layoutStructure: 'Top 3-column filter bar (Hospital, Waste Category, Date), 3 summary metric cards, 2 category/status breakdowns, and a Collection Records table.',
    designReasoning: 'Orders the screen from broad filters down to individual container records, while marking the page clearly as illustrative sample data so placeholder totals are never confused with live metrics.',
    whatChanged: 'Replaced wireframe chart boxes with waste-volume category bars and status distribution visuals, added an explicit Illustrative Sample Data badge, and styled filter dropdowns.',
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
    hasIllustrativeData: true,
    purpose: 'Review and update user roles and permissions across Staff, Driver and Manager accounts.',
    mainInformation: 'Searchable User Roles & Permissions table displaying user name, role badge (Staff, Driver or Manager) and plain-text permissions.',
    keyAction: 'Search by user or role, or click Edit to update an account role.',
    layoutStructure: 'Single full-width searchable User Roles and Permissions table showing user name, colour-coded role pill, permission summary and Edit button.',
    designReasoning: 'Listing each user alongside plain-language permissions (such as Register Containers or Scan Container QR Codes) makes it easy for an administrator to audit who has access to each role view.',
    whatChanged: 'Added semantic role badges for Staff, Driver and Manager accounts paired with concise plain-language permission text and clean Edit button affordances.',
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

export type SystemMapRole = {
  id: BioTrackRole;
  stepNumber: string;
  roleTitle: string;
  handoffStage: string;
  responsibility: string;
  mainTask: string;
  flowTitle: string;
  flowSrc: string;
  flowAlt: string;
  flowWidth: number;
  flowHeight: number;
  screenTitles: string[];
  screenPreviewSrc: string;
  screenPreviewAlt: string;
  screenPreviewWidth: number;
  screenPreviewHeight: number;
  isProposedMobile?: boolean;
  designReasoning: string;
};

export const systemMapRoles: SystemMapRole[] = [
  {
    id: 'hospital-staff',
    stepNumber: 'Stage 01',
    roleTitle: 'Hospital Staff',
    handoffStage: 'Originates container record & assigns QR',
    responsibility:
      'Register biomedical waste containers at the hospital ward or laboratory, check generated QR identifiers, and watch scheduled pickup alerts.',
    mainTask: 'Enter waste details, verify the side-by-side QR assignment, and monitor pickup status on the staff dashboard.',
    flowTitle: 'Flowchart 02: Hospital Staff Flow',
    flowSrc: `${IMG_BASE}/hospital-staff-flow.png`,
    flowAlt: 'Flowchart 02 Hospital Staff Flow showing dashboard to container registration, QR assignment, review confirmation loop, and dashboard return',
    flowWidth: 1080,
    flowHeight: 619,
    screenTitles: ['01. Hospital Staff Dashboard', '02. Container Registration'],
    screenPreviewSrc: `${IMG_BASE}/container-registration-high.png`,
    screenPreviewAlt: 'High-fidelity Container Registration screen showing Hospital Facility, Waste Category, and live QR Code Assignment card',
    screenPreviewWidth: 1280,
    screenPreviewHeight: 1024,
    designReasoning:
      'Staff enter information once alongside a live QR preview and an explicit review step ("Details Correct?"), preventing downstream collection mismatches before a driver arrives.',
  },
  {
    id: 'driver',
    stepNumber: 'Stage 02',
    roleTitle: 'Collection Driver',
    handoffStage: 'Proposed mobile concept for pickup logging',
    responsibility:
      'Scan assigned QR labels physically during hospital waste pickup so collection time and handoff events are captured without retyping form data.',
    mainTask: 'Open the proposed mobile scanner, aim at the container QR code, and confirm the auto-logged record.',
    flowTitle: 'Flowchart 03: Driver Scanning Flow (Proposed Mobile Concept)',
    flowSrc: `${IMG_BASE}/driver-scanning-flow.png`,
    flowAlt: 'Flowchart 03 Driver Scanning Flow mapping camera scan to automatic container lookup and collection event recording',
    flowWidth: 1080,
    flowHeight: 418,
    screenTitles: ['03. Driver QR Scanning (Proposed Mobile Concept)'],
    screenPreviewSrc: `${IMG_BASE}/driver-scanning-high.png`,
    screenPreviewAlt: 'High-fidelity proposed mobile concept for Driver QR Scanner showing viewfinder frame and Scan Confirmed card',
    screenPreviewWidth: 390,
    screenPreviewHeight: 884,
    isProposedMobile: true,
    designReasoning:
      'Drops desktop sidebars and table inputs completely in favour of a 390px single-action camera viewfinder and confirmation card because field drivers operate one-handed during physical handoffs.',
  },
  {
    id: 'admin',
    stepNumber: 'Stage 03',
    roleTitle: 'Administrator',
    handoffStage: 'Audits network status, delays & access rules',
    responsibility:
      'Coordinate hospital onboarding, driver route schedules, collection analytics, delayed alerts, and user role permissions across the entire network.',
    mainTask: 'Review daily operational alerts and branch cleanly into Hospital Management, Driver Management, Reports, or Access Control.',
    flowTitle: 'Flowchart 04: Administrator Flow',
    flowSrc: `${IMG_BASE}/administrator-flow.png`,
    flowAlt: 'Flowchart 04 Administrator Flow branching from Admin Dashboard into Hospital Management, Driver Management, Reports and Analytics, and Access Control',
    flowWidth: 1080,
    flowHeight: 679,
    screenTitles: [
      '04. Admin Dashboard',
      '05. Hospital Management',
      '06. Driver Management',
      '07. Reports & Analytics',
      '08. Access Control',
    ],
    screenPreviewSrc: `${IMG_BASE}/admin-dashboard-high.png`,
    screenPreviewAlt: 'High-fidelity Admin Dashboard showing hospital, driver, and collection summaries, alert banner, and recent activity table',
    screenPreviewWidth: 1280,
    screenPreviewHeight: 1024,
    designReasoning:
      'Branches five focused admin views from one hub so facility directories, driver schedules, filtered reports, and role permissions stay scannable without competing on a single cluttered page.',
  },
];

export type ExceptionScenario = {
  id: string;
  title: string;
  roleAffected: string;
  trigger: string;
  proposedInterfaceResponse: string;
  recoveryAction: string;
  auditTrailNote: string;
};

export const exceptionScenarios: ExceptionScenario[] = [
  {
    id: 'qr-unscannable',
    title: 'QR code cannot be scanned',
    roleAffected: 'Collection Driver (Proposed Mobile Concept)',
    trigger: 'Wet, torn, or poorly lit QR label prevents the mobile camera viewfinder from decoding the container ID.',
    proposedInterfaceResponse:
      'Reveal a fallback "Enter Container ID manually" control below the 48px Scan button (using the printed Source Code Pro ID such as BT-2026-0412) and tag the event as Manual Entry.',
    recoveryAction: 'Driver logs the ID manually and taps "Flag Damaged Label" so hospital staff see a reprint reminder.',
    auditTrailNote: 'Distinguishes manual fallback entries from verified QR camera scans in Administrator Reports.',
  },
  {
    id: 'details-mismatch',
    title: 'Container details do not match',
    roleAffected: 'Collection Driver & Hospital Staff',
    trigger: 'Physical container waste type or weight differs from the registered record returned after scanning the QR code.',
    proposedInterfaceResponse:
      'Highlight conflicting fields beside a clear "Report Mismatch Before Pickup" option on the scan confirmation card instead of auto-confirming silently.',
    recoveryAction: 'Driver records an exception note (category or seal discrepancy) which surfaces as an amber warning on Hospital Staff and Admin views.',
    auditTrailNote: 'Preserves both the originally registered hospital record and the field discrepancy note without overwriting history.',
  },
  {
    id: 'collection-delayed',
    title: 'Collection is delayed',
    roleAffected: 'Hospital Staff & Administrator',
    trigger: 'A container scheduled for pickup passes its collection window without a recorded driver scan.',
    proposedInterfaceResponse:
      'Elevate the container into the top Collection Alerts banner paired with a red Delayed badge, elapsed delay duration, and high-contrast border.',
    recoveryAction: 'Hospital staff or administrators click into the record or open Driver Management to inspect schedule conflicts and reassign.',
    auditTrailNote: 'Surfaces delays above long tables so time-sensitive pickups do not get buried under routine Completed rows.',
  },
  {
    id: 'handoff-incomplete',
    title: 'Driver cannot complete a handoff',
    roleAffected: 'Collection Driver & Administrator',
    trigger: 'Storage room is locked, staff signatory is unavailable, or container seal is compromised during arrival.',
    proposedInterfaceResponse:
      'Offer structured handoff status chips ("Access Blocked", "Damaged Seal", "Reschedule Required") rather than leaving the route hanging in Scheduled state.',
    recoveryAction: 'Captures timestamp, driver name, and structured reason code so administrators see immediately why pickup stalled.',
    auditTrailNote: 'Turns a silent missed stop into an actionable exception row across Admin Dashboard and Reports.',
  },
  {
    id: 'missing-update',
    title: 'Administrator investigates a missing update',
    roleAffected: 'Administrator',
    trigger: 'A container stays In Transit or Pending longer than expected with no disposal confirmation.',
    proposedInterfaceResponse:
      'Allow filtering Reports & Analytics by Hospital, Waste Category, and Date to isolate stale records alongside assigned Driver schedule details.',
    recoveryAction: 'Administrator checks the last logged Source Code Pro timestamp, cross-references the assigned driver, and contacts the facility coordinator.',
    auditTrailNote: 'Keeps Hospital Management contacts and Driver Management route windows one click away from Reports.',
  },
];

export const accessibilityRationale = [
  {
    num: '01',
    title: 'Status labels beyond colour alone',
    detail:
      'Every status badge (Scheduled, In Transit, Collected, Disposed, Delayed) pairs an explicit readable label with distinct background fill and dark foreground ink so meaning does not depend purely on hue.',
  },
  {
    num: '02',
    title: 'Clinical text contrast & monospace IDs',
    detail:
      'Light #F7FAF9 and #FFFFFF surfaces pair with dark #181C1C body ink for readability in bright clinical rooms, while Source Code Pro separates look-alike container IDs and timestamps cleanly.',
  },
  {
    num: '03',
    title: 'Error recovery loops & proposed fallbacks',
    detail:
      'Hospital Staff Flow builds in a "Details Correct?" confirmation loop before saving, while proposed exception explorations add manual ID fallback and mismatch notes if a physical QR scan fails.',
  },
  {
    num: '04',
    title: 'Form validation & visible QR confirmation',
    detail:
      'Container Registration places the generated QR preview directly beside input fields so staff catch ward, category, or pickup-time mistakes before committing the record.',
  },
  {
    num: '05',
    title: 'Priority visibility for delayed collections',
    detail:
      'Both Hospital Staff and Admin Dashboards place Collection Alerts directly above multi-row tables so overdue containers remain visible at initial glance.',
  },
];
