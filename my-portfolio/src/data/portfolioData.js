import tmsDashboard from '../assets/TMS/Dashboard.png';
import tmsLogin from '../assets/TMS/login.png';
import billDashboard from '../assets/Bill-System/dashboard.png';
import billLogin from '../assets/Bill-System/login.png';
import invSuperadmin from "../assets/Inventory-Man't/SuperadminDashboard.png";
import invUserPage from "../assets/Inventory-Man't/userPage.png";
import invLogin from "../assets/Inventory-Man't/login.png";
import restaurantItems from '../assets/Restaurant/items.png';
import restaurantStock from '../assets/Restaurant/stock.png';
import cvImage from '../assets/CV/cv.png';

export const personalInfo = {
  name: 'Yoseph Hailemariam',
  role: 'Full-Stack Engineer & Team Lead',
  shortBio:
    'I build enterprise systems — payments, public infrastructure, and operations software — from database schema to production. .NET and Angular/React are home.',
  location: 'Addis Ababa, Ethiopia',
  phone: '+251-9 20 49 67 30',
  email: 'yosephhaile99@gmail.com',
  github: 'https://github.com/yosephh544',
  linkedin: 'https://linkedin.com/in/yoseph-h-mariam',
  status: 'Open to senior full-stack & technical lead roles',
  cvImage,
  resumePath: '/resume.pdf',
};

export const educationData = [
  {
    institution: 'Hilcoe School of Computer Science and Technology',
    degree: 'BSc Software Engineering',
  },
];

export const languagesData = [{ language: 'English', proficiency: 'Fluent' }, { language: 'Amharic', proficiency: 'Fluent' }];

export const techBadges = [
  'C#',
  '.NET 9/10',
  'ASP.NET Core',
  'Angular 20',
  'React 19',
  'TypeScript',
  'PostgreSQL',
  'SQL Server',
  'EF Core',
  'Docker',
  'IIS',
];

export const skillsCategories = [
  {
    name: 'Backend',
    icon: 'Server',
    items: ['C#', '.NET 9/10', 'ASP.NET Core', 'EF Core', 'REST APIs', 'SignalR', 'Java', 'Spring Boot', 'Python'],
  },
  {
    name: 'Frontend',
    icon: 'Layout',
    items: ['Angular 20', 'React 19', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'SCSS', 'Vite'],
  },
  {
    name: 'Data & Reporting',
    icon: 'Database',
    items: ['SQL Server', 'PostgreSQL', 'T-SQL', 'Indexing', 'Schema design', 'SSRS'],
  },
  {
    name: 'Payments & Security',
    icon: 'CreditCard',
    items: ['JWT', 'RBAC', 'Policy permissions', 'Telebirr', 'M-PESA', 'CBE Birr', 'Settlement', 'Reconciliation', 'Webhooks'],
  },
  {
    name: 'Platform & Delivery',
    icon: 'Cloud',
    items: ['Docker', 'IIS', 'YARP', 'Nginx', 'GitHub Actions', 'Linux', 'Windows Server'],
  },
  {
    name: 'Quality & Leadership',
    icon: 'Users',
    items: ['xUnit', 'Moq', 'Code review', 'Team leadership', 'Architecture', 'Production support'],
  },
];

