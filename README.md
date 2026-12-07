# Portfolio — Alexander Narváez

Personal portfolio of **Alexander Narváez**, Full Stack Developer (Angular + .NET).

Single-page Angular app with bilingual content (ES/EN), dark/light theme, scroll navigation, and a certifications viewer with PDF thumbnails.

Live site: [alex-narvaez.dev](https://alex-narvaez.dev)

## Stack

- **Angular 22** (standalone components, signals)
- **TypeScript** + **SCSS**
- **pdfjs-dist** — certificate PDF thumbnails
- i18n via custom language service (Spanish / English)
- Theme toggle (dark / light)

## Features

- Hero, experience, achievements, projects, skills, about, education, testimonials, services, blog, and contact
- Side section nav + sticky top nav with scroll spy
- Certifications dialog grouped by institution (PDF/image previews)
- Featured Angular project demos with problem / result / features
- Contact via mailto and WhatsApp
- Reveal-on-scroll animations
- Static assets: CV, diplomas, and certificate files under `public/assets/`

## Requirements

- Node.js 20+ (recommended)
- npm 11+

## Setup

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm start`     | Dev server (`ng serve`)         |
| `npm run build` | Production build                |
| `npm run watch` | Rebuild on change (development) |
| `npm test`      | Unit tests                      |

Build output: `dist/portfolio/browser`

## Project structure

```
src/app/
  core/           # data, models, services, utils
  layout/         # site-nav, section-nav, site-controls, site-footer
  pages/home/     # page shell that composes all sections
  sections/       # hero, experience, achievements, projects, skills,
                  # about, education, testimonials, why-hire, services,
                  # blog, contact
  shared/         # certifications-dialog, icons, social-links,
                  # section-heading, reveal-on-scroll
public/assets/    # images, CV, certificates
```

Content lives mainly in:

- `src/app/core/data/portfolio.data.ts` — profile, experience, projects, skills, etc.
- `src/app/core/data/translations.ts` — UI strings (ES/EN)
- `src/app/core/data/certificados.json` — certifications catalog
