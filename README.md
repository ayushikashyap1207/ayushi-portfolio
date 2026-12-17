# Ayushi Kashyap — Portfolio

An editorial AI engineering portfolio: a light grey canvas, black type, orange accents, and a dark counterpoint. Built as a single-page React + TypeScript app with real project, education, and certification data.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion

## Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Node.js 18+ is required.

```bash
npm run typecheck   # TypeScript
npm run build       # typecheck + production build
npm run preview     # preview the production build
```

## Structure

```
ayushi-portfolio/
├── index.html                    fonts, SEO, social meta, JSON-LD
├── public/
│   ├── Ayushi-Kashyap-Resume.pdf
│   ├── ayushi-portrait.jpg       hero portrait
│   ├── favicon.svg
│   ├── og.png                    1200×630 social card
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── App.tsx                   page composition, theme, project modal state
    ├── data.ts                   profile, projects, case studies, timeline
    ├── index.css                 design tokens, Tailwind layers, textures
    └── components/
        ├── Nav.tsx               sticky nav, active section, mobile menu
        ├── Hero.tsx              illustrated hero
        ├── About.tsx             story, education, achievements
        ├── Toolkit.tsx           interactive skill categories
        ├── Works.tsx             project cards + archive
        ├── ProjectModal.tsx      expandable case study
        ├── Journey.tsx           timeline + certifications
        ├── Contact.tsx           contact links + footer
        ├── StarField.tsx         theme-aware star background
        ├── BrushCursor.tsx       custom brush cursor
        ├── ThemeToggle.tsx
        ├── Reveal.tsx
        └── SectionHeading.tsx
```

## Editing content

- **Profile and links** → `PROFILE` in `src/data.ts`
- **Stats and facts** → `STATS`, `FACTS`
- **Skills** → `SKILL_GROUPS` and `TECH_LABELS`
- **Projects and case studies** → `PROJECTS` in `src/data.ts`. Featured projects use the `caseStudy` object; archive projects can omit it.
- **Certifications and education** → `CERTS`, `EDUCATION`
- **Timeline** → `MILESTONES`
- **Colors and type** → `:root` / `.dark` in `src/index.css`, plus `tailwind.config.js`

## Theme

Light mode is a soft grey canvas with black type and orange accents:

```css
--paper: #F2F0ED;
--ink: #111111;
--lavender: #E4580B;
--terracotta: #B53D08;
--teal: #6B7280;
```

The theme toggle switches to a black palette and persists in `localStorage` under `ayushi-theme`. A theme-aware starfield runs through every section, with brighter stars on the dark bands and soft grey/orange specks on the light sections. System reduced-motion preferences are respected throughout.

## Projects shown

The site highlights 12 project repositories from [@ayushikashyap1207](https://github.com/ayushikashyap1207): PlusOne, VoiceGuard, PresentIQ, LedgerMind, Nyaya Mitra v2, Behavioural Anomaly Detection, IntentFlow, NYAYA-MITRA, Crop Recommendation, Book Recommendation, EventHub India, and Book Store Management.

Each card opens a case study with the problem, approach, architecture, contribution, results, stack, and GitHub link. The seven featured projects have full case-study content and direct Open links in the card footer; PlusOne and PresentIQ link to their live sites, while VoiceGuard links to its GitHub repository. The archive uses the shorter project notes.

## Certifications

- Agentic AI Certified Foundations Associate — Oracle, Oct 2026
- Data Labeling Job Simulation — Forage, Jul 2026
- Introduction to Internet of Things — NPTEL, May 2026
- Computer Vision — Vityarthi, Mar 2026
- Applied Machine Learning in Python — University of Michigan / Coursera, Dec 2025
- Graphs Camp — AlgoUniversity, Jun 2025
- Cloud Computing — NPTEL, May 2025
- Data Structures and Analysis — Apna College, Aug 2023

## Assets

- **Portrait:** `public/ayushi-portrait.jpg`, warm-toned in CSS.
- **Résumé:** `public/Ayushi-Kashyap-Resume.pdf` — updated November 2026; linked from the nav, hero, and contact.
- **Social card:** `public/og.png`, regenerated for the grey-and-orange design.
- **Favicon:** `public/favicon.svg`.

## Build and deploy

```bash
npm run build
npm run preview
```

`dist/` is a static bundle suitable for Vercel, Netlify, GitHub Pages, or any static host. The canonical URL and social image point to `https://portfolio-omega-dusky-mvlffisqcu.vercel.app/`; update them in `index.html`, `public/robots.txt`, and `public/sitemap.xml` if the domain changes.
