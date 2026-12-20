# Quality & Progress Report — StackCraft LMS

- **Delivery Date:** 2026-12-20
- **Workspace Location:** `C:\Tugas Kuliah\fullstack-learning-platform`
- **Live Local URL:** `http://localhost:3005`

---

## 1. Completed Features (MVP + Extended LMS Scope)
- **Phase 1 & 2 Research & Attribution:** Complete public reverse engineering of `kelasfullstack.id` (`docs/research/website-analysis.md`, `reference-page-inventory.csv`) and verified licensing registry for 25 official/open educational sources (`source-registry.md`, `content-rights-and-attribution.md`).
- **UI UX Pro Max Design System:** Generated and persisted in `design-system/stackcraft/` (*Minimalism & Swiss Style*, `IBM Plex Sans` + `JetBrains Mono`, light/dark semantic tokens, Lucide icons, WCAG 2.2 AA focus & reduced-motion support).
- **Relational SQLite Database (25 Tables):** `roles`, `users`, `sessions`, `password_reset_tokens`, `categories`, `tags`, `course_tags`, `learning_paths`, `learning_path_courses`, `courses`, `modules`, `lessons`, `source_references`, `lesson_resources`, `course_enrollments`, `lesson_progress`, `bookmarks`, `notes`, `quizzes`, `questions`, `answers`, `quiz_attempts`, `projects`, `project_submissions`, `learning_goals`, `reading_history`, `search_history`.
- **Public Discovery & Searchable Catalog:** `/`, `/courses` (search, category, tech, difficulty, duration, sort, pagination, empty/loading states), `/courses/[slug]` (accordion syllabus, outcomes, prerequisites, verified resources, enroll), `/learning-paths`, `/learning-paths/[slug]`, `/categories`, `/resources`, `/about`, `/robots.txt`, `/sitemap.xml`.
- **Authentication & RBAC:** `/register`, `/login`, `/forgot-password` (salted `scrypt`, DB-backed `HttpOnly` sessions, password reset with full session revocation, `student`/`instructor`/`admin` roles).
- **Student Dashboard & Learning Player:** `/dashboard` (Continue Learning, enrolled progress, daily 1–4h goal preference, active roadmap switcher, personal learning goals CRUD, bookmarks, notes, reading history) and `/learn/[courseSlug]/[lessonSlug]` (Focus Mode, collapsible syllabus, 12-section lesson reader, copyable code blocks, persistent completion, notes, bookmark, Prev/Next).
- **Practice Hub & Project Lab:** `/practice` (MCQ + short-answer deterministic grading + code-review exercises with model solution & attempt history) and `/projects` (6 fullstack portfolio specs, interactive milestones, sanitized GitHub/demo submissions).
- **Admin & Instructor CMS:** `/admin` (Overview KPIs, Courses CRUD + Draft/Review/Published/Archived workflow, Modules & Lessons authoring with source linking, Quizzes & Categories creation, Source Attribution Registry, transactional JSON/CSV Bulk Importer, and Admin-only User RBAC management).

---

## 2. Verified Seeded Content Counts (100% Real SQLite Rows)
- **Categories (Curriculum Tracks):** `13` (Track 01 → Track 13)
- **Learning Paths:** `4`
- **Published Courses:** `14`
- **Modules:** `28`
- **Complete 12-Section Lessons:** `50` (labeled `ai_original_needs_review` with official documentation links)
- **Verified External Source References:** `25`
- **Quizzes & Coding Exercises:** `8` (6 graded quizzes + 2 code-review challenges)
- **Project Lab Portfolio Projects:** `6`

---

## 3. Verification & Test Results

