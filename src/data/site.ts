// ─────────────────────────────────────────────────────────────
// Single source of truth for all site content.
// Edit text here — components render it. No need to touch markup.
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';

import akashaLogo from '../assets/awi_logo.png';
import birdLogo from '../assets/bird_logo.png';
import fujiconLogo from '../assets/fujicon_logo.png';
import hkiLogo from '../assets/hki_logo.png';
import informitLogo from '../assets/Informit_Primary_RGB_UPDATED.webp';
import mtqLogo from '../assets/mtq-mahasiswa-nasional.webp';
import odooLogo from '../assets/Odoo_Official_Logo.png';
import olieLogo from '../assets/olie_logo.png';
import puprLogo from '../assets/pupr_logo.png';
import srcLogo from '../assets/src_logo.jpg';
import telkomLogo from '../assets/telkom_university_logo.webp';
import wingsLogo from '../assets/wings_logo.png';

export const profile = {
  name: 'Andika Malraherawan Pradana',
  shortName: 'Andika',
  initials: 'AP',
  role: 'ERP Solution Architect & Odoo Technical Lead',
  // One-line value proposition shown under the name.
  pitch:
    'Leading end-to-end Odoo transformations that align business strategy, engineering teams, and DevOps.',
  // Search/social description only, not shown on the page.
  seoDescription:
    '8+ years leading end-to-end Odoo (v10–v20) transformations, aligning business strategy, engineering teams, and DevOps. Delivering SAP ECC & S/4HANA migrations into unified platforms across FMCG supply chain, distributor management, omnichannel e-commerce, event & F&B POS, and WhatsApp automation.',
  location: 'South Jakarta, DKI Jakarta, Indonesia',
  available: true,
  availableText: 'Open to opportunities',
  experienceYears: '8+',
  photo: '/andika.jpg',
  cv: '/cv_andika.pdf',
};

// Headline numbers under the hero. Do not repeat them in visible copy below.
export const heroStats = [
  { value: '9+', label: 'years of total work experience' },
  { value: '24,000+', label: 'POS orders per 14 days on OMNIX' },
  { value: '500+', label: 'fieldforce users on one platform' },
  { value: '34', label: 'provinces covered by PUPR budgeting' },
];

export const social = {
  email: 'andikamalraherawanpradana@gmail.com',
  phone: '+62 822-2753-9417',
  linkedin: 'https://linkedin.com/in/andikamp',
  linkedinHandle: 'andikamp',
  github: 'https://github.com/ampradana',
  githubHandle: 'ampradana',
  website: 'ampradana.my.id',
  whatsapp:
    'https://api.whatsapp.com/send/?phone=6282227539417&text&type=phone_number&app_absent=0',
  whatsappLabel: '0822-2753-9417',
};

// ── CV-specific content (used by the ATS résumé page /cv) ──────

// Plain professional summary for the résumé header (ATS reads this first).
export const cvSummary =
  'ERP Solution Architect and Odoo Technical Lead with 8+ years of experience across Odoo v10–v20 (Community & Enterprise), owning technical architecture, business/functional analysis, engineering teams, and cloud DevOps (Docker, CI/CD, AWS EKS). Proven track record leading SAP ECC & S/4HANA migrations and unifying FMCG supply chain, distributor management, omnichannel e-commerce, event/F&B POS, central kitchen, and WhatsApp Business automation into scalable platforms.';

// Skills grouped for a clean, parseable résumé list.
export const cvSkills: { group: string; items: string[] }[] = [
  { group: 'ERP & Frameworks', items: ['Odoo Framework (v10–v20, Community & Enterprise)', 'OWL', 'QWeb'] },
  { group: 'Programming', items: ['Python', 'JavaScript', 'SQL', 'HTML', 'XML'] },
  { group: 'Databases & Data', items: ['PostgreSQL', 'ETL pipelines', 'Data Warehouse integration'] },
  { group: 'Integration', items: ['SAP Business Partner (SAP ECC & S/4HANA)', 'REST API', 'Middleware development', 'Microsoft AX', 'JSON/OAuth', 'WhatsApp Business API (Meta)', 'Bird Workflow Studio (bird.com)', 'Webhooks'] },
  { group: 'Infrastructure & DevOps', items: ['Linux Server (Ubuntu/Debian)', 'Docker', 'Kubernetes (AWS EKS)', 'Git/GitHub', 'CI/CD', 'Nginx / SSL', 'On-premise & cloud (AWS, GCP)'] },
  { group: 'Practices', items: ['Agile & Scrum', 'Business analysis', 'UAT', 'Project management', 'Team leadership'] },
];

