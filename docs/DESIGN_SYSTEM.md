# Design System Specification

## Color Palette
| Token | Hex Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#090D18` | Main viewport background |
| `--bg-sidebar` | `#111A2B` | Fixed profile sidebar & elevated containers |
| `--bg-surface` | `#141F33` | Project, experience, and certificate cards |
| `--accent-primary` | `#3B82F6` | Active tabs, primary CTAs, focus rings |
| `--text-primary` | `#F1F5F9` | Headings and primary body copy |
| `--text-secondary` | `#94A3B8` | Subtitles, metadata, descriptions |
| `--border-default` | `#253247` | Card outlines, sidebar divider, separators |

## Layout & Spacing
- **Desktop (`>=1024px`):** Fixed left sidebar (`300px` width, `100vh` sticky) + scrollable main panel (`flex: 1`, max content width `1100px`).
- **Mobile/Tablet (`<1024px`):** Collapsible top profile summary card + sticky horizontal tab bar.
- **Border Radii:** `6px` for skill badges/buttons, `10px` for standard cards, `16px` for main containers.

## Motion Guidelines
- Keep transitions under `250ms`.
- Use subtle opacity and `10px–12px` vertical translation for page/tab transitions. Respect `prefers-reduced-motion`.
