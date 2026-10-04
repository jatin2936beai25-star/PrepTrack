# PrepTrack — Design System

Companion to ARCHITECTURE.md. Defines the visual language every component in `components/common/` and `components/layout/` must follow, so all pages look like one product.

## 1. Color Palette (define as CSS variables in `index.css`)
```css
:root {
  --color-bg: #0f1115;            /* app background (dark base) */
  --color-surface: #1a1d24;       /* card/panel background */
  --color-surface-alt: #21252e;   /* hover/alt surface */
  --color-border: #2c303a;

  --color-primary: #6366f1;       /* indigo — primary actions, active nav */
  --color-primary-hover: #4f52d6;

  --color-success: #22c55e;       /* completed / Selected status */
  --color-warning: #f59e0b;       /* Preparing / in-progress */
  --color-danger: #ef4444;        /* not started / overdue */
  --color-info: #38bdf8;          /* Applied / Interview status */

  --color-text: #e5e7eb;
  --color-text-muted: #9ca3af;
}
```
Light mode (added in Eval 2) swaps `--color-bg`/`--color-surface`/`--color-text` only — component code should never hardcode colors outside these variables, so the swap is a one-file change.

## 2. Typography
- Font: system font stack for simplicity — `font-family: -apple-system, "Segoe UI", Roboto, sans-serif;`
- Scale: `h1: 2rem`, `h2: 1.5rem`, `h3: 1.25rem`, body: `1rem`, small/labels: `0.85rem`
- Headings: semi-bold (600). Body: regular (400).

## 3. Spacing Scale
Use multiples of 4px everywhere (no arbitrary values): `4, 8, 12, 16, 24, 32, 48`.

## 4. Core Components (built once in `components/common/`, reused everywhere)

**Card** — the base container for every "thing" in the app (a DSA category, a company, a project, a goal).
- Background `--color-surface`, `border-radius: 12px`, `padding: 16px`, subtle `1px solid --color-border`.

**ProgressBar** — horizontal bar used for category/section/module progress.
- Track: `--color-surface-alt`, height `8px`, `border-radius: 4px`.
- Fill: `--color-primary`, animated width transition (`transition: width 0.3s ease`).
- Always paired with a `x / y` or `n%` text label.

**ProgressRing** — circular version, used for the big Resume Readiness % and the Dashboard's overall %.
- SVG-based, stroke uses `--color-primary`, center text shows the percentage.

**Badge** — small status pill, color mapped to status:
- Interested/Planned → muted gray, Preparing/In Progress → `--color-warning`, Applied/Interview → `--color-info`, Selected/Completed → `--color-success`.

**Checklist** — a list of `{ label, done }` items with checkboxes, used identically in DSA topics, Aptitude topics, and Resume Readiness.

## 5. Layout Pattern
- **Landing page**: full-width, no sidebar, centered content, max-width `1100px`.
- **Every other page**: `AppLayout` = fixed left **Sidebar** (240px, collapses to bottom nav under 768px) + **Topbar** (shows current streak 🔥 and overall % badge) + scrollable content area with `padding: 24px`, `max-width: 1200px`, centered.
- **Dashboard**: CSS grid, 2–3 columns on desktop collapsing to 1 column under 768px. Progress cards in a row, Goals/Streak/Companies previews below.
- **Tracker pages (DSA/Aptitude/Companies/Projects)**: card grid, `grid-template-columns: repeat(auto-fill, minmax(240px, 1fr))`.
- **Detail pages**: single centered column, max-width `700px`.

## 6. Responsive Rules
- Breakpoint: `768px` is the single breakpoint to design around (mobile vs desktop). Don't over-engineer with 4+ breakpoints.
- Sidebar → bottom tab bar (icons only) under 768px.
- Grids collapse to 1 column under 768px.
- Test every page at 375px width before considering it done.

## 7. Iconography
Use a single icon set for consistency (e.g., `lucide-react` if a library is allowed, otherwise simple inline SVGs or emoji placeholders like 🔥 for streak, ✅ for done — keep it simple, don't hand-roll a custom icon system).

## 8. Tone
Motivating, not corporate. Empty states should encourage action ("No companies yet — add your first target!") rather than just saying "No data."

This document must stay visually consistent across every page in PRD.md §6 and every component in ARCHITECTURE.md §2. Do not introduce a new color, spacing value, or component style without adding it here first.
