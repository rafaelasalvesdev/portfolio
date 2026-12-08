# Tactical Dev Portfolio

Personal Front-End & UI/UX portfolio for **Rafaela dos Santos Alves**, built with **React 19**, **Vite 8**, and **Tailwind CSS 4** in a dark-crimson tactical HUD aesthetic.

---

## Features

- **Bilingual Engine (EN / PT-BR):** Zero-dependency React Context localization (`LanguageProvider`) with browser language detection, `localStorage` persistence, dynamic `<html lang>` and tab title updates, and synchronized bilingual PDF resume downloads.
- **Interactive Radio Receiver & Oscilloscope:** Multi-channel hero tuner (`HeroUnit`) featuring animated dual-layer SVG waveforms, manual station switching, rotating dial/knob, and an auto-scan toggle.
- **Sticky Telemetry & Scrollspy Navigation:** Live HUD clock, availability indicator, quick CV download, and `IntersectionObserver`-powered section tabs (`TopTelemetryBar` & `GuidebookTabs`).
- **Profile, Diagnostics & Experience Log:** Bio callout, segmented 10-bar capability matrix, active toolbelt (`ProfileDossier`), and categorized work/education/certifications log (`DirectivesLog`).
- **Filterable Project Archive & Accessible Modal:** Real-time search, category filters (`All`, `Front-End`, `Full-Stack`, `Mobile`, `Desktop`), `Featured` / `Latest` sorting, project screenshots (`ProjectArchive`), and a keyboard-accessible case-study dialog (`ProjectModal`) with focus trapping, `Escape` closing, and focus restoration.
- **Direct Contact Module:** One-click clipboard email copy, social links, and a contact form (`TransmissionContact`) that works out of the box via `mailto:` or upgrades to HTTPS submission with a Formspree endpoint.
- **Accessibility & Motion Care:** Semantic landmarks, ARIA states (`aria-pressed`, `aria-current`, `aria-live`, `role="progressbar"`), keyboard focus styles, and full `prefers-reduced-motion` support.

---

## Tech Stack

- **Core:** React 19, Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`), custom CSS keyframes & `@theme` tokens
- **Icons & Typography:** Lucide React, Chakra Petch, JetBrains Mono, Inter
- **Tooling:** ESLint 10, Prettier 3

---

## Project Structure

```text
├── public/
│   ├── images/                          # Portrait & project screenshots
│   ├── Rafaela-dos-Santos-Alves-CV-EN.pdf
│   └── Rafaela-dos-Santos-Alves-CV-PT.pdf
├── src/
│   ├── components/
│   │   ├── ui/                          # BrandIcons, LanguageToggle, TacticalBackdrop, TacticalPanel
│   │   ├── TopTelemetryBar.jsx
│   │   ├── HeroUnit.jsx
│   │   ├── GuidebookTabs.jsx
│   │   ├── ProfileDossier.jsx
│   │   ├── DirectivesLog.jsx
│   │   ├── ProjectArchive.jsx
│   │   ├── ProjectModal.jsx
│   │   └── TransmissionContact.jsx
│   ├── context/                         # LanguageContext & LanguageProvider
│   ├── data/
│   │   ├── shared.js                    # Links, skills, stack tags, project metadata & screenshots
│   │   └── locales/
│   │       ├── en.js                    # English dictionary
│   │       └── ptBR.js                  # Brazilian Portuguese dictionary
│   ├── hooks/
│   │   └── useLanguage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Code Quality Scripts

```bash
# Run ESLint
npm run lint

# Format codebase with Prettier
npm run format
```

---

## Customization

- **Profile links, Formspree endpoint, skill levels & project metadata:** edit `src/data/shared.js`.
  - Set `formspreeEndpoint` to your Formspree URL (`https://formspree.io/f/<id>`) to send contact form submissions via HTTPS instead of `mailto:`.
- **Copy & translations:** edit `src/data/locales/en.js` and `src/data/locales/ptBR.js`.
- **Theme palette & animations:** edit `@theme` color tokens and keyframes in `src/index.css`.

---

## Author

**Rafaela dos Santos Alves** — Junior Web Developer (Front-End & UI/UX)

- GitHub: [github.com/rafaelasalvesdev](https://github.com/rafaelasalvesdev)
- LinkedIn: [linkedin.com/in/rafaelasalves](https://www.linkedin.com/in/rafaelasalves/)
- Email: [rafaelaalves.dev@gmail.com](mailto:rafaelaalves.dev@gmail.com)