export const projectsData = [
  {
    id: 'skypay',
    title: 'SkyPay Payment Platform',
    category: 'Payments',
    group: 'Payments',
    role: 'Full-Stack Engineer',
    tagline: 'One API for Ethiopian payments — Telebirr, M-PESA, CBE Birr, and bank cards.',
    description:
      'A modular payment platform that hides provider complexity behind one integration for merchants, with separate admin, merchant, identity, and monitoring services.',
    contribution:
      'Engineered the modular .NET core and Angular portals: identity, merchant onboarding, provider routing, settlement, reconciliation, and health monitoring.',
    bullets: [
      'Provider abstraction across Telebirr, M-PESA, CBE Birr, bank cards, and more.',
      'Identity, merchant, admin, and payment modules with dynamic permissions.',
      'Settlement, reconciliation, refunds, API keys, webhooks, and a sandbox.',
      'YARP gateway plus a monitor that probes every service and keeps health history.',
    ],
    technologies: ['ASP.NET Core 9', '.NET 9', 'Angular 20', 'PostgreSQL 16', 'YARP', 'Docker', 'xUnit', 'GitHub Actions'],
    outcome: 'Runs merchant onboarding and payment operations across the SkyPay suite.',
    cover: {
      big: 'SkyPay',
      sub: 'Payments infrastructure',
      modules: ['Identity', 'Payment', 'Admin', 'Merchant', 'Monitor'],
      kicker: 'Flagship',
    },
    githubUrl: personalInfo.github,
  },
  {
    id: 'daf-support',
    title: 'DAF Support Operations',
    category: 'Enterprise',
    group: 'Enterprise',
    role: 'Full-Stack Engineer',
    tagline: 'SLA tickets, proactive touchpoints, and a client portal in one platform.',
    description:
      'An enterprise customer-support platform with two motions — scheduled touchpoints with CSAT, and SLA-backed reactive tickets — plus a commercial pipeline and client self-service.',
    contribution:
      'Built the ASP.NET Core + React platform on a nine-role permission catalog, from SLA tickets and touchpoints to the client portal.',
    bullets: [
      'Nine fixed roles driven by a central permission catalog.',
      'SLA-backed tickets with conversation threads and escalation.',
      'Proactive touchpoints with CSAT capture and follow-up.',
      'Commercial pipeline, client portal, and project reporting.',
    ],
    technologies: ['ASP.NET Core', 'EF Core', 'React 19', 'TypeScript', 'SQL Server', 'JWT'],
    outcome: 'Gives support, sales, and leadership one operational view of every client.',
    cover: {
      big: 'DAF',
      sub: 'Support operations',
      modules: ['Tickets', 'Touchpoints', 'CSAT', 'Pipeline', 'Portal'],
    },
    githubUrl: personalInfo.github,
  },
  {
    id: 'daftech-pme',
    title: 'PME Planning & Evaluation',
    category: 'Enterprise',
    group: 'Enterprise',
    role: 'Full-Stack Engineer',
    tagline: 'Connect plans to verified performance, from programs to daily tasks.',
    description:
      'An institutional planning, monitoring and evaluation suite covering strategic plans, programs, projects, workpackages, activities, and tasks with weighted progress.',
    contribution:
      'Built the plan-to-evaluation pipeline, weighted progress engine, KPI verification, audit trails, and bilingual Angular UI.',
    bullets: [
      'Six-stage planning pipeline from strategic plans down to tasks.',
      'Weighted progress (WQT) with sprints and milestone tracking.',
      'KPI verification workflow with evidence and audit trails.',
      'Bilingual UI (English/Amharic) with Gregorian and Ethiopian calendars.',
    ],
    technologies: ['.NET 10', 'EF Core', 'Angular', 'SQL Server', 'Signals', 'i18n'],
    outcome: 'Makes institutional performance auditable from plan to verified result.',
    cover: {
      big: 'PME',
      sub: 'Plan → Evaluate',
      modules: ['Plans', 'KPIs', 'Review', 'Audit'],
    },
    githubUrl: personalInfo.github,
  },
  {
    id: 'restaurant-os',
    title: 'Restaurant Operations Platform',
    category: 'Commerce',
    group: 'Products',
    role: 'Full-Stack Engineer',
    tagline: 'QR ordering, kitchen flow, inventory, and billing for multi-branch restaurants.',
    description:
      'A tenant-aware restaurant platform covering customer QR ordering, kitchen and bar boards, per-branch inventory with recipes, billing, and payment verification.',
    contribution:
      'Delivered QR ordering, the staff inbox, kitchen/bar flow, recipe-based stock consumption, and bank-receipt verification.',
    bullets: [
      'Customer QR menu with cart, dine-in/takeaway, and live order status.',
      'Staff order inbox plus kitchen and bar boards.',
      'Recipe-based inventory consumption across branches.',
      'Bank receipt verification and settlement checks.',
    ],
    technologies: ['ASP.NET Core', 'Angular 20', 'SQL Server', 'QR Ordering'],
    outcome: 'Runs multi-branch restaurant operations from one tenant-aware system.',
    screenshots: [
      {
        id: 'items',
        label: 'Items & categories',
        description: 'Inventory catalog with categories, purchase units, and minimum levels.',
        src: restaurantItems,
      },
      {
        id: 'stock',
        label: 'Live stock',
        description: 'Per-branch balances, low-stock flags, and weighted stock value.',
        src: restaurantStock,
      },
    ],
    githubUrl: personalInfo.github,
  },
  {
    id: 'water-utility-billing',
    title: 'Water Utility Billing (BPS)',
    category: 'Public sector',
    group: 'Public sector',
    role: 'Full-Stack Engineer & Team Lead',
    tagline: 'Nationwide municipal billing with offline meter reading and revenue workflows.',
    description:
      'An enterprise billing and revenue platform deployed across multiple cities and utilities, built around offline field work and high-volume collection.',
    contribution:
      'Led core modules and nationwide rollout with Angular/React, .NET, SQL Server, offline sync, SignalR, and SSRS.',
    bullets: [
      'End-to-end billing: reading, tariff rules, printing, settlement, penalties.',
      'Offline/online meter sync with conflict-free batch updates.',
      'CRM and HRM modules for service and meter-reader operations.',
      'Real-time collection dashboards (SignalR) and SSRS reporting.',
    ],
    technologies: ['C#', '.NET', 'Angular', 'React', 'SQL Server', 'SignalR', 'SSRS'],
    outcome: 'Deployed across municipal utilities; demonstrated to UNICEF delegates.',
    screenshots: [
      {
        id: 'dashboard',
        label: 'Main dashboard',
        description: 'Revenue collection, active billing cycles, and utility operations.',
        src: billDashboard,
      },
      {
        id: 'login',
        label: 'Login portal',
        description: 'Role-based access for billing operators and administrators.',
        src: billLogin,
      },
    ],
    githubUrl: personalInfo.github,
  },
  {
    id: 'transport-management',
    title: 'Transport Management (DPMS)',
    category: 'Public sector',
    group: 'Public sector',
    role: 'Full-Stack Developer',
    tagline: 'Driver and public transport management for regional agencies.',
    description:
      'A centralized Driver and Public Transport Management System deployed for the Oromia and Benishangul transport agencies.',
    contribution:
      'Led core modules, APIs, SSRS reports, and SQL tuning for Oromia and Benishangul transport agencies.',
    bullets: [
      'Regional vehicle registry and inspection history.',
      'Driver licensing, point deductions, and renewal workflows.',
      'Transit scheduling and freight manifest tracking.',
      'RBAC, SSRS reporting, and SQL tuning for large datasets.',
    ],
    technologies: ['C#', '.NET', 'Angular', 'React', 'SQL Server', 'SSRS', 'IIS'],
    outcome: 'Lives at regional transport agencies across Oromia and Benishangul.',
    screenshots: [
      {
        id: 'dashboard',
        label: 'Transport dashboard',
        description: 'Regional vehicle statistics, licensing records, and terminal activity.',
        src: tmsDashboard,
      },
      {
        id: 'login',
        label: 'Bureau login',
        description: 'Access scoped to regional branches and checkpoint operators.',
        src: tmsLogin,
      },
    ],
    githubUrl: personalInfo.github,
  },
  {
    id: 'pharmacy-inventory',
    title: 'Pharmacy Inventory & POS',
    category: 'Healthcare',
    group: 'Products',
    role: 'Full-Stack Developer',
    tagline: 'Multi-batch inventory and point of sale with FEFO dispatch.',
    description:
      'A dispensary and retail pharmacy platform with multi-batch stock tracking, expiry alerts, FEFO dispatch, and a fast cashier flow.',
    contribution:
      'Designed the batch schema and FEFO algorithm; built the React admin and cashier interfaces.',
    bullets: [
      'Multi-batch medicine tracking with expiry monitoring.',
      'FEFO dispatch to cut expired-stock losses.',
      'POS cashier flow with instant totals and stock deduction.',
      'Role-based superadmin, pharmacist, and cashier access.',
    ],
    technologies: ['React', 'C#', '.NET', 'SQL Server', 'Tailwind CSS', 'REST APIs'],
    outcome: 'Reduces expiry losses and speeds up dispensary checkout.',
    screenshots: [
      {
        id: 'superadmin',
        label: 'Superadmin dashboard',
        description: 'Inventory metrics, low-stock alerts, and branch monitoring.',
        src: invSuperadmin,
      },
      {
        id: 'user',
        label: 'Cashier page',
        description: 'Batch selection, pricing, and checkout logging.',
        src: invUserPage,
      },
      {
        id: 'login',
        label: 'Pharmacy login',
        description: 'Role-based authentication for staff roles.',
        src: invLogin,
      },
    ],
    githubUrl: personalInfo.github,
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    category: 'Web',
    group: 'Products',
    role: 'Design & Build',
    tagline: 'An editorial, accessible showcase built with React 19 and Tailwind 4.',
    description:
      'The site you are reading: a fast, accessible portfolio with light/dark themes and screenshot-backed case studies.',
    contribution:
      'Designed and implemented the token system, responsive layout, case-study modals, and accessible light/dark themes.',
    bullets: [
      'Semantic design tokens for light and dark themes.',
      'Responsive, keyboard-accessible layout with reduced-motion support.',
      'Filterable case studies with screenshot galleries.',
      'React 19 + Tailwind CSS 4 + Motion, no UI framework.',
    ],
    technologies: ['React 19', 'Vite', 'Tailwind CSS 4', 'Motion', 'Lucide'],
    outcome: 'A concise showcase of the systems above.',
    cover: {
      big: 'YH.',
      sub: 'This site',
      modules: ['React 19', 'Tailwind 4', 'Motion', 'A11y'],
    },
    githubUrl: personalInfo.github,
  },
];