| Verification Layer | Command / Target | Result |
|---|---|---|
| **TypeScript Strict Check** | `npm.cmd run typecheck` (`tsc --noEmit`) | **PASS (0 errors)** |
| **Automated Integration & Security Tests** | `npm.cmd test` (`src/tests/lms.test.ts`) | **PASS (7/7 suites, 0 failed)** |
| **Production Build** | `npm.cmd run build` | **PASS (39/39 routes compiled in 3.4s)** |
| **Live Browser QA — Area 1 (Public & Catalog)** | `/`, `/courses`, `/courses/[slug]` | **PASS** (search, filter, reset, pagination, accordion verified) |
| **Live Browser QA — Area 2 (Auth, Dashboard, RBAC, Persistence)** | `/login`, `/dashboard`, `/admin` (403 for student), `/learn/...` | **PASS** (Focus Mode, Mark Complete, Bookmark, Notes persisted across full reload) |
| **Live Browser QA — Area 3 (Practice & Project Lab)** | `/practice`, `/projects` | **PASS** (100% graded score + explanations; milestone & repo saved) |
| **Live Browser QA — Area 4 (Admin CMS)** | `/admin` (as Admin) | **PASS** (HTTP 200, 0 errors, all 7 tabs + live Create/Delete Draft Course verified) |
| **Live Browser QA — Area 5 (Responsive & Visual Polish)** | `375px`, `768px`, `1024px`, `1440px` | **PASS** (0 horizontal overflow, mobile drawers working, `pl-9` icon spacing fixed & verified) |

### Bugs Found & Fixed During Live QA
1. **`/admin` HTTP 500 Server Component Serialization Error:** `node:sqlite` returns null-prototype row objects which React 19 RSC rejected when passed directly to Client Components. Fixed in `src/lib/lms-service.ts` (`getAdminOverview()`) with explicit plain-object mapping + added a unit regression test (`Object.getPrototypeOf(...) === Object.prototype`).
2. **Input Left-Icon Placeholder Overlap:** Tailwind CSS v4 unlayered `.input-field` overrode utility `pl-9`. Wrapped custom component primitives in `@layer components` in `src/app/globals.css` and visually verified zero overlap on `/courses`.

---

## 4. Security Controls Verified
- Salted `crypto.scryptSync` + `crypto.timingSafeEqual` password hashing
- SHA-256 hashed DB sessions with `HttpOnly`, `SameSite=Lax` cookies & full revocation on password reset
- Server-enforced RBAC (`401`/`403`) on `/admin` and all `/api/admin/*` endpoints + owner-scoped `user_id` anti-IDOR guards
- 100% parameterized SQL queries (zero SQL injection interpolation)
- Strict URL sanitization blocking `javascript:` and `data:` schemes
- Sliding-window rate limiting on auth & quiz submit routes + Same-Origin CSRF checks + HTTP security headers

---

## 6. v2.0 Upgrade — Personal YouTube-First & DataCraft-Style Live Workbench
Following user review, StackCraft was upgraded into a zero-login Personal Fullstack Studio modeled directly after DataCraft's daylight-first craft:
- **Zero-Login Personal Mode:** Default local studio owner session works immediately on `/`, `/courses`, `/learn`, `/playground`, `/dashboard`, `/practice`, `/projects`, and `/admin` without login walls or navbar auth clutter.
- **YouTube-First Curriculum:** Every course (14/14) and every lesson (50/50) now embeds verified real YouTube tutorials & playlists (Web Programming UNPAS / Sandhika Galih, Programmer Zaman Now, Nauval, Dirumahrafif, UX Orbit Design, freeCodeCamp.org, JavaScript Mastery) plus an inline **"Ganti Video YouTube"** editor persisted in SQLite.
- **DataCraft-Style Live Interactive Workbench:** Added **CodeMirror 6** editor right inside every lesson AND `/playground` with 4 modes: HTML/CSS/JS live browser preview (Desktop/Mobile toggle), sandboxed JavaScript console runner, isolated in-memory SQL Sandbox (`/api/playground/sql`) with Schema Explorer & Result Table, and Backend pattern checklist validator.
- **Zero-Slop Editorial Redesign:** Replaced robotic numbered template headings and raw backticks with `<MarkdownProse>` / `<InlineRichText>`, plain-Indonesian intuition + mini-glossary cards, DataCraft Deep Teal (`#0f766e`) daylight palette, calm 4-item navbar, and `A / A+ / A++` text scaling.

