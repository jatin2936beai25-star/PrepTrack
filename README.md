# PrepTrack — Placement Preparation & Coding Practice Platform

PrepTrack is a React + Redux Toolkit placement preparation workspace combining **DSA Sheet tracking**, an **interactive Coding Practice IDE** (Monaco Editor + Browser Sandbox / Codapi / Piston API), **live LeetCode & Codeforces stats syncing**, **Aptitude modules**, **Placement Roadmaps**, **Daily Goals**, and a **Streak Heatmap**.

---

## Tech Stack

- **Frontend:** React 18, React Router v6, Vite 5
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) + `localStorage` persistence
- **Code Editor & Execution:** `@monaco-editor/react`, Web Worker JavaScript sandbox, Codapi Cloud Sandbox (`python`, `cpp`, `java`), and optional Piston v2 API (`VITE_PISTON_API_URL`)
- **Platform Stats APIs:** Official Codeforces REST API (`codeforces.com/api`) and LeetCode GraphQL wrapper (`alfa-leetcode-api`)
- **Testing:** Jest (`jest-environment-jsdom`) + React Testing Library (`@testing-library/react`)

---

## Project Structure

```text
src/
├── __tests__/              # Jest unit & component tests
├── components/
│   ├── common/             # Card, Badge, Breadcrumbs, ProgressBar, ProgressRing, ProtectedRoute
│   └── layout/             # AppLayout, Navbar, Sidebar, Footer
├── context/                # AuthContext, ThemeContext (dark/light)
├── data/                   # DSA sheet, aptitude modules, roadmaps, practice problems
├── hooks/                  # useLocalStorage
├── pages/
│   ├── aptitude/           # AptitudeTracker, AptitudeSectionDetail
│   ├── dsa/                # DsaTracker, DsaCategoryDetail
│   ├── platforms/          # PlatformPage (LeetCode & Codeforces live stats)
│   └── practice/           # PracticeList, PracticeWorkspace (Monaco IDE)
├── redux/
│   ├── slices/             # progressSlice, goalsSlice
│   └── store.js
└── utils/                  # codeRunner.js, platformStats.js
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Run Jest test suite
npm test

# 4. Build for production
npm run build
```

### Optional Environment Variables (`.env`)
```env
VITE_PISTON_API_URL=http://localhost:2000/api/v2/piston/execute
VITE_LEETCODE_API_URL=https://alfa-leetcode-api.onrender.com
```

---

## Deployment

Includes `vercel.json` SPA rewrite configuration (`/* -> /index.html`) so direct navigation and browser refreshes on nested routes (e.g., `/practice/two-sum`, `/platforms/leetcode`) work cleanly on Vercel.
