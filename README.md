# StackCraft Personal Studio — YouTube-First Fullstack Learning & Live Code Workbench

**StackCraft** is a personal, zero-login Fullstack Web Development studio modeled after the calm daylight craft and interactive coding workflow of **DataCraft**. Designed for **1–4 hours/day** self-study: every course and lesson pairs **verified real YouTube tutorials** (Web Programming UNPAS / Sandhika Galih, Programmer Zaman Now, Nauval, freeCodeCamp.org) with plain-Indonesian intuition, mini-glossaries, and an embedded **CodeMirror 6 Live Coding Workbench** (HTML/CSS/JS live preview, sandboxed JS console runner, and isolated in-memory SQL Sandbox).

---

## Key Capabilities

- **Zero-Login Personal Studio Mode:** Open directly and learn — progress tracking, bookmarks, personal notes, quiz scores, project milestones, custom YouTube links, and CMS authoring save straight to your local SQLite database (`data/stackcraft.db`) without login friction. *(Multi-user auth can be re-enabled anytime via `REQUIRE_LOGIN=true`.)*
- **YouTube-First Curriculum & 100% 2025–2026 Video Audit (`/courses`, `/courses/[slug]`, `/learn/[courseSlug]/[lessonSlug]`):**
  - **All 50/50 seeded lessons across all 14 tracks** use **verified 2025–2026 YouTube tutorials** with visible release-year labels (`Rilis 2025` / `Rilis 2026`) — covering HTTP/Browser 2026, HTML5 2026, Flexbox/Grid & Tailwind CSS v4 (2025–2026), JS Modern/DOM/Event Loop/Fetch 2026, TypeScript 2026, React 19 & Next.js 15/16 (2025–2026), Express 2025–2026 + PZN Logging 2026, PHP 8 & Laravel 12 Indo (2025–2026), PostgreSQL/Indexing/Redis PZN 2026, Git/SOLID/Playwright 2026, VPS/Docker/CI-CD/OWASP 2025–2026, Figma Era AI 2026, Python ETL/SQL Analytics 2026, AI Agent/RAG/MCP, and Next.js 16 Production Capstone 2026.
  - Classic Bahasa Indonesia playlists (WPU / Programmer Zaman Now) remain linked as optional secondary playlists alongside every course.
  - Every course & lesson displays a **2026 Relevance Audit Badge** and a **"Catatan Update 2026 (Perbedaan dari Video)"** card with 1-click switching to alternative videos or custom YouTube URLs saved straight to SQLite.
- **Full Course Ultimate (`/full-courses` — Highlighted in `Alat & Roadmap`):**
  - Clean segmented directory of complete YouTube full video courses & personal saved YouTube playlists structured directly after the `roadmap.sh` Full Stack Roadmap PDF (Overview Mega Courses, HTML/CSS/JS, npm/Git/GitHub, Tailwind/React/TS/Next.js, Node.js/PostgreSQL/REST API/JWT/Redis + PHP/Laravel, Linux/Docker/AWS EC2·VPC·S3·Route53·SES, Monit/Prometheus/GitHub Actions/Ansible/Terraform, plus Excel, Data Analytics, Statistics & Career playlists).
  - Supports instant search, segment filters, "Hanya dari Playlist Kamu" toggle, inline video player drawer, completion checkboxes, and custom playlist additions saved in browser storage.
- **Tips, Trik & Fun Facts (`/tips-tricks` — 50/50 Personal Vault):**
  - Complete searchable & filterable archive of all 50 curated personal reference screenshots (Coding & Engineering, Dev Tools & Websites, AI & Productivity, UI/UX & Design, Excel & Data, Karir & Magang, plus Bonus Galeri).
  - Features copyable formulas/snippets/checklists, Random Spotlight shuffle button, local favorites, and a full-resolution keyboard-navigable lightbox viewer for every original screenshot.
- **DataCraft-Style Live Interactive Coding Workbench (Inside Every Lesson + `/playground`):**
  - Powered by **CodeMirror 6** (`Ctrl+Enter` to run) with 4 modes: **HTML/CSS/JS Live Browser Preview** (Desktop/Mobile toggle), **JavaScript Live Sandbox Console**, **SQL Relational Sandbox** (in-memory SQLite with DataCraft-style Result Table & Schema Explorer), and **Backend Pattern & Solution Review Lab**.
- **Student Dashboard (`/dashboard`)**:
  - Continue Learning shortcut, enrolled courses with live completion %, active learning path & daily study goal configurator (60/90/120/240 min/day), personal learning goals checklist, saved bookmarks, personal notes manager, and recent reading history.
- **Distraction-Free Learning Player (`/learn/[courseSlug]/[lessonSlug]`)**:
  - Collapsible syllabus sidebar + **Focus Mode**, structured 12-section instructional reader (`72ch` optimal measure), copyable monospace code blocks, honest content-origin disclosure badges, Prev/Next lesson navigation, persistent completion tracking, per-lesson personal notes, and bookmarking.
- **Practice & Assessment Hub (`/practice`)**:
  - Interactive MCQ and short-answer quizzes with deterministic server-side grading, pass/fail thresholds, detailed per-question explanations, and attempt history.
  - Safe coding exercises in **Code Review & Rubric Self-Assessment** mode with model solution comparison (no unsafe arbitrary code execution on the app server).
