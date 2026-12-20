# REST API Design — StackCraft LMS

All API endpoints live under `src/app/api/**` (`runtime = "nodejs"`), return JSON, validate inputs server-side, and enforce Same-Origin checks + RBAC where required.

## 1. Public & Health Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Verifies SQLite connectivity and returns real platform counts. |
| `GET` | `/api/courses` | Public (enriched if logged in) | Search (`q`), `category`, `tech`, `difficulty`, `duration`, `sort`, `page`, `pageSize`. Records `search_history` for authenticated users. |

## 2. Authentication Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public (rate-limited) | Creates `student` account with salted `scrypt` password hash + `HttpOnly` session cookie. |
| `POST` | `/api/auth/login` | Public (rate-limited) | Verifies credentials (`timingSafeEqual`) and issues DB-backed session cookie. |
| `POST` | `/api/auth/logout` | Session | Deletes session row from `sessions` and clears cookie. |
| `GET` / `PATCH` | `/api/auth/me` | Session | Reads current user or updates `dailyGoalMinutes` / `activePathId`. |
| `POST` | `/api/auth/reset-password` | Public (rate-limited) | `action: "request"` generates 30-min hashed token; `action: "confirm"` updates password and revokes all active sessions. |

## 3. Learning, Practice & Project Endpoints (Authenticated)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/courses/[slug]/enroll` | Authenticated | Enrolls learner in published course (`course_enrollments`). |
| `POST` | `/api/learn/progress` | Authenticated | Toggles lesson completion (`lesson_progress`) and returns updated course progress %. |
| `POST` | `/api/learn/bookmarks` | Authenticated | Toggles lesson bookmark (`bookmarks`). |
| `POST` / `DELETE` | `/api/learn/notes` | Authenticated (owner-scoped) | Upserts or deletes personal note (`notes`, enforces `WHERE id = ? AND user_id = ?`). |
| `POST` / `PATCH` / `DELETE` | `/api/goals` | Authenticated (owner-scoped) | Manages personal daily/weekly learning goals (`learning_goals`). |
| `POST` | `/api/practice/submit` | Authenticated (rate-limited) | Grades MCQ/short-answer deterministically or logs coding-exercise self-assessment (`quiz_attempts`). |
| `POST` | `/api/projects/submit` | Authenticated | Saves sanitized `repoUrl`/`demoUrl`, milestone checkboxes, and reflections (`project_submissions`). |

## 4. Admin & Instructor CMS Endpoints (Role-Protected)

| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| `GET` / `POST` / `PATCH` / `DELETE` | `/api/admin/courses` | `admin` / `instructor` | Full course CRUD + editorial status transitions (`draft`, `review`, `published`, `archived`). |
| `GET` / `POST` | `/api/admin/modules` | `admin` / `instructor` | Lists or creates course modules. |
| `POST` / `PATCH` / `DELETE` | `/api/admin/lessons` | `admin` / `instructor` | Authors structured lessons with optional source reference link, updates status, or deletes. |
| `POST` | `/api/admin/categories` | `admin` / `instructor` | Adds new curriculum track categories. |
| `POST` | `/api/admin/quizzes` | `admin` / `instructor` | Creates quizzes with questions and answers transactionally. |
| `GET` / `POST` | `/api/admin/sources` | `admin` / `instructor` | Manages verified external source references and license metadata. |
| `POST` | `/api/admin/import` | `admin` / `instructor` | Transactional JSON or RFC-4180 CSV importer returning inserted/skipped/error counts. |
| `GET` / `PATCH` | `/api/admin/users` | `admin` only | Lists users with enrollment stats and updates user roles (prevents self-demotion). |
