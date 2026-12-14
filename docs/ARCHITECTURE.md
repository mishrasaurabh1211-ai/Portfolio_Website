# System Architecture — `saurabh-portfolio`

## Overview
`saurabh-portfolio` is a single-page application (SPA) built with React and Vite, deployed on Vercel. It uses a split-pane desktop shell featuring a persistent left profile sidebar (`300px`) and a dynamic right-hand content viewport driven by `react-router-dom`.

## Directory Responsibilities
- `src/assets/` — Bundled static graphics and SVGs processed by Vite.
- `src/components/layout/` — App shell, split-pane wrapper, responsive mobile header/drawer.
- `src/components/navigation/` — Primary 4-tab navigation bar (`Resume`, `Projects`, `Experience`, `Certificates`).
- `src/components/profile/` — Fixed sidebar identity card, contact links, and quick-action buttons.
- `src/components/common/` — Reusable primitives (`Badge`, `Card`, `SectionHeader`, `Button`, `Modal`).
- `src/pages/` — Route-level views (`Home`, `Projects` + project detail view, `Resume`, `Experience`, `Certificates`).
- `src/data/` — Structured datasets separating content from presentation.
- `src/config/` — Theme constants, route definitions, and app metadata.
- `src/hooks/` — Custom hooks (e.g., `useMediaQuery`, `useDocumentTitle`).
- `src/styles/` — Global reset, typography, and CSS design tokens.
- `src/utils/` — Formatting, filtering, and slug-generation helpers.
- `public/` — Unbundled static assets served from root (`/images`, `/certificates`, `/resume`, `/favicon`).

## Routing Strategy
- `/` redirects or renders default landing view (`/resume` or overview).
- `/resume` — Education, technical skills, and downloadable PDF resume.
- `/projects` — Filterable project grid; `/projects/:slug` — Dedicated project detail view.
- `/experience` — Chronological internships and research roles.
- `/certificates` — Verified credentials and certificate previews.
