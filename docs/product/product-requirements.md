# Product Requirements Document (PRD) — StackCraft LMS

## 1. Product Vision
**StackCraft LMS** is an independent, self-hosted Fullstack Web Development Learning Management System modeled functionally after `kelasfullstack.id` while modernizing the curriculum, adding real learning workspace tools, relational persistence, and a database-backed CMS.

## 2. Target Learner Persona
- **Self-directed Indonesian developers & CS students** studying **1 to 4 hours per day** (flexible daily rhythm: 1-hour weekday sessions + deeper 3–4 hour weekend sessions).
- Needs structured zero-to-production pathways without tutorial overload, genuine hands-on exercises/projects, and persistent progress/notes across sessions.

## 3. Core Functional Scope
1. **Public Discovery Website:** `/`, `/courses`, `/courses/[slug]`, `/learning-paths`, `/learning-paths/[slug]`, `/categories`, `/resources`, `/about`.
2. **Searchable Course Catalog (`/courses`):** Keyword search, category filter, technology tag filter, difficulty filter, duration filter, sorting (`recommended`, `newest`, `duration_asc`, `duration_desc`, `title`), pagination, real course counts, empty/loading states, and enrolled progress badges.
3. **Course Detail (`/courses/[slug]`):** Full overview, prerequisites, learning outcomes, tech stack, expandable module/lesson accordion, lesson preview access, verified external resources, final project brief, and real database enrollment.
4. **Student Dashboard (`/dashboard`):** Continue Learning CTA, enrolled courses with live completion %, active learning path switcher, completed lesson counter, daily study goal tracker (1–4h/day calibration), saved bookmarks, personal notes overview, and recent activity.
5. **Distraction-Free Learning Workspace (`/learn/[courseSlug]/[lessonSlug]`):** Collapsible course/module sidebar, Focus Mode toggle, structured 12-section instructional reader with copyable code snippets, honest content-origin badge, external verified references, Prev/Next navigation, persistent Mark Completed toggle, per-lesson personal Notes editor, and Bookmark toggle.
6. **Practice & Assessment Hub (`/practice`):** Interactive quizzes (multiple-choice & short-answer) with automatic grading, attempt history, and detailed solution explanations, plus practical coding challenges with starter code, self-review submission storage, and model solutions (no unsafe server-side arbitrary code execution).
7. **Project Lab (`/projects`):** Real portfolio project specifications with problem statements, technical architecture, database schema guidance, interactive milestone tasks, and GitHub/demo submission logging.
8. **Admin & Instructor CMS (`/admin`):** Role-protected (`admin` / `instructor`) management for Courses, Categories, Modules, Lessons, Quizzes, Projects, Source Attribution Registry, Users/Enrollments, Draft/Review/Publish/Archive status transitions, and structured JSON/CSV content import.
9. **Authentication & RBAC (`/login`, `/register`, `/forgot-password`):** Secure registration, login, logout, session cookies, password reset flow, and `student` / `instructor` / `admin` access control.
