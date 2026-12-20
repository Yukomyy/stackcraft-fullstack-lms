# Testing & QA Validation Guide — StackCraft LMS

## 1. Automated Verification Suite
Run all static and integration tests locally:
```bash
npm.cmd run typecheck   # Strict TypeScript compiler check (tsc --noEmit)
npm.cmd test            # Isolated SQLite integration & security tests (src/tests/lms.test.ts)
npm.cmd run build       # Production Next.js App Router compilation & route check
```

## 2. Covered Integration & Security Assertions (`src/tests/lms.test.ts`)
1. **Database Bootstrap & Curriculum Integrity:** Verifies all 13 categories, 4 paths, 14 courses, 50 lessons, 25 verified sources, 8 quizzes/exercises, and 6 projects seed cleanly with `PRAGMA foreign_keys = ON`.
2. **Security Controls:** Verifies unique salted `scrypt` password hashing, `timingSafeEqual`, rejection of `javascript:` and `data:` URLs, and sliding-window rate limiter enforcement.
3. **Auth, RBAC & Session Revocation:** Verifies student registration, duplicate email rejection, login/session verification, password reset token invalidation + prior session revocation, and `student` vs `admin` RBAC boundary.
4. **Catalog Discovery:** Verifies keyword search, category filter, difficulty filter, and pagination counts.
5. **Learning Persistence & IDOR Protection:** Verifies course enrollment, lesson completion % calculation, bookmark toggle, personal note upsert, and confirms User B **cannot** delete User A's note.
6. **Practice & Project Lab:** Verifies deterministic MCQ + case-insensitive short-answer scoring, attempt history persistence, rejection of unsafe `javascript:` repo URLs, and valid milestone/repo submission storage.
7. **Admin CMS & Importer:** Verifies `draft` courses stay hidden publicly until transitioned to `published`, module/lesson authoring, deletion cascade, structured JSON import, and RFC-4180 CSV import error reporting.

## 3. Live Browser & Responsive QA Matrix
Verify the running local server (`http://localhost:3005`) across 4 viewports (`375px`, `768px`, `1024px`, `1440px`) covering:
- Public homepage, searchable `/courses` catalog, `/courses/[slug]` syllabus accordion
- Authentication (`/login` with student and admin roles)
- `/dashboard` progress & goals, `/learn/[courseSlug]/[lessonSlug]` Focus Mode + Mark Completed + Notes + Bookmark persistence across full page reload (`F5`)
- `/practice` quiz submission & feedback, `/projects` milestone save
- `/admin` role access control (`403` for student, full CMS & JSON/CSV import for admin)
- Zero React hydration/console errors and zero unintended horizontal scroll at `375px`