export const projectFilters = ['All', 'Payments', 'Public sector', 'Enterprise', 'Products'];

export const experienceTimeline = [
  {
    period: 'Feb 2026 — Present',
    role: 'Full-Stack Developer',
    organization: 'DAF-TEH Computer Engineering',
    scope: 'Transport Management Agencies (DPMS)',
    description: 'Leading the Driver and Public Transport Management System for regional agencies.',
    highlights: [
      'Lead core modules across Angular, React, .NET, and SQL Server.',
      'Build REST APIs, integrations, and SSRS reporting.',
      'Deploy and support production for Oromia and Benishangul agencies.',
      'Tune queries and indexing for large municipal datasets.',
    ],
    technologies: ['Angular', 'React', '.NET', 'SQL Server', 'SSRS', 'IIS'],
  },
  {
    period: 'Jul 2025 — Jan 2026',
    role: 'Full-stack Developer & Team Lead',
    organization: 'DAF-TEH Computer Engineering',
    scope: 'Municipal Water Utility Systems',
    description: 'Led development and nationwide rollout of municipal billing software.',
    highlights: [
      'Led multiple billing modules from API to UI.',
      'Built tariff logic, CRM/HRM, offline meter sync, and integrations.',
      'Supported production for utilities across the country.',
    ],
    technologies: ['Angular', 'React', '.NET', 'C#', 'SQL Server', 'SignalR'],
  },
  {
    period: 'May 2025',
    role: 'Software Engineering Intern',
    organization: 'DAFTech Social ICT Solutions PLC',
    scope: 'Product team',
    description: 'Shipped features and database work in a professional engineering team.',
    highlights: ['Built features, API endpoints, and database fixes.'],
    technologies: ['C#', 'SQL Server', 'REST APIs'],
  },
];
