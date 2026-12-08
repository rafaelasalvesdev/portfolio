// src/data/locales/en.js
import { SHARED_PROFILE, SHARED_PROJECTS, SHARED_SKILLS } from '../shared';

export const en = {
  meta: {
    pageTitle: 'Rafaela dos Santos Alves // Junior Web Developer | Front-End & UI/UX',
  },

  topBar: {
    unitLabel: 'RAFAELA ALVES',
    statusNominal: 'AVAILABLE',
    resumeShort: 'CV / PDF',
    languageSelectorLabel: 'Language selector',
  },

  hero: {
    badge: `${SHARED_PROFILE.unitCode} // FRONT-END & UI/UX`,
    name: 'RAFAELA DOS SANTOS ALVES',
    subline: 'JUNIOR WEB DEVELOPER / FRONT-END / UI & UX DESIGN',
    statusCardLabel: 'OPERATIONAL SUMMARY',
    statusBadge: 'NOMINAL',
    pitch:
      'Junior web developer graduated from the Technical Program in Internet Systems at UFSM, with professional experience in graphic design and UI/UX. I combine visual communication, typography, and usability with clean, modular code to build responsive and accessible web interfaces.',
    availabilityLabel: 'AVAILABILITY',
    availabilityValue: 'OPEN TO OPPORTUNITIES',
    locationLabel: 'LOCATION',
    locationValue: 'SANTA MARIA, RS, BRAZIL · REMOTE',
    ctaProjects: 'Inspect Projects',
    ctaResume: 'Download Resume (PDF)',
    portraitCaption: 'FRONT-END & UI/UX · UFSM',
    portraitHint: 'DROP PUBLIC/IMAGES/PORTRAIT.JPG',
    receiverSector: 'RECEIVER // SECTOR 01',
    signalLocked: 'SIGNAL LOCKED',
    signalTuning: 'TUNING SIGNAL...',
    autoScanOn: 'AUTO: ON',
    autoScanOff: 'AUTO: OFF',
    tunerLabel: 'TUNER',
    tunerTitle: 'Click to cycle station',
    nextStationLabel: 'Next radio station',
    transcriptionLabel: 'TRANSCRIPTION',
    motto: 'Combining visual communication, typography, and usability with clean, modular code.',
    stations: [
      {
        channel: 'CH 01',
        frequency: '091.700',
        dialPercent: 20,
        knobDeg: -50,
        waveSpeed: '2.8s',
        message:
          'Combining visual communication, typography, and usability with clean, modular code.',
      },
      {
        channel: 'CH 02',
        frequency: '163.000',
        dialPercent: 50,
        knobDeg: 0,
        waveSpeed: '3.6s',
        message:
          'Active stack: React, Vite, Tailwind CSS, TypeScript, Angular, Python, Django & PostgreSQL.',
      },
      {
        channel: 'CH 03',
        frequency: '214.500',
        dialPercent: 80,
        knobDeg: 52,
        waveSpeed: '2.1s',
        message:
          'Open to Junior Web Developer (Front-End / UI/UX) roles · Portuguese Native & English C2.',
      },
    ],
  },

  guidebook: {
    bannerTitle: 'RAFAELA ALVES // PORTFOLIO DOSSIER',
    navAriaLabel: 'Portfolio sections',
    tabs: [
      { id: 'profile', label: 'PROFILE' },
      { id: 'skills', label: 'DIAGNOSTICS' },
      { id: 'experience', label: 'EXPERIENCE' },
      { id: 'projects', label: 'PROJECTS' },
      { id: 'contact', label: 'CONTACT' },
    ],
  },

  profile: {
    ...SHARED_PROFILE,
    resumeUrl: '/Rafaela-dos-Santos-Alves-CV-EN.pdf',
    panelLabel: 'PROFILE',
    sectionTitle: 'RAFAELA DOS SANTOS ALVES',
    sectionSubtitle: 'JUNIOR WEB DEVELOPER · FRONT-END & UI/UX',
    callout:
      'Responsive, accessible front-end engineering with HTML5, CSS3, JavaScript, TypeScript, Angular, and React—backed by a full-stack foundation in Python, Django, and relational databases.',
    bioHeading: 'PROFILE // TECHNICAL & VISUAL APPROACH',
    bioParagraphs: [
      'I hold a Technical Degree in Internet Systems from the Federal University of Santa Maria (UFSM), where I am also pursuing a B.A. in Industrial Design. Bridging web engineering and design shapes how I plan and build every interface.',
      'I bring hands-on experience in graphic design and visual communication—applying visual hierarchy, typography, branding, and prototyping in Figma and Adobe Creative Suite—to deliver accessible, user-centered digital products.',
    ],
    metadata: [
      { label: 'ROLE', value: 'Jr Web Dev · UI/UX' },
      { label: 'BASE', value: 'Santa Maria, BR' },
      { label: 'LANGUAGES', value: 'PT-BR / EN (C2)' },
      { label: 'EDUCATION', value: 'UFSM (IT + Design)' },
    ],
  },

  skillsSection: {
    headerTitle: 'DIAGNOSTICS',
    headerSubtitle: 'FRONT-END · BACK-END · UI/UX · ENGINEERING',
    meterTitle: 'CORE CAPABILITIES',
    meterUnit: 'LVL 01—10',
    toolbeltTitle: 'ACTIVE TOOLBELT',
    toolbeltUnit: 'MODULES',
    skills: [
      { ...SHARED_SKILLS[0], name: 'HTML5, CSS3 (Grid / Flexbox) & Responsive UI' },
      { ...SHARED_SKILLS[1], name: 'UI/UX, Figma, HCI, Accessibility & Visual Design' },
      { ...SHARED_SKILLS[2], name: 'React, Vite & Tailwind CSS' },
      { ...SHARED_SKILLS[3], name: 'JavaScript, TypeScript, Angular & Bootstrap' },
      { ...SHARED_SKILLS[4], name: 'Python, Django, PostgreSQL, SQL & Electron' },
      { ...SHARED_SKILLS[5], name: 'Git, OOP, Data Structures, Testing & Agile' },
    ],
  },

  experienceSection: {
    title: 'EXPERIENCE & EDUCATION',
    subtitle: 'CAREER LOG, ACADEMIC BACKGROUND & CERTIFICATIONS',
    panelTag: 'PROTOKOLL',
    panelHint: 'VERIFIED CAREER & ACADEMIC RECORDS',
    workGroupLabel: '// WORK EXPERIENCE',
    eduGroupLabel: '// EDUCATION & CERTIFICATIONS',
    footerPrefix: 'RECORDS LOGGED',
    workItems: [
      {
        id: 'exp-01',
        index: '01',
        period: '2024 — PRESENT',
        role: 'Graphic Designer (Freelancer)',
        organization: 'Sendtko Design · Santa Maria, RS (Remote)',
        statusTag: 'ACTIVE',
        summary:
          'Created digital and print visual assets for event campaigns and client brand identities.',
        bullets: [
          'Designed digital and print graphic materials—including social media campaigns, flyers, magazine covers, and editorial layouts—using Adobe Creative Suite.',
          'Collaborated with teams on event and brand campaigns, delivering visual assets aligned with client identity and digital presence.',
        ],
        stack: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Branding', 'Editorial'],
      },
      {
        id: 'exp-02',
        index: '02',
        period: '2023 — 2024',
        role: 'Graphic Designer (Fellow)',
        organization: 'Office of University Extension (PRE), UFSM · On-site',
        statusTag: 'COMPLETED',
        summary:
          'Visual communication and graphic production workflows for university outreach initiatives.',
        bullets: [
          'Produced digital assets and social media content promoting university outreach projects, applying strong visual hierarchy and layout consistency.',
          'Supported print and digital graphic production workflows using Adobe Creative Suite and CorelDRAW.',
        ],
        stack: ['Adobe Creative Suite', 'CorelDRAW', 'Visual Hierarchy', 'Layout Design'],
      },
    ],
    educationItems: [
      {
        id: 'edu-01',
        index: '03',
        period: '2024 — 2026',
        role: 'Technical Degree in Internet Systems',
        organization: 'Federal University of Santa Maria (UFSM)',
        statusTag: 'COMPLETED',
        summary:
          'Front-end and back-end web development, relational database design, OOP, data structures, software testing, and Agile methodologies.',
      },
      {
        id: 'edu-02',
        index: '04',
        period: '2021 — PRESENT',
        role: 'B.A. in Industrial Design',
        organization: 'Federal University of Santa Maria (UFSM)',
        statusTag: 'IN PROGRESS',
        summary:
          'Visual communication, typography, layout design, branding, usability, accessibility, and Human-Computer Interaction (HCI).',
      },
      {
        id: 'cert-01',
        index: '05',
        period: '2014',
        role: 'TESOL Certification',
        organization: 'King George International Business College · Canada',
        statusTag: 'VERIFIED',
        summary:
          'International English language teaching certification; Advanced English (C2) and Native Portuguese.',
      },
      {
        id: 'cert-02',
        index: '06',
        period: '2014',
        role: 'TESOL for Middle School',
        organization: 'King George International Business College · Canada',
        statusTag: 'VERIFIED',
        summary:
          'Additional specialization in structured English communication within an international academic setting.',
      },
    ],
  },

  projectsSection: {
    heading: 'ACTIVE PROJECTS',
    subheading: 'SELECT A UNIT TO INSPECT ARCHITECTURE & IMPLEMENTATION DETAILS',
    unitsLabel: 'UNITS',
    unitsSublabel: 'REGISTERED IN ARCHIVE',
    unitPrefix: 'UNIT',
    searchPlaceholder:
      'SEARCH BY TITLE, FEATURE, OR STACK (E.G. NEXT.JS, DJANGO, FLUTTER, ANGULAR)...',
    clearSearchLabel: 'Clear search',
    sortLabel: 'Sort projects',
    sortFeatured: 'SORT: FEATURED',
    sortLatest: 'SORT: LATEST',
    categoriesAriaLabel: 'Project categories',
    categories: {
      all: 'ALL',
      frontend: 'FRONT-END',
      fullstack: 'FULL-STACK',
      mobile: 'MOBILE',
      desktop: 'DESKTOP',
    },
    emptyTitle: '[ NO DATA FEED ]',
    emptySubtitle: 'NOTHING MATCHES YOUR CURRENT FILTER CRITERIA.',
    resetBtn: 'RESET FILTERS',
    inspectBtn: 'INSPECT DOSSIER',
    liveBtn: 'LIVE DEMO',
    repoBtn: 'CODE',
    modal: {
      eyebrow: 'PROJECT DOSSIER',
      overviewHeading: '// OVERVIEW',
      challengeHeading: '// GOAL & SCOPE',
      solutionHeading: '// IMPLEMENTATION',
      stackHeading: '// STACK & TAGS',
      liveDeployment: 'OPEN LIVE DEMO',
      sourceCode: 'VIEW SOURCE ON GITHUB',
      closeLabel: 'Close project modal',
    },
  },

  projects: [
    {
      id: 'PRJ-01',
      ...SHARED_PROJECTS['PRJ-01'],
      badge: 'FULL-STACK',
      status: 'COMPLETED',
      title: "The Adventurer's Guild Hall",
      shortDescription:
        'Medieval TTRPG–themed developer portfolio built with Next.js App Router, featuring a playable d20 die, radar character sheet, drag-and-drop spellbook, and IndexedDB journal.',
      longDescription:
        'Interactive developer portfolio styled after classic D&D sourcebooks, combining tabletop-RPG storytelling with modern Next.js 16 and React 19 architecture—including a Quest Log with rarity filters, playable d20 initiative roller, and validated contact form.',
      challenge:
        'Delivering complex interactive features—accessible drag-and-drop skill loadouts, live-queried browser notes, and spam-protected email dispatch—while maintaining cohesive medieval design and fast static/cached rendering.',
      solution:
        'Built with Next.js 16 (App Router, Cache Components), TypeScript, and Tailwind CSS 4, integrating Recharts for the 6-axis stat radar, @dnd-kit/core for the Spellbook, Dexie 4 (IndexedDB) for the Journal, and Zod + Resend Server Actions with honeypot protection.',
    },
    {
      id: 'PRJ-02',
      ...SHARED_PROJECTS['PRJ-02'],
      badge: 'FULL-STACK',
      status: 'COMPLETED',
      title: 'Apex Fitness — Gym Key Control System',
      shortDescription:
        'Full-stack Django system for gym key inventory, multi-key loans, conflict-free reservations, renewal workflows, Chart.js analytics, and automated email notifications.',
      longDescription:
        'Institutional Projeto Integrador web application (UFSM) built across 8 modular Django apps to centralize physical key inventory, room access control, loan tracking, reservations, and operational auditing for gyms.',
      challenge:
        'Modeling complex domain rules—multi-environment and master keys, proactive main-access validation for internal rooms, reservation conflict prevention, role-based permissions, and audit-locked loan histories.',
      solution:
        'Architected 8 modular Django 6 apps in Python applying OOP inheritance and composition, backed by SQLite/PostgreSQL, dynamic multi-key formsets, Bootstrap 5 + Chart.js dashboards, and automated HTML/TXT email alerts for overdue returns and renewals.',
    },
    {
      id: 'PRJ-03',
      ...SHARED_PROJECTS['PRJ-03'],
      badge: 'MOBILE',
      status: 'COMPLETED',
      title: 'D&D Spell Grimoire',
      shortDescription:
        'Cross-platform Flutter digital grimoire and spell-slot tracker for tabletop RPG spellcasters, featuring multi-character management and Supabase cloud sync.',
      longDescription:
        'Cross-platform mobile and web app built for D&D players to organize multiple spellcasting characters, maintain isolated per-character grimoires, track spell slots per circle (I–IX), and sync everything across devices in the cloud.',
      challenge:
        'Keeping per-character spellbooks isolated while supporting instant search and filters, one-tap casting, Long Rest resets, automatic D&D 5e slot suggestions by class and level, and secure cloud persistence.',
      solution:
        'Built in Flutter and Dart with a layered architecture (model, repository, service, controller, ui), Provider state management, Supabase + PostgreSQL with RLS policies, custom portrait uploads with class crest fallbacks, and automated Flutter tests.',
    },
    {
      id: 'PRJ-04',
      ...SHARED_PROJECTS['PRJ-04'],
      badge: 'DESKTOP',
      status: 'IN PROGRESS',
      title: 'Ad Astra — Offline-First Creative Studio',
      shortDescription:
        'Offline-first Electron desktop workspace combining Evernote and Notion for fiction writers and TTRPG Dungeon Masters—currently featuring a local Prompt Gallery with disk image storage.',
      longDescription:
        'A passion-project desktop studio built for creators to organize novels, notebooks, worldbuilding, characters, family trees, a customizable modular dashboard, and visual prompts completely offline using local hard-drive storage. Currently in early development with the Prompt Gallery module implemented.',
      challenge:
        'Designing a private, zero-cloud desktop architecture where manuscripts and reference imagery live safely in a portable local folder without relying on volatile browser caches or external services.',
      solution:
        'Built with Electron, Node.js, HTML5, CSS3, and vanilla JavaScript using custom IPC handlers for portable JSON and local disk image storage (including automatic cleanup of unused images and direct clipboard screenshot pasting), paired with a custom editorial UI shell.',
    },
    {
      id: 'PRJ-05',
      ...SHARED_PROJECTS['PRJ-05'],
      badge: 'FRONT-END',
      status: 'COMPLETED',
      title: 'Lombada — Reading Tracker',
      shortDescription:
        'Offline-first Angular 19 reading tracker SPA inspired by Goodreads, with book & reader CRUD, virtual bookshelves, cover uploads, and gamified reader tiers.',
      longDescription:
        'Single-page web application developed at UFSM to help readers catalog personal libraries, track reading status (Want to Read, Reading, Completed), manage reader profiles, and unlock gamified progression levels and medals.',
      challenge:
        'Coordinating full CRUD across books and community reader profiles—including Base64 cover/avatar uploads, reactive form validation, genre filtering, and automatic tier calculation—completely offline in the browser.',
      solution:
        'Architected with Angular 19 standalone components, TypeScript, Reactive Forms, and Bootstrap 5.3, paired with Dexie.js (IndexedDB) for local persistence and SweetAlert2 for confirmation dialogs and toast feedback.',
    },
    {
      id: 'PRJ-06',
      ...SHARED_PROJECTS['PRJ-06'],
      badge: 'FRONT-END',
      status: 'DEPLOYED',
      title: 'Inkwell Studio — Author Website Template',
      shortDescription:
        'Zero-dependency bilingual (EN/PT-BR) website template for novelists and Interactive Fiction authors, with dark/light theme, playable IF mini-demo, and filterable devlog hub.',
      longDescription:
        'Responsive multi-page static website template tailored for novelists, Interactive Fiction creators, and Visual Novel developers to present upcoming concepts, WIP progress bars, completed releases, lore/character modals, and devlogs.',
      challenge:
        'Delivering rich editorial interactivity—instant EN/PT-BR switching, persistent dark/light themes, stat-driven playable story choices, and dynamic URL-parameter article pages—without build tools or external frameworks.',
      solution:
        'Engineered in pure HTML5, CSS3 custom properties, and vanilla JavaScript with a centralized i18nData dictionary, localStorage persistence, searchable/filterable devlogs, and live deployment on GitHub Pages.',
    },
    {
      id: 'PRJ-07',
      ...SHARED_PROJECTS['PRJ-07'],
      badge: 'FRONT-END',
      status: 'COMPLETED',
      title: 'UFSM Room Scheduling System',
      shortDescription:
        'Client-side institutional room booking web app built for Software Engineering at UFSM, with automatic time-conflict detection and 14 QUnit tests achieving 100% coverage.',
      longDescription:
        'Academic web application styled with UFSM institutional visual identity to manage classrooms, labs, and auditoriums alongside a chronological upcoming bookings dashboard that prevents duplicate reservations.',
      challenge:
        'Guaranteeing accurate interval overlap detection (while still permitting consecutive back-to-back bookings) and keeping core scheduling rules testable independently of the DOM.',
      solution:
        'Separated pure business logic (*-core.js) from DOM views (*-view.js) in ES6+ JavaScript with localStorage persistence, reaching 100% NYC code coverage across 14 QUnit tests alongside ESLint, UML diagrams, and MkDocs CI documentation.',
    },
    {
      id: 'PRJ-08',
      ...SHARED_PROJECTS['PRJ-08'],
      badge: 'FRONT-END',
      status: 'ACTIVE',
      title: 'Bilingual Tactical Web Portfolio',
      shortDescription:
        'Responsive tactical-HUD personal portfolio built with React 19, Vite, and Tailwind CSS 4, featuring EN/PT-BR switching, interactive radio receiver, and filterable project archive.',
      longDescription:
        'Personal front-end and UI/UX portfolio crafted with a dark-crimson tactical HUD aesthetic, modular React architecture, synchronized bilingual resumes, scrollspy navigation, and keyboard-accessible project modals.',
      challenge:
        'Balancing a distinctive industrial visual direction with responsive layouts, keyboard and reduced-motion accessibility, and full EN/PT-BR localization without external i18n dependencies.',
      solution:
        'Built with React 19, Vite, and Tailwind CSS 4 using a zero-dependency Context API language engine with localStorage persistence, custom SVG/CSS oscilloscope animations, and clean shared/locale data modules.',
    },
  ],

  contact: {
    heading: 'DIRECT TRANSMISSION',
    subheading: 'OPEN TO JUNIOR WEB DEVELOPER (FRONT-END & UI/UX) ROLES',
    channelsTitle: 'DIRECT CHANNELS',
    formTitle: 'TRANSMIT MESSAGE',
    formStatusHttps: 'HTTPS // READY',
    formStatusMailto: 'MAILTO // READY',
    mailtoSubjectPrefix: 'Portfolio Inquiry from',
    mailtoFromLabel: 'From',
    intro:
      'I am open to Junior Front-End / UI/UX opportunities and web projects. Send a message using the form or copy my email directly.',
    emailLabel: 'EMAIL',
    phoneLabel: 'PHONE',
    copyBtn: 'COPY EMAIL',
    copiedBtn: 'COPIED TO CLIPBOARD',
    nameLabel: 'NAME / ORGANIZATION',
    namePlaceholder: 'Your name or company',
    emailFieldLabel: 'RETURN EMAIL',
    emailPlaceholder: 'name@company.com',
    messageLabel: 'MESSAGE PAYLOAD',
    messagePlaceholder: 'Tell me about the role, team, or project...',
    submitBtn: 'SEND TRANSMISSION',
    sendingBtn: 'TRANSMITTING...',
    successMsg: 'TRANSMISSION RECEIVED. THANK YOU FOR REACHING OUT!',
    errorMsg: 'TRANSMISSION FAILED. PLEASE USE THE COPY EMAIL BUTTON.',
  },

  footer: {
    endText: 'END OF TRANSMISSION',
    builtWith: 'RAFAELA DOS SANTOS ALVES // REACT + VITE + TAILWIND CSS',
    backToTop: 'RETURN TO TOP ↑',
  },
};
