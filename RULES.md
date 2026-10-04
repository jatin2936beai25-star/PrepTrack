# PrepTrack — Rules.md
### Rules for any AI agent (or human) writing code for this project

These rules exist to keep the codebase simple, readable, and appropriate for a college front-end evaluation — **not** to produce clever, "production-grade," or over-engineered code. When in doubt, choose the simpler option.

## 1. Code Style
- **Plain JavaScript + JSX only.** No TypeScript.
- **Functional components + hooks only.** No class components.
- Keep components **small and single-purpose**. If a component file goes past ~150 lines, split it.
- Prefer **explicit, readable code over clever one-liners**. Don't chain 4+ array methods in one expression — break it into named steps.
- Add short comments explaining *why*, not restating *what* (`// recompute % whenever topics change`, not `// this is a for loop`).
- No unnecessary abstraction: don't build a generic `<DataTable>` config system when a plain `.map()` over cards will do.

## 2. State Management
- Use `useState` / `useEffect` / `useContext` only.
- **No Redux, Zustand, Recoil, or other state libraries.**
- Only reach for `AppContext` when two+ pages genuinely need to share the same live value (e.g., streak count shown on both Dashboard and Streak page). Otherwise keep state local to the page that owns it.

## 3. Styling
- **Plain CSS files only**, one per component/page, following DESIGN.md.
- **No Tailwind, no styled-components, no CSS-in-JS, no Bootstrap.**
- Use the CSS variables defined in DESIGN.md §1 — never hardcode a hex color inline.

## 4. Data
- All sample data lives in `src/data/sampleData.js`, in the exact shapes defined in ARCHITECTURE.md §5.
- Do not fetch from any API. Do not add a backend.
- LocalStorage is out of scope until explicitly requested (Eval 2) — don't add it preemptively.

## 5. Routing
- React Router v6 syntax only (`<Routes>`, `<Route>`, `useParams`, `useNavigate`).
- All routes are defined once, in `App.jsx`, matching ARCHITECTURE.md §3 exactly. Don't add or rename routes without updating PRD.md/ARCHITECTURE.md.

## 6. File & Folder Discipline
- Follow the folder structure in ARCHITECTURE.md §2 exactly. Don't invent new top-level folders.
- One component = one file = one default export.
- Match file names to component names exactly (`Card.jsx` → `Card`).

## 7. Dependencies
- Keep `package.json` minimal: `react`, `react-dom`, `react-router-dom`, and a bundler (Vite preferred for simplicity/speed). Nothing else unless the task explicitly needs it.
- Before adding any new npm package, ask: "can this be done with plain React + CSS instead?" If yes, don't add the package.

## 8. What Good Looks Like Here
- A grader (or teammate with basic React knowledge) should be able to open any file and understand it in under a minute.
- Every page should work with **zero console errors** and **zero broken links**.
- Consistency beats novelty: reuse `Card`, `ProgressBar`, `Badge`, `Checklist` everywhere rather than building one-off variants per page.

## 9. Explicitly Forbidden (unless the user asks for it directly)
- TypeScript
- Redux/Zustand/any state library
- Tailwind/CSS-in-JS/UI kits (MUI, Chakra, etc.)
- Backend/API calls/auth
- Testing frameworks (not needed for Eval 1 scope)
- Over-abstracted "framework-like" internal APIs (config-driven component factories, generic renderers, etc.)

**This file is a contract.** If a generated solution violates any rule above, it should be simplified before being accepted — even if the "smarter" version technically works.