export const languages = [
  { name: 'Indonesian', level: 'Native' },
  { name: 'English', level: 'Professional (EPrT score: 480)' },
];

export const organizations = [
  { role: 'Vice Chairman', org: 'Himpunan Mahasiswa Teknik Komputer (HMTK), Telkom University', year: '2017' },
  { role: 'Minister of Strategic Action Studies', org: 'Badan Eksekutif Mahasiswa (BEM), Telkom University', year: '2018' },
];

export const about: string[] = [
  'I lead end-to-end Odoo ERP transformations — taking full ownership of technical architecture, developer teams, CI/CD, and cloud infrastructure (including AWS EKS), while working directly with stakeholders to diagnose operational pain points and map complex, undocumented workflows into clear ERP blueprints.',
  "I've unified fragmented ecosystems — including SAP ECC and S/4HANA migrations — into agile, all-in-one platforms. My domain coverage spans end-to-end FMCG operations (Sales, Purchase, Inventory, WMS, Distributor Management, Accounting), omnichannel e-commerce, flagship event POS, restaurant POS & central kitchen operations, and WhatsApp Meta chatbot automation.",
  'What I enjoy most is bridging business strategy and engineering — turning complicated systems into unified platforms that teams actually rely on. Always open to connect and discuss ERP architecture, Odoo transformations, or scalable operations 🚀',
];

// Display order of the skill groups.
export const skillGroups = ['ERP & Backend', 'Interface', 'Cloud & DevOps', 'Messaging', 'Monitoring'] as const;

export type Skill = {
  group: (typeof skillGroups)[number];
  name: string;
  desc: string;
  icon: string;
  color: string;
  logo?: ImageMetadata;
};

// `icon` = Simple Icons slug (rendered via cdn.simpleicons.org), `color` = brand hex.
export const skills: Skill[] = [
  { group: 'ERP & Backend', name: 'Odoo Framework', desc: 'Sales, Inventory, MRP, Accounting, POS, HRIS', icon: 'odoo', color: '714B67' },
  { group: 'ERP & Backend', name: 'Python', desc: 'Custom addons, REST API & middleware', icon: 'python', color: '3776AB' },
  { group: 'ERP & Backend', name: 'SQL & PostgreSQL', desc: 'Database design, ETL & data warehouse', icon: 'postgresql', color: '4169E1' },
  { group: 'Interface', name: 'HTML / XML / QWeb', desc: 'Odoo views, reports & custom UI', icon: 'html5', color: 'E34F26' },
  { group: 'Cloud & DevOps', name: 'Linux Server', desc: 'Ubuntu & Debian, Nginx/SSL, deployment', icon: 'linux', color: '4B5563' },
  { group: 'Cloud & DevOps', name: 'Cloud (AWS & GCP)', desc: 'AWS EKS / Kubernetes, web service hosting', icon: 'googlecloud', color: '4285F4' },
  { group: 'Cloud & DevOps', name: 'Docker & Git', desc: 'Containers, version control, CI/CD', icon: 'docker', color: '2496ED' },
  { group: 'Interface', name: 'JavaScript', desc: 'OWL/POS frontend, KDS & realtime UI', icon: 'javascript', color: 'E6B800' },
  { group: 'Messaging', name: 'WhatsApp Business API', desc: 'Enterprise chatbots, whitelist auth, webhooks', icon: 'whatsapp', color: '25D366' },
  { group: 'Messaging', name: 'Bird Workflow Development', desc: 'Conditional routing, API calls, human handoff', icon: 'bird', color: '1B75FF', logo: birdLogo },
  { group: 'Monitoring', name: 'Prometheus', desc: 'Real-time health metrics from on-premise servers and Dockerized services', icon: 'prometheus', color: 'E6522C' },
  { group: 'Monitoring', name: 'Grafana', desc: 'Observability dashboards for infrastructure and service health', icon: 'grafana', color: 'F46800' },
  { group: 'Monitoring', name: 'Uptime Kuma', desc: 'Uptime checks with notifications to Discord, email, and WhatsApp', icon: 'uptimekuma', color: '5CDD8B' },
];

