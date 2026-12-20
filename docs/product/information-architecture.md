# Feature Inventory, User Flows & Information Architecture

## 1. Site Map / Information Architecture
```text
/                                  Public Homepage (Hero, Learning Paths, Featured Courses, Methodology)
├── /courses                       Full Course Catalog (Search, Category, Tech, Difficulty, Duration, Sort, Pagination)
│   └── /courses/[slug]            Course Detail (Overview, Outcomes, Prerequisites, Accordion Syllabus, Resources, Enroll)
├── /learning-paths                Structured Career Roadmaps (4 Pathways)
│   └── /learning-paths/[slug]     Path Detail (Ordered Course Sequence + Progress)
├── /categories                    All 13 Curriculum Tracks Overview
├── /resources                     Verified Open Educational Resources, Official Docs & License Registry
├── /about                         Platform Philosophy, Attribution Policy & Study Rhythm Guide (1–4h/day)
├── /login | /register | /forgot-password   Authentication & Password Reset
├── /dashboard                     Student Learning Hub (Protected: Authenticated)
├── /learn/[courseSlug]/[lessonSlug]        Learning Player / Focus Workspace (Protected or Preview)
├── /practice                      Quizzes & Coding Challenges + Submission History
├── /projects                      Project-Based Learning Lab + Submissions
└── /admin                         Admin & Instructor CMS + JSON/CSV Importer (Protected: Admin/Instructor)
```

## 2. Core User Flows

### Flow A: Course Discovery → Enrollment → Learning
1. Learner visits `/courses`, filters by Category (`Frontend Development`) or Technology (`TypeScript`) or searches keyword.
2. Opens `/courses/[slug]`, inspects prerequisites, outcomes, syllabus accordion, and verified source attributions.
3. Clicks **Mulai Belajar / Daftar Kursus** → if unauthenticated, prompted to `/login` (with redirect back); if authenticated, creates row in `course_enrollments` and navigates into `/learn/[courseSlug]/[firstLessonSlug]`.
4. Inside Learning Workspace, reads lesson, toggles **Focus Mode**, writes personal notes (auto/manual saved to `notes`), bookmarks lesson (`bookmarks`), marks lesson completed (`lesson_progress`), and advances via **Lesson Berikutnya**.

### Flow B: Practice & Project Validation
1. Learner opens `/practice`, selects a course quiz or coding challenge.
2. Submits answers → server grades MCQ & short-answer deterministically, stores attempt in `quiz_attempts`, and displays score + per-question explanation.
3. Learner opens `/projects`, checks off project milestones, and submits repository/demo URL + reflection notes to `project_submissions`.

### Flow C: Admin Content Publishing & Bulk Import
1. Admin/Instructor signs in and opens `/admin`.
2. Creates/edits a Course, Module, Lesson, Quiz, or Source Reference directly via forms (zero code edits required) with status `draft` → `review` → `published` → `archived`.
3. Or uploads/pastes structured JSON/CSV in the **Content Importer** tab, validates schema and source attributions, and commits new curriculum entities transactionally into SQLite.
