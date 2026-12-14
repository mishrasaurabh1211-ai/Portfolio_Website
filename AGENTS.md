# AGENTS.md — Global Development Conventions

## 1. Architecture & State Rules
- **Data Separation:** All personal details, projects, work experience, education, and certificates must reside in `src/data/` as structured JS/JSON modules. UI components in `src/components/` and `src/pages/` must remain purely presentational.
- **Single Source of Truth:** Never hardcode contact details, social links, or credentials across components. Import them exclusively from `src/data/profile.js`.
- **No Fabricated Data:** Never invent metrics, certificates, companies, or links. If an asset or URL is pending, mark it explicitly as `null` or `"TBD"` in data files and handle it gracefully in the UI.

## 2. Component & Styling Standards
- **Modularity:** Do not rewrite or delete working components from completed phases unless refactoring is strictly required.
- **Design Tokens:** Always reference CSS custom properties defined in `src/styles/tokens.css` rather than raw hex codes.
- **Icons & Motion:** Use `lucide-react` for all UI icons. Restrict `framer-motion` to subtle layout transitions, tab switches, and card entrances.
- **Interactivity:** Every rendered button or link must execute a real action (route change, modal toggle, external link, or file download).

## 3. Quality & Verification
- Maintain responsive behavior across mobile (`<768px`), tablet (`768px–1024px`), and desktop (`>1024px`).
- Never claim tests pass unless `npm test` (Vitest) has actually been executed without errors.