export type LogoFit = 'contain' | 'cover' | 'zoom' | 'plain';

export type ExperienceItem = {
  role: string;
  company: string;
  logo?: ImageMetadata;
  logoFit?: LogoFit;
  period: string;
  // Web-only one-liner; /cv renders `points` and `impact` only.
  summary: string;
  points: string[];
  // Résumé results (/cv). The web shows `highlights`, limited to facts not told elsewhere on the page.
  impact: string[];
  highlights?: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: 'Sr Odoo Implementation',
    company: 'PT Sayap Mas Utama (WINGS Group)',
    logo: wingsLogo,
    logoFit: 'cover',
    period: 'Oct 2026 – Present',
    summary:
      'Leading an Odoo 20 Enterprise implementation for a WINGS Group sister company across retail, omnichannel, and supply chain.',
    points: [
      'Lead Odoo 20 Enterprise Edition implementation and system transformation initiatives for a WINGS Group sister company across retail, omnichannel, and supply-chain operations',
      'Collaborate with SAP Business Partners across SAP ECC and SAP S/4HANA on cross-system process alignment, master data governance, and ERP integration architecture',
      'Collaborate with the DevOps team on CI/CD build pipelines and AWS Kubernetes (EKS) infrastructure setup',
      'Coordinate directly with the Odoo Principal on official partner registration and enterprise implementation design',
      'Analyze operational workflows and map end-to-end functional specifications covering Inventory, Inbound/Warehouse, Omnichannel Sales, POS, and Accounting',
    ],
    impact: [
      'Odoo 20 Enterprise Edition',
      'SAP ECC & S/4HANA collaboration',
      'AWS EKS · CI/CD · Odoo Principal',
    ],
    highlights: ['SAP ECC & S/4HANA collaboration', 'AWS EKS · CI/CD · Odoo Principal'],
  },
  {
    role: 'Freelance / Independent Consultant — PM, Business Analyst & Lead Architect',
    company: 'PT Hutama Karya Infrastruktur',
    logo: hkiLogo,
    period: 'Apr 2026 – Present',
    summary:
      'Leading Tanya HKI, an enterprise WhatsApp chatbot, from requirements and architecture through production.',
    points: [
      'Serve as Project Manager, Business Analyst, and Lead Architect for the Tanya HKI Enterprise WhatsApp Chatbot (Phase 1 & Phase 2), leading an Odoo developer and a Bird workflow developer',
      'Delivered Phase 1 (Go-Live 29 Jul 2026): self-service vendor invoice tracking on Odoo 15 + Bird (Meta BSP) with 24-hour NPWP session verification, amount masking, and monitoring dashboard',
      'Leading Phase 2 multi-department rollout (Dec 2026 – Q1 2027): Corporate Secretary complaint flows with live human handoff, WhatsApp-whitelisted internal AP lookup, and vendor billing SLA / E-Payment notification readiness',
      'Provisioned Dockerized Odoo 15 + PostgreSQL 14 dev/prod infrastructure behind Nginx reverse proxy and automated SSL',
    ],
    impact: [
      'Phase 1 Live (29 Jul 2026)',
      'Phase 2 In Progress (Dec 2026 – Q1 2027)',
      'PM · BA · Tech Lead (2-dev team)',
    ],
  },
  {
    role: 'Technical & Functional Odoo Developer SPV',
    company: 'PT Akasha Wira International, Tbk.',
    logo: akashaLogo,
    period: 'Mar 2021 – Oct 2026',
    summary:
      'Ran Odoo for fieldforce and distributor operations, then led the IT team behind the OMNIX restaurant platform.',
    points: [
      'Development on Odoo 11 framework — Sales, Inventory, Purchase, CRM, SFA Reporting & Middleware',
      'Manage & maintain Odoo for fieldforce and Distributor Management System',
      'Integration with Microsoft AX ERP and ETL Data Warehouse pipelines',
      'Internal Android app integration & REST API development for fieldforce',
      'Full migration: Odoo v11 → v14 → v16',
      'REST API integration for Sampoerna (Mitra AYO SRC)',
      "OMNIX — IT team leader for the Olie's Restaurant POS & ERP platform: HQ-centric multi-outlet architecture, central kitchen manufacturing, kiosk & KDS, 3 outlets live on Odoo 18",
    ],
    impact: [
      '500+ fieldforce users on platform',
      'Manual reporting ↓ 70% → real-time dashboard',
      '200+ active distributor routes managed',
      'Order processing time ↓ from ~4 hrs to <30 min',
      'Stockout incidents ↓ ~40% via automated reorder alerts',
      '3 system integrations: MS AX · Android SFA · ETL DWH',
      'OMNIX: 3 outlets live, 24,000+ POS orders per 14 days',
    ],
    highlights: [
      'Manual reporting ↓ 70% → real-time dashboard',
      'Order processing time ↓ from ~4 hrs to <30 min',
      'Stockout incidents ↓ ~40% via automated reorder alerts',
      '3 system integrations: MS AX · Android SFA · ETL DWH',
    ],
  },
  {
    role: 'Odoo Developer & Project Leader',
    company: 'PT Fujicon Priangan Perdana',
    logo: fujiconLogo,
    period: 'Apr 2019 – 2021',
    summary:
      'Led technical and functional Odoo implementations across client projects, from process analysis to deployment.',
    points: [
      'Odoo customization & addon development (v10, v12, v13, v14)',
      'Lead technical & functional Odoo implementation across projects',
      'Business & system process analysis, design system architecture',
      'Agile & Scrum project management, team coordination',
      'QA, bug fixing, UAT, software testing',
      'DevOps — server setup & web service management',
    ],
    impact: [],
  },
  {
    role: 'IT Support – Outsourcing',
    company: 'Rektorat Telkom University',
    logo: telkomLogo,
    logoFit: 'zoom',
    period: 'Feb – Jun 2018',
    summary:
      'Supported campus accreditation, databases, and network infrastructure.',
    points: [
      'Campus accreditation support & document preparation',
      'Database creation & management',
      'Internet network infrastructure setup',
    ],
    impact: [],
  },
];

