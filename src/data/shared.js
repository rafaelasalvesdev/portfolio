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
  formspreeEndpoint: 'https://formspree.io/f/xvkrgnjk',

  // [EDIT]: Place your portrait at public/images/portrait.jpg
  // If the file does not exist yet, a styled tactical placeholder renders automatically
  avatarUrl: '/images/portrait.jpeg',

  // Decorative frequency shown in the Hero receiver bar
  receiverFrequency: '163.000',
};

/**
 * SKILL MATRIX LEVELS (1 to 10 segments, rendered like the reference equalizer bars)
 * Keep keys matched to labels inside en.js and ptBR.js.
 */
export const SHARED_SKILLS = [
  { id: 'skill-01', segments: 7 }, // HTML5, CSS3 (Grid/Flexbox) & Responsive UI
  { id: 'skill-02', segments: 8 }, // UI/UX, Figma, Accessibility & Visual Design
  { id: 'skill-03', segments: 4 }, // React, Vite & Tailwind CSS
  { id: 'skill-04', segments: 5 }, // JavaScript, TypeScript & Angular
  { id: 'skill-05', segments: 4 }, // Python, Django, PostgreSQL & SQL
  { id: 'skill-06', segments: 5 }, // Git, OOP, Agile & Software Testing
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
 * - categoryKey MUST stay language-neutral ('frontend', 'fullstack', 'mobile', 'desktop')
 *   so switching EN <-> PT-BR never breaks active filters.
 * - Set image to '/images/<filename>' once you add screenshots to public/images/
 *   (null renders the tactical blueprint fallback without 404 requests).
 * - Set liveUrl or repoUrl to null if a project is private or has no public deployment
 *   (their buttons auto-hide).
 */
export const SHARED_PROJECTS = {
  'PRJ-01': {
    code: '01',
    categoryKey: 'fullstack',
    year: 2026,
    featured: true,
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Dexie', 'Recharts'],
    image: '/images/guild-hall.png',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/guild-hall',
  },
  'PRJ-02': {
    code: '02',
    categoryKey: 'fullstack',
    year: 2026,
    featured: true,
    tags: ['Python', 'Django', 'PostgreSQL', 'Bootstrap', 'Chart.js'],
    image: '/images/apex-fitness.png',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/apex-fitness',
  },
  'PRJ-03': {
    code: '03',
    categoryKey: 'mobile',
    year: 2026,
    featured: true,
    tags: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Provider'],
    image: '/images/grimorio-rpg.png',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/grimorio_rpg',
  },
  'PRJ-04': {
    code: '04',
    categoryKey: 'desktop',
    year: 2026,
    featured: true,
    tags: ['Electron', 'Node.js', 'HTML5', 'CSS3', 'JavaScript'],
    image: '/images/ad-astra.png',
    liveUrl: null,
    repoUrl: null, // Private repository while in early development
  },
  'PRJ-05': {
    code: '05',
    categoryKey: 'frontend',
    year: 2025,
    featured: true,
    tags: ['Angular', 'TypeScript', 'Bootstrap', 'Dexie.js', 'IndexedDB'],
    image: '/images/lombada.png',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/lombada',
  },
  'PRJ-06': {
    code: '06',
    categoryKey: 'frontend',
    year: 2024,
    featured: true,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'i18n', 'GitHub Pages'],
    image: '/images/author-website-template.png',
    liveUrl: 'https://rafaelasalvesdev.github.io/author-website-template/',
    repoUrl: 'https://github.com/rafaelasalvesdev/author-website-template',
  },
  'PRJ-07': {
    code: '07',
    categoryKey: 'frontend',
    year: 2025,
    featured: false,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'QUnit', 'LocalStorage'],
    image: '/images/agendamento-salas.png',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/agendamento_salas',
  },
  'PRJ-08': {
    code: '08',
    categoryKey: 'frontend',
    year: 2026,
    featured: false,
    tags: ['React', 'Vite', 'Tailwind CSS', 'UI/UX'],
    image: '/images/portfolio.png',
    liveUrl: null,
    repoUrl: 'https://github.com/rafaelasalvesdev/portfolio',
  },
};
