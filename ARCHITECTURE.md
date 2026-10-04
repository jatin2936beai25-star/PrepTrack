# PrepTrack — Architecture Document

Companion to PRD.md. This defines exactly how the app is structured in code. Every page listed in PRD.md §6 maps to a file here — nothing more, nothing less.

## 1. Tech Stack
- React.js (functional components + hooks only — no class components)
- React Router v6 (client-side routing)
- Plain CSS (one stylesheet per component/page, or a small shared `styles/` folder — **no Tailwind, no CSS-in-JS, no UI library**, to keep code simple and readable)
- LocalStorage (introduced in Eval 2 — not required for Eval 1)
- No backend, no database, no external API calls

## 2. Folder Structure
```
preptrack/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── AppLayout.jsx        (wraps every page except Landing)
│   │   │   └── Footer.jsx
│   │   └── common/
│   │       ├── ProgressBar.jsx
│   │       ├── ProgressRing.jsx
│   │       ├── Card.jsx
│   │       ├── Badge.jsx
│   │       └── Checklist.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Dashboard.jsx
│   │   ├── dsa/
│   │   │   ├── DsaTracker.jsx
│   │   │   └── DsaCategoryDetail.jsx
│   │   ├── aptitude/
│   │   │   ├── AptitudeTracker.jsx
│   │   │   └── AptitudeSectionDetail.jsx
│   │   ├── companies/
│   │   │   ├── CompanyTracker.jsx
│   │   │   └── CompanyDetail.jsx
│   │   ├── projects/
│   │   │   ├── ProjectTracker.jsx
│   │   │   └── ProjectDetail.jsx
│   │   ├── Resume.jsx
│   │   ├── Goals.jsx
│   │   ├── Streak.jsx
│   │   ├── Profile.jsx
│   │   ├── Settings.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   └── sampleData.js            (all hardcoded sample data lives here, nowhere else)
│   ├── App.jsx                       (all <Route> definitions, nothing else)
│   ├── main.jsx
│   └── index.css                     (global resets + CSS variables for colors)
└── package.json
```

**Rule:** one page in PRD.md §6 = one file (or folder with list+detail) here. Do not invent extra pages or skip listed ones.

## 3. Routing Map (React Router v6, defined once in `App.jsx`)
```
/                        → Landing (no AppLayout)
/dashboard                → Dashboard
/dsa                       → DsaTracker
/dsa/:categoryId            → DsaCategoryDetail
/aptitude                    → AptitudeTracker
/aptitude/:sectionId          → AptitudeSectionDetail
/companies                     → CompanyTracker
/companies/:companyId            → CompanyDetail
/projects                        → ProjectTracker
/projects/:projectId               → ProjectDetail
/resume                             → Resume
/goals                                → Goals
/streak                                → Streak
/profile                                → Profile
/settings                                → Settings
*                                         → NotFound
```
Every route except `/` renders inside `<AppLayout>` (which contains Navbar/Sidebar). Nest them using a layout route in `App.jsx`.

## 4. Component Data Flow
- **Sample data** lives in one place: `src/data/sampleData.js`, exported as plain arrays/objects (see PRD-aligned shapes below).
- Each page **imports what it needs directly** from `sampleData.js` and holds it in local `useState` so checkboxes/toggles work in the UI.
- **No global state library** (no Redux/Zustand/Recoil). If two pages truly need to share live state (e.g., Dashboard showing Goals' completion count), lift that piece of state up into a small `AppContext` using `useContext` + `useState` — nothing more elaborate.
- Progress percentages are **computed with simple functions** in `src/utils/calculateProgress.js` (e.g., `completed / total * 100`), never hardcoded separately from the underlying data.

## 5. Sample Data Shapes (must match PRD pages exactly)
```js
// dsaCategories
{ id: "arrays", name: "Arrays", topics: [{ id, name, done }] }

// aptitudeSections
{ id: "quant", name: "Quantitative Aptitude", topics: [{ id, name, done }] }

// companies
{ id, name, role, status, notes, importantTopics: [] }
// status is one of: "Interested" | "Preparing" | "Applied" | "Interview" | "Selected"

// projects
{ id, name, techStack: [], description, status }
// status is one of: "Planned" | "In Progress" | "Completed"

// resumeChecklist
{ id, label, done }

// dailyGoals
{ id, text, done, date }

// streak
{ current, longest, activity: { "2026-08-18": 3, ... } }  // date -> tasks done that day
```

## 6. Naming Conventions
- Components: PascalCase file + function name (`ProgressBar.jsx` exports `ProgressBar`).
- One component per file. No default-exporting multiple things.
- CSS file shares the component's name (`ProgressBar.css` next to `ProgressBar.jsx`).
- Route params: `camelCase` (`:categoryId`, not `:id` when ambiguous).

## 7. What NOT to build in this phase
- No login/signup flow — `/profile` is just a static editable page.
- No API calls, no `fetch`, no backend of any kind.
- No TypeScript — plain JavaScript/JSX only.
- No animation libraries — CSS transitions only, and only where they clearly help.

This document must stay in sync with PRD.md (page list) and DESIGN.md (what these components look like). If a page is added/removed, update all three files together.
