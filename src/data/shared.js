// src/data/shared.js

/**
 * NON-TRANSLATED CONFIGURATION
 * Update links, contact endpoints, image paths, and numeric levels once here.
 * Both English and Portuguese views automatically inherit these values.
 */

export const SHARED_PROFILE = {
  // Short code displayed in HUD badges (e.g., "DEV-01" or your initials)
  unitCode: 'RSA-01',

  // [EDIT]: Replace with your real email address and social URLs
  email: 'rafaelaalves.dev@gmail.com',
  phone: '+55 55 98139-0475',
  phoneHref: 'tel:+5555981390475',
  githubUrl: 'https://github.com/rafaelasalvesdev',
  linkedinUrl: 'https://www.linkedin.com/in/rafaelasalves/',

  // [EDIT]: Optional Formspree endpoint for the contact form (https://formspree.io)
  // Leave as null to default the form button to opening the visitor's email app
  formspreeEndpoint: null,

  // [EDIT]: Place your portrait at public/images/portrait.jpg
  // If the file does not exist yet, a styled tactical placeholder renders automatically
  avatarUrl: '/images/portrait.jpg',

  // Decorative frequency shown in the Hero receiver bar
  receiverFrequency: '163.000',
};

/**
 * SKILL MATRIX LEVELS (1 to 10 segments, rendered like the reference equalizer bars)
 * Keep keys matched to labels inside en.js and ptBR.js.
 */
export const SHARED_SKILLS = [
  { id: 'skill-01', segments: 9 }, // HTML5, CSS3 (Grid/Flexbox) & Responsive UI
  { id: 'skill-02', segments: 9 }, // UI/UX, Figma, Accessibility & Visual Design
  { id: 'skill-03', segments: 8 }, // React, Vite & Tailwind CSS
  { id: 'skill-04', segments: 8 }, // JavaScript, TypeScript & Angular
  { id: 'skill-05', segments: 7 }, // Python, Django, PostgreSQL & SQL
  { id: 'skill-06', segments: 8 }, // Git, OOP, Agile & Software Testing
];

/**
 * TECH STACK TAGS (Language-neutral tool names)
 * [EDIT]: Replace with the exact tools, frameworks, and libraries you use.
 */
export const TECH_STACK_TAGS = [
  'HTML5',
  'CSS3 (Grid / Flex)',
  'JavaScript',
  'TypeScript',
  'React',
  'Vite',
  'Tailwind CSS',
  'Angular',
  'Bootstrap',
  'Flutter',
  'Python',
  'Django',
  'PostgreSQL',
  'SQL',
  'Supabase',
  'Render',
  'Java',
  'Electron',
  'Figma',
  'Photoshop',
  'Illustrator',
  'InDesign',
  'CorelDRAW',
  'Git',
];

/**
 * PROJECT METADATA (Linked by `id` inside en.js and ptBR.js)
 * - categoryKey MUST stay language-neutral ('frontend', 'fullstack', 'design')
 *   so switching EN <-> PT-BR never breaks active filters.
 * - Set liveUrl to null if a project has no public deployment (button auto-hides).
 */
export const SHARED_PROJECTS = {
  'PRJ-01': {
    code: '01',
    categoryKey: 'frontend',
    year: 2026,
    featured: true,
    tags: ['React', 'Vite', 'Tailwind CSS', 'UI/UX'],
    image: '/images/project-portfolio.jpg',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev',
  },
  'PRJ-02': {
    code: '02',
    categoryKey: 'frontend',
    year: 2025,
    featured: true,
    tags: ['Angular', 'TypeScript', 'Bootstrap'],
    image: '/images/project-reading-tracker.jpg',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev',
  },
  'PRJ-03': {
    code: '03',
    categoryKey: 'fullstack',
    year: 2025,
    featured: true,
    tags: ['Python', 'Django', 'PostgreSQL', 'SQL'],
    image: '/images/project-lavacar.jpg',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev',
  },
  'PRJ-04': {
    code: '04',
    categoryKey: 'desktop',
    year: 2026,
    featured: true,
    tags: ['Electron', 'HTML5', 'CSS3', 'JavaScript'],
    image: '/images/project-ad-astra.jpg',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/ad-astra',
  },
};