// Optional fields: `role` / `period` add a byline under the title,
// `featured` highlights the card as flagship work.
// Featured projects render as case studies and use `caseStudy`.
export type CaseStudy = {
  problem: string;
  solution: string;
  result: string;
  highlights: { value: string; label: string }[];
};

export type Project = {
  tag: string;
  title: string;
  role?: string;
  period?: string;
  featured?: boolean;
  summary: string;
  caseStudy?: CaseStudy;
  desc: string;
  meta: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    tag: 'Flagship · F&B · POS & ERP',
    title: "OMNIX — Olie's Restaurant POS & ERP",
    role: 'IT Team Leader & Lead Developer',
    period: '2025 – Oct 2026 · full project ownership',
    featured: true,
    summary: "The POS and ERP platform that runs the Olie's fast-food chain end to end.",
    caseStudy: {
      problem: "Olie's relied on a paid third-party ESB to run its restaurants.",
      solution: 'A custom Odoo 18 platform: HQ is the single source of truth for stock, and outlet nodes run POS only.',
      result: 'A new outlet is onboarded with data only, no code change.',
      highlights: [
        { value: '65', label: 'custom modules at HQ' },
        { value: '3', label: 'outlets live' },
        { value: '< 5 min', label: 'SLA per order' },
        { value: '57', label: 'uptime monitors' },
      ],
    },
    desc: "OMNIX is the POS and ERP platform running the Olie's fastfood chain end-to-end, and the flagship platform I led from greenfield architecture through multi-outlet production — owning architecture, development, infrastructure, go-live, and the IT team behind it. We replaced a paid third-party ESB with a fully custom Odoo 18 Community stack: an HQ-centric design where headquarters is the single source of truth for stock and each outlet is a warehouse fed through inter-warehouse transit, while outlet nodes run POS only and are pulled by HQ over a tunnel. On top of that sit self-order kiosks, kitchen display and monitoring screens, customer queue displays, multi-printer receipt routing, a full central-kitchen manufacturing chain (raw material → trimming → marination → breading → finished goods), GrabFood order ingestion, Xendit and BRI EDC payments, and automated daily reconciliation with alerting.",
    meta: [
      'Outlets: Semanggi, Alam Sutera, Margonda',
      '57 custom modules on outlet nodes',
      'Saved 100s juta IDR/year in ESB subscription fees',
    ],
    stack: ['Odoo 18 Community', 'Python', 'JavaScript / OWL', 'PostgreSQL', 'XML-RPC', 'Kiosk POS', 'KDS', 'Manufacturing', 'GrabFood API', 'Xendit · BRI EDC', 'Docker', 'Nginx / SSL'],
  },
  {
    tag: 'Featured · WhatsApp API · Odoo 15',
    title: 'Tanya HKI — Enterprise WhatsApp Chatbot (Phase 1 & 2)',
    role: 'Project Manager, Business Analyst & Lead Architect',
    period: 'Apr 2026 – Q1 2027 · PT Hutama Karya Infrastruktur',
    featured: true,
    summary: 'A WhatsApp Business platform that connects vendors and internal teams to Odoo.',
    caseStudy: {
      problem: 'Vendors needed a self-service way to check invoice status over WhatsApp.',
      solution: 'A guided Bird flow connected to Odoo 15, with verified sessions, masked amounts, and call-center fallback.',
      result: 'Phase 1 went live on 29 Jul 2026. Phase 2 is extending it to more departments.',
      highlights: [
        { value: '82', label: 'steps in the Bird flow' },
        { value: '24 h', label: 'verified sessions' },
        { value: '2', label: 'developers led' },
      ],
    },
    desc: "Enterprise WhatsApp Business platform for PT Hutama Karya Infrastruktur (BUMN), where I serve as Project Manager, Business Analyst, and Lead Architect — translating multi-department requirements into system blueprints and leading an Odoo developer and a Bird workflow developer from build through production. Phase 1 (live 29 Jul 2026) delivered self-service vendor invoice tracking with 24-hour NPWP-verified sessions, two-digit amount masking, call-center fallback, and an integrated monitoring dashboard. Phase 2 (kicked off Dec 2026 across two releases) scales Tanya HKI across departments: Release 1 restructures the menu for Corporate Secretary complaints (3 auto-tagged categories), official information channels, and live human handoff; Release 2 adds WhatsApp-whitelisted internal AP/outstanding-balance lookup, unsubmitted-invoice PIC fallback, and integration readiness for end-to-end vendor billing tracking, SLA timers, payment estimation, proactive E-Payment alerts, and ratings.",
    meta: [
      'Phase 1: 6/5-stage invoice tracking & delivery webhook dashboard',
      'Phase 2 R1 (Dec 2026): 4-pillar menu, auto-tagged complaints & human handoff',
      'Phase 2 R2 (Q1 2027): WA-whitelisted internal lookup & billing SLA/E-Payment alerts',
      'Dockerized Odoo 15 + PostgreSQL 14 stack behind Nginx & SSL',
    ],
    stack: ['Odoo 15 Community', 'Python', 'JavaScript / QWeb', 'WhatsApp Business API', 'Bird Flows (Meta BSP)', 'REST API & Webhooks', 'PostgreSQL 14', 'Docker', 'Nginx / SSL'],
  },
  {
    tag: 'FMCG · Distributor',
    title: 'Distributor Management System — ARO',
    role: 'Technical & Functional Lead',
    period: 'PT Akasha Wira International, Tbk.',
    summary: 'Distributor management for fieldforce teams, with an engine that calculates replenishment orders automatically.',
    desc: 'End-to-end DMS for fieldforce operations at PT Akasha Wira International Tbk. Covers route planning, beat scheduling, SFA mobile reporting, CRM, inventory visibility, and bidirectional middleware integration with Microsoft AX ERP and ETL Data Warehouse. Includes an Automatic Replenishment Order engine that computes optimal purchase quantities from P13W rolling sales, stock buffer targets, and safety-stock rules — eliminating manual calculation by sales ops.',
    meta: ['200+ distributor routes', 'Route planning & beat scheduling', 'P13W-based replenishment'],
    stack: ['Odoo v11/v14/v16', 'Python', 'REST API', 'Microsoft AX', 'ETL / DWH', 'Android SFA'],
  },
  {
    tag: 'API Integration · FMCG',
    title: 'Sampoerna Mitra AYO SRC',
    summary: "Middleware that keeps orders, outlets, and stock in sync between Odoo and Sampoerna's Mitra AYO SRC.",
    desc: "Built a REST API middleware layer connecting Odoo DMS with Sampoerna's Mitra AYO SRC platform. Enabled real-time sync of sales orders, outlet data, stock availability, and delivery status — eliminating double-entry across both systems.",
    meta: ['10+ API endpoints', 'Real-time sync < 3s latency', 'Eliminated 100% double-entry', 'Thousands of SRC outlets'],
    stack: ['REST API', 'Python Middleware', 'Odoo v16', 'JSON/OAuth'],
  },
  {
    tag: 'Migration · DevOps',
    title: 'Odoo v11 → v14 → v16 Migration',
    summary: 'A phased migration of 20+ custom modules across three major Odoo versions.',
    desc: 'Full multi-phase migration of 20+ custom modules across three major Odoo versions. Covered data migration, ORM refactoring, view/report updates, regression testing, and zero-downtime cutover using blue-green deployment on Linux servers.',
    meta: ['Zero data loss', 'Downtime < 4 hrs per cutover', 'UAT coverage 100%', 'Dockerized staging'],
    stack: ['Odoo v11/v14/v16', 'PostgreSQL', 'Docker', 'Linux Ubuntu', 'Git'],
  },
  {
    tag: 'Government · ERP · Infrastructure',
    title: 'Odoo RAB SPAM — Kementerian PUPR',
    summary: 'Automated, SNI-based budget estimates for drinking-water projects in regional PUPR offices.',
    desc: 'Automated Budget Estimation (RAB) calculation system for the Ministry of Public Works (PUPR) under the SPAM drinking-water infrastructure program. Regional PUPR offices across all 34 provinces generate standardized RAB documents automatically, governed by SNI unit-cost data controlled centrally. RAB recalculates automatically whenever central SNI master data updates — every regional estimate stays aligned with national standards without manual rework.',
    meta: ['Auto recalculation when central SNI data changes', 'Standardized RAB per region'],
    stack: ['Odoo', 'Python', 'XML/QWeb', 'SNI Master Data', 'Report Engine'],
  },
  {
    tag: 'Research · SDN · AI',
    title: 'SDN Load Balancing via ANN',
    summary: 'Published thesis on using a neural network to balance load in software-defined networks.',
    desc: 'Undergraduate thesis: designed and tested an Artificial Neural Network model to automate load-balancing decisions on Software Defined Networks, benchmarked against round-robin and least-connection across simulated topologies. Published on ARPN Journals — awarded Grade A.',
    meta: ['ANN vs. traditional algorithms', 'SDN simulation environment'],
    stack: ['SDN', 'ANN / ML', 'Python', 'Mininet', 'Research'],
  },
];

