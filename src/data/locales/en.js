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
    searchPlaceholder: 'SEARCH BY TITLE, FEATURE, OR STACK (E.G. REACT, ANGULAR, DJANGO)...',
    sortLabel: 'Sort projects',
    sortFeatured: 'SORT: FEATURED',
    sortLatest: 'SORT: LATEST',
    categories: {
      all: 'ALL',
      frontend: 'FRONT-END',
      fullstack: 'FULL-STACK',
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
      badge: 'FRONT-END',
      status: 'DEPLOYED',
      title: 'Bilingual Web Portfolio',
      shortDescription:
        'Responsive personal portfolio web app built with React, Vite, and Tailwind CSS, featuring PT-BR/EN switching for local and international recruiters.',
      longDescription:
        'Personal web application created to present front-end development and UI/UX design projects with modular architecture, distinct visual direction, and effortless navigation.',
      challenge:
        'Structuring adaptive layouts across screen sizes while keeping every section, filter, and downloadable resume cleanly synchronized between English and Brazilian Portuguese.',
      solution:
        'Built with modular React components in Vite, responsive utility styling in Tailwind CSS, and a zero-dependency Context API language engine with localStorage persistence.',
    },
    {
      id: 'PRJ-02',
      ...SHARED_PROJECTS['PRJ-02'],
      badge: 'FRONT-END',
      status: 'COMPLETED',
      title: 'Reading Tracker Web App',
      shortDescription:
        'Full CRUD web application to manage books, user profiles, and custom reading lists, complete with dynamic genre filters and gamified achievements.',
      longDescription:
        'Front-end web application created to help readers organize personal libraries, track reading progress, and stay engaged through milestone achievements.',
      challenge:
        'Coordinating multiple CRUD entities (books, user profiles, and custom lists) alongside real-time genre filtering and gamification rules in a clean interface.',
      solution:
        'Architected modular Angular components in TypeScript paired with responsive layouts built with Bootstrap.',
    },
    {
      id: 'PRJ-03',
      ...SHARED_PROJECTS['PRJ-03'],
      badge: 'FULL-STACK',
      status: 'COMPLETED',
      title: 'Car Wash Management System (LavaCar)',
      shortDescription:
        'Full-stack web application to manage appointments, services, and daily operational records for a car wash with relational persistence.',
      longDescription:
        'Operational management web app designed to centralize customer appointments, service tracking, and day-to-day lookup workflows for a car wash business.',
      challenge:
        'Structuring clear business rules and maintaining relational integrity across appointments and services for reliable everyday queries.',
      solution:
        'Modeled a relational PostgreSQL/SQL database schema backed by structured business logic and views in Python and Django.',
    },
    {
      id: 'PRJ-04',
      ...SHARED_PROJECTS['PRJ-04'],
      badge: 'DESKTOP',
      status: 'IN PROGRESS',
      title: 'Ad Astra — Offline-First Desktop Hub',
      shortDescription:
        'Prompt Gallery module of an Electron desktop app supporting reference images, color-coded tags, and direct local disk persistence.',
      longDescription:
        'Offline-first desktop workspace module designed for visually organizing reusable prompts and reference imagery without relying on cloud services or volatile browser storage.',
      challenge:
        'Preventing data and image loss from browser cache clearing while delivering smooth, visual organization completely offline.',
      solution:
        'Built in Electron with HTML5, CSS3, and JavaScript, featuring reference image support, color-coded tagging, and direct file persistence on the local hard drive.',
    },
  ],

  contact: {
    heading: 'DIRECT TRANSMISSION',
    subheading: 'OPEN TO JUNIOR WEB DEVELOPER (FRONT-END & UI/UX) ROLES',
    channelsTitle: 'DIRECT CHANNELS',
    formTitle: 'TRANSMIT MESSAGE',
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
