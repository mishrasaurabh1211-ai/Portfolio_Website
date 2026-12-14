# Saurabh Mishra — Data Science & AI Portfolio

A responsive, recruiter-friendly personal portfolio website built with React and Vite to showcase Data Science, Machine Learning, Natural Language Processing, and Computer Vision projects, alongside research and internship experience, academic background, an embedded resume viewer, and verified credentials.

---

## Website Overview

- **Centered Hero & Navigation Shell:** Clean profile header featuring headshot, bio, direct email (`mailto:` + one-click copy), LinkedIn, and GitHub links, paired with a four-tab navigation bar (**Projects**, **Resume**, **Certificate**, **Experience**).
- **Projects Catalog & Deep-Dive Case Studies:** Category filtering (`Data Science`, `Machine Learning`, `Artificial Intelligence / NLP`, `Computer Vision`), interactive Master–Detail quick reader, responsive project card grid, and dedicated dynamic case study pages (`/projects/:projectId`).
- **Embedded Resume Viewer:** Responsive PDF viewer for `public/resume/resume.pdf` with one-click **Download Resume** and **Open in New Tab** actions plus a graceful missing-file fallback.
- **Credentials & Certificate Gallery:** Category-filtered certificate showcase with Master–Detail preview, card grid, modal lightbox viewer, and download/verification support.
- **Experience & Education Timelines:** Structured vertical timelines detailing research and industry internships alongside undergraduate and postgraduate academic milestones.

---

## Technology Stack

- **Core:** React 19, Vite
- **Routing:** React Router (`react-router-dom`) with lazy-loaded route code splitting
- **Motion & Icons:** Framer Motion (`framer-motion` with `prefers-reduced-motion` support), Lucide React (`lucide-react`)
- **Styling:** Custom CSS design tokens (`src/styles/tokens.css`) and modular responsive CSS
- **Testing:** Vitest + React Testing Library (`vitest`, `@testing-library/react`, `jsdom`)
- **Hosting & CI/CD:** Vercel (`vercel.json` SPA fallback configuration)

---

## Local Installation & Development

### Prerequisites
- **Node.js** 18+ and **npm**

### Installation
```bash
git clone [https://github.com/mishrasaurabh1211-ai/](https://github.com/mishrasaurabh1211-ai/)<your-repo-name>.git
cd <your-repo-name>
npm install