export type Client = {
  name: string;
  sector: string;
  logo?: ImageMetadata;
  logoFit?: LogoFit;
};

// Real organizations with live / delivered work.
export const clients: Client[] = [
  { name: 'Akasha Wira International', sector: 'FMCG · Beverages', logo: akashaLogo },
  { name: 'Hutama Karya Infrastruktur', sector: 'Infrastructure · BUMN', logo: hkiLogo },
  { name: "Olie's Restaurant", sector: 'F&B', logo: olieLogo },
  { name: 'Sampoerna', sector: 'Mitra AYO SRC', logo: srcLogo, logoFit: 'cover' },
  { name: 'Kementerian PUPR', sector: 'Government · SPAM', logo: puprLogo },
  { name: 'Fujicon Priangan', sector: 'ERP Consulting', logo: fujiconLogo },
  { name: 'Telkom University', sector: 'Education', logo: telkomLogo, logoFit: 'zoom' },
];

export const education = {
  degree: 'Bachelor of Computer Engineering (B.E)',
  school: 'Telkom University',
  grade: 'Grade: A',
  logo: telkomLogo,
  logoFit: 'zoom' as LogoFit,
  thesis:
    'Load Balancing Analysis on Software Defined Networks (SDN) using Artificial Neural Network (ANN) Methods — Grade: A',
  thesisTitle:
    'Load Balancing Analysis on Software Defined Networks (SDN) using Artificial Neural Network (ANN) Methods',
  thesisLink: 'https://arpnjournals.org/andikamp-journals',
  thesisLinkLabel: 'arpnjournals.org/andikamp-journals',
};

export type Certification = {
  icon: string;
  name: string;
  org: string;
  logo?: ImageMetadata;
  logoFit?: LogoFit;
};

export const certifications: Certification[] = [
  { icon: '🏆', name: '1st Place Scientific Writing', org: 'MTQ Telkom University', logo: mtqLogo },
  { icon: '📜', name: 'Odoo Technical Training', org: 'Akhmad Daniel Sembiring — Udemy', logo: odooLogo },
  { icon: '📜', name: 'InformIT Training Course', org: 'Informit Training Center', logo: informitLogo },
];