- **Project-Based Learning Lab (`/projects`)**:
  - 10 fullstack portfolio project specifications with requirements, technical architecture, database design guidance, interactive milestone checklists, testing/deployment/portfolio guides, and sanitized GitHub/demo URL submissions.
- **Admin & Instructor CMS (`/admin`)**:
  - Role-protected (`admin` / `instructor`) App Shell for managing Courses, Categories, Modules, Lessons, Quizzes, Source Attribution Registry, Draft/Review/Published/Archived workflows, User RBAC management (`admin` only), and transactional **JSON / CSV bulk content import**.

---

## Verified Seeded Curriculum (Zero Fake Counts)

Every number displayed in the platform comes directly from SQLite (`data/stackcraft.db`):
- **13 Curriculum Tracks** (Track 01 Computer Science Fundamentals → Track 13 Project-Based Learning)
- **4 Career Learning Paths** (*Fullstack TypeScript & Next.js*, *Backend PHP 8 & Laravel Fullstack*, *Frontend Modern & UI/UX Engineer*, *Fullstack + Data & AI Applications*)
- **17 Complete Published Courses** · **40 Modules** · **70 Full 12-Section Lessons** (100% with verified 2025–2026 YouTube videos + plain-Indonesian intuition + runnable Live CodeMirror 6 Workbenches)
- **33 Verified External Source References** (MDN, web.dev, React Docs, Next.js Docs, TypeScript Handbook, Tailwind CSS, Vite, Node.js, Express, PHP Manual, Laravel Docs, PostgreSQL, SQLite, Prisma, MongoDB, Redis, OpenAPI, GraphQL, Pro Git, GitHub Docs, OWASP, Playwright, Docker, NGINX, AWS, Terraform, Python, FastAPI, freeCodeCamp, The Odin Project, JavaScript.info, Vue.js, roadmap.sh)
- **14 Quizzes & Coding Exercises** · **10 Structured Portfolio Projects**
- **36 Full Course Ultimate Playlists/Mega Courses** (segmented by `roadmap.sh` PDF + personal saved playlists + Excel) · **50/50 Tips, Trik & Fun Facts Vault** with full-resolution lightbox viewer

---

## Technology Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript 5.7 (strict)
- **Design System:** Generated via **UI UX Pro Max** (*Minimalism & Swiss Style*, `IBM Plex Sans` + `JetBrains Mono`, semantic light/dark tokens in `design-system/stackcraft/`) + Tailwind CSS v4 + Lucide React
- **Database:** Relational SQLite (`node:sqlite` native in Node 22.13+ / verified on Node `v26.13.1`) with 25 normalized tables, `PRAGMA foreign_keys = ON`, WAL mode, and parameterized SQL queries
- **Security:** Salted `scrypt` password hashing + `timingSafeEqual`, DB-backed `HttpOnly` sessions, password reset with full session revocation, RBAC (`student`/`instructor`/`admin`), IDOR ownership guards, URL sanitization, Same-Origin CSRF checks, rate limiting, and HTTP security headers

---

## Quick Start (Local Development)

```bash
cd "C:\Tugas Kuliah\fullstack-learning-platform"
npm.cmd install
npm.cmd run db:seed
npm.cmd run dev
```

Visit **`http://localhost:3005`**.

### Seeded Demo Accounts (Local Testing)
- **Student:** `student@stackcraft.local` / `Student123!`
- **Instructor:** `instructor@stackcraft.local` / `Instructor123!`
- **Admin:** `admin@stackcraft.local` / `Admin123!`

---

## Verification Commands

```bash
npm.cmd run typecheck   # Strict TypeScript check (tsc --noEmit)
npm.cmd test            # Automated DB, Auth, Security, Progress, Quiz, Project & CMS tests
npm.cmd run build       # Production Next.js build
npm.cmd run start       # Serve production build on http://localhost:3005
```

---

## Documentation Index

- **Research & Licensing:** [website-analysis.md](docs/research/website-analysis.md), [reference-page-inventory.csv](docs/research/reference-page-inventory.csv), [curriculum-research.md](docs/research/curriculum-research.md), [source-registry.md](docs/research/source-registry.md), [content-rights-and-attribution.md](docs/research/content-rights-and-attribution.md)
- **Product & Curriculum:** [product-requirements.md](docs/product/product-requirements.md), [information-architecture.md](docs/product/information-architecture.md), [master-curriculum.md](docs/curriculum/master-curriculum.md)
- **Architecture & Security:** [technology-stack.md](docs/architecture/technology-stack.md), [database-design.md](docs/architecture/database-design.md), [api-design.md](docs/architecture/api-design.md), [security.md](docs/architecture/security.md)
- **Design System:** [design-system.md](docs/design/design-system.md) + `design-system/stackcraft/MASTER.md`, `tokens.css`, `tokens.json`
- **Setup, QA & Roadmap:** [setup-guide.md](docs/implementation/setup-guide.md), [testing-guide.md](docs/implementation/testing-guide.md), [roadmap.md](docs/project/roadmap.md), [known-limitations.md](docs/project/known-limitations.md), [progress-report.md](docs/project/progress-report.md)
