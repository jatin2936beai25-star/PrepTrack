# PrepTrack — Product Requirements Document (PRD)

## 1. Product Summary
PrepTrack is a React-based web app that centralizes a college student's placement preparation — DSA, aptitude, resume, projects, target companies, and daily discipline — into one dashboard, replacing scattered notebooks/spreadsheets/tabs.

**Tagline:** PrepTrack – Plan. Prepare. Get Placed.

## 2. Problem Statement
Students track placement prep across disconnected tools (LeetCode, notebooks, spreadsheets, YouTube lists), losing visibility into overall progress and what to do next. There is no single place that answers: *"How ready am I, right now, across everything?"*

## 3. Target User
A 2nd/3rd-year engineering student actively preparing for campus placements, balancing DSA practice, aptitude tests, resume building, and multiple company applications at once.

## 4. Goals (this build)
- Give the student one dashboard showing overall readiness at a glance.
- Let them track DSA and Aptitude topic-by-topic with completion state.
- Let them manage a pipeline of target companies with status and notes.
- Let them log projects relevant to placements.
- Let them check resume readiness against a standard checklist.
- Let them manage daily tasks and see a motivating streak.
- All of the above navigable through clean, consistent, responsive UI.

## 5. Non-Goals (explicitly out of scope for this build)
- No real backend/database — data is sample/local only (see ARCHITECTURE.md).
- No real authentication — "Profile" is a static personalization page, not a login system.
- No AI-generated recommendations, notifications, or charts in the first build (planned later, see Roadmap).
- No payment, no multi-user, no admin panel.

## 6. Pages & Functional Requirements

| Page | Route | Must Do |
|---|---|---|
| Landing | `/` | Explain the product, list features, CTA into the app |
| Dashboard | `/dashboard` | Show overall %, per-module progress, today's goals, streak preview, company pipeline preview |
| DSA Tracker | `/dsa`, `/dsa/:category` | List categories with progress; open a category to see/check individual topics |
| Aptitude Tracker | `/aptitude`, `/aptitude/:section` | List sections (Quant/Logical/Verbal) with progress; open a section to check topics |
| Company Tracker | `/companies`, `/companies/:id` | Add a company, set status (Interested→Selected), open to edit notes/important topics |
| Project Tracker | `/projects`, `/projects/:id` | Add a project (name, tech, description, status), open to view/edit details |
| Resume Readiness | `/resume` | Checklist of resume sections; auto-computed readiness % |
| Daily Goals | `/goals` | Add/check off daily tasks; see today's completion |
| Streak | `/streak` | Show current & longest streak, activity calendar |
| Profile | `/profile` | Show/edit basic student info and summary stats |
| Settings | `/settings` | Theme toggle, reset data |

## 7. User Stories (sample, one per module)
- As a student, I can see my overall prep % the moment I open the app, so I know where I stand.
- As a student, I can mark a DSA question as done and immediately see the category progress bar update.
- As a student, I can add "Google" as a target company and move it from "Interested" to "Preparing" as I study for it.
- As a student, I can check off resume sections and watch my readiness % climb.
- As a student, I can log today's tasks and keep my streak alive.

## 8. Non-Functional Requirements
- **Responsive**: usable from ~375px mobile width up to desktop.
- **Simple, readable code**: plain functional React components, no unnecessary abstraction (see RULES.md).
- **Consistent UI**: one shared design system for cards, progress bars, buttons across all pages (see DESIGN.md).
- **Fast to demo**: navigable end-to-end with sample data, no dead links, no broken routes.

## 9. Success Criteria (Evaluation 1)
- Every route in the table above exists, is reachable via nav, and renders without errors.
- Dashboard visually reflects sample progress data using the same components other pages use.
- Layout does not break at mobile width.
- Project folder structure matches ARCHITECTURE.md.

## 10. Roadmap (beyond this build)
| Phase | Adds |
|---|---|
| Eval 2 | localStorage persistence, search/filter, form validation, dark/light mode |
| Eval 3 | Progress charts, notifications, personalized recommendations, final polish |

This PRD is the source of truth for **what** to build. ARCHITECTURE.md defines **how** it's structured, DESIGN.md defines **what it looks like**, RULES.md defines **how the code must be written**.
