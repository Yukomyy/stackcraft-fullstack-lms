# Database Architecture & Entity-Relationship Diagram (ERD)

## 1. Normalization & Integrity Rules
- All tables enforce `PRIMARY KEY`, `FOREIGN KEY ... ON DELETE CASCADE/RESTRICT`, `UNIQUE` constraints on slugs/composite keys, `CHECK` constraints on enums (`status`, `difficulty`, `question_type`), and ISO-8601 `created_at` / `updated_at` timestamps.
- `PRAGMA foreign_keys = ON` and `PRAGMA journal_mode = WAL` execute on every connection bootstrap.
- Every curriculum entity (`courses`, `lessons`, `source_references`) separates editorial lifecycle (`draft`, `review`, `published`, `archived`) and explicit provenance (`content_origin`, `verification_status`).

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    roles ||--o{ users : assigns
    users ||--o{ sessions : authenticates
    users ||--o{ password_reset_tokens : requests
    users ||--o{ course_enrollments : enrolls
    users ||--o{ lesson_progress : tracks
    users ||--o{ bookmarks : saves
    users ||--o{ notes : authors
    users ||--o{ quiz_attempts : submits
    users ||--o{ project_submissions : submits
    users ||--o{ learning_goals : sets
    users ||--o{ reading_history : logs
    users ||--o{ search_history : logs

    categories ||--o{ courses : categorizes
    courses ||--o{ course_tags : tagged_with
    tags ||--o{ course_tags : labels
    learning_paths ||--o{ learning_path_courses : sequences
    courses ||--o{ learning_path_courses : belongs_to
    courses ||--o{ modules : contains
    modules ||--o{ lessons : contains
    lessons ||--o{ lesson_resources : cites
    source_references ||--o{ lesson_resources : attributes
    courses ||--o{ course_enrollments : receives
    lessons ||--o{ lesson_progress : completed_by
    lessons ||--o{ bookmarks : bookmarked_by
    lessons ||--o{ notes : annotated_by
    courses ||--o{ quizzes : assesses
    quizzes ||--o{ questions : has
    questions ||--o{ answers : has
    quizzes ||--o{ quiz_attempts : recorded_in
    courses ||--o{ projects : includes
    projects ||--o{ project_submissions : receives
```

## 3. Core Tables Overview (24 Tables)
1. **`roles`** (`id`, `name` [`student`|`instructor`|`admin`], `description`)
2. **`users`** (`id`, `role_id`, `name`, `email` UNIQUE, `password_hash`, `bio`, `daily_goal_minutes`, `active_path_id`, `created_at`, `updated_at`)
3. **`sessions`** (`id`, `user_id`, `token_hash` UNIQUE, `expires_at`, `created_at`)
4. **`password_reset_tokens`** (`id`, `user_id`, `token_hash` UNIQUE, `expires_at`, `used_at`, `created_at`)
5. **`categories`** (`id`, `track_number`, `name`, `slug` UNIQUE, `description`, `icon`, `sort_order`)
6. **`tags`** (`id`, `name`, `slug` UNIQUE)
7. **`courses`** (`id`, `category_id`, `title`, `slug` UNIQUE, `summary`, `description`, `thumbnail_style`, `difficulty`, `estimated_minutes`, `prerequisites_json`, `outcomes_json`, `stack_json`, `final_project_summary`, `content_origin`, `status`, `created_by`, `created_at`, `updated_at`)
8. **`course_tags`** (`course_id`, `tag_id` — composite PK)
9. **`learning_paths`** (`id`, `title`, `slug` UNIQUE, `tagline`, `description`, `target_role`, `estimated_hours`, `difficulty`, `status`, `sort_order`)
10. **`learning_path_courses`** (`learning_path_id`, `course_id`, `sort_order` — composite PK)
11. **`modules`** (`id`, `course_id`, `title`, `description`, `sort_order`, `created_at`, `updated_at`)
12. **`lessons`** (`id`, `module_id`, `title`, `slug`, `summary`, `content_json`, `estimated_minutes`, `video_embed_url`, `is_preview`, `content_origin`, `sort_order`, `status`, `created_at`, `updated_at`)
13. **`source_references`** (`id`, `title`, `publisher`, `url` UNIQUE, `technology`, `content_category`, `license`, `access_type`, `allowed_usage`, `attribution`, `verification_status`, `date_accessed`, `created_at`)
14. **`lesson_resources`** (`id`, `lesson_id`, `source_reference_id`, `resource_type`, `title`, `resource_url`, `attribution`)
15. **`course_enrollments`** (`id`, `user_id`, `course_id`, `enrolled_at`, `last_accessed_at` — UNIQUE `user_id, course_id`)
16. **`lesson_progress`** (`id`, `user_id`, `lesson_id`, `course_id`, `completed`, `completed_at`, `updated_at` — UNIQUE `user_id, lesson_id`)
17. **`bookmarks`** (`id`, `user_id`, `lesson_id`, `course_id`, `created_at` — UNIQUE `user_id, lesson_id`)
18. **`notes`** (`id`, `user_id`, `lesson_id`, `course_id`, `content`, `updated_at`, `created_at` — UNIQUE `user_id, lesson_id`)
19. **`quizzes`** (`id`, `course_id`, `module_id`, `title`, `slug` UNIQUE, `description`, `difficulty`, `quiz_type` [`quiz`|`coding_exercise`], `starter_code`, `solution_code`, `evaluation_rubric_json`, `passing_score`, `status`)
20. **`questions`** (`id`, `quiz_id`, `question_type` [`mcq`|`short_answer`], `prompt`, `code_snippet`, `explanation`, `sort_order`)
21. **`answers`** (`id`, `question_id`, `answer_text`, `is_correct`, `sort_order`)
22. **`quiz_attempts`** (`id`, `user_id`, `quiz_id`, `score`, `max_score`, `passed`, `submitted_payload_json`, `feedback_json`, `created_at`)
23. **`projects`** (`id`, `course_id`, `title`, `slug` UNIQUE, `difficulty`, `problem_statement`, `requirements_json`, `architecture_notes`, `database_design_notes`, `milestones_json`, `expected_output`, `testing_guide`, `deployment_guide`, `portfolio_guide`, `stack_json`, `status`)
24. **`project_submissions`** (`id`, `user_id`, `project_id`, `repo_url`, `demo_url`, `completed_milestones_json`, `reflection_notes`, `status`, `submitted_at`, `updated_at` — UNIQUE `user_id, project_id`)
25. **`learning_goals`**, **`reading_history`**, **`search_history`** (personal productivity & telemetry tables scoped strictly per user).

## 4. PostgreSQL / MySQL Portability Notes
Every column uses ANSI-compatible types (`INTEGER`, `TEXT`, `BOOLEAN`-equivalent `INTEGER 0/1`, ISO timestamps). To migrate to PostgreSQL or MySQL in production, replace `INTEGER PRIMARY KEY AUTOINCREMENT` with `SERIAL`/`BIGSERIAL` (Postgres) or `BIGINT AUTO_INCREMENT` (MySQL) and swap the `node:sqlite` driver inside `src/lib/db.ts` without modifying domain routes or UI components.
