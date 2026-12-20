# Content Rights, Licensing, and Attribution Policy

## 1. Core Integrity Principle
**StackCraft LMS** is an independent educational platform. It does **not** copy paid videos, proprietary syllabus text, logos, branding, or private course materials from `kelasfullstack.id` or any other commercial platform.

## 2. Content Classification System (Stored in Database)
Every lesson and external resource in StackCraft carries explicit provenance metadata (`content_origin` and `source_references.verification_status`):

1. **`verified_official_doc`** — Canonical official technical documentation linked directly for deeper study (e.g., MDN, React Docs, Next.js Docs, PostgreSQL Docs, Laravel Docs, OWASP).
2. **`open_educational_resource`** — Publicly accessible OER platforms (e.g., web.dev, freeCodeCamp, The Odin Project) referenced via attribution links in compliance with their respective Creative Commons or BSD licenses.
3. **`ai_original_needs_review`** — Original Indonesian instructional explanations, code examples, exercises, and quizzes authored for StackCraft LMS. Clearly tagged in both the Lesson Viewer and Admin CMS so instructors/learners can review and refine technical accuracy.
4. **`inaccessible_or_unverified`** — External items found during research that could not be verified (e.g., the broken/private KelasFullstack Notion 2025 update page). Never fabricated or imported into the catalog.

## 3. License Compliance Rules
- **Permissive (`MIT`, `Apache 2.0`, `BSD`, `Public Domain`, `CC0`, `CC BY 3.0/4.0`):** Safe to link, reference, and cite with standard publisher attribution.
- **ShareAlike (`CC BY-SA`):** Used as verified external reading references; StackCraft's Indonesian lesson prose is authored originally rather than copy-pasted, keeping licensing clean while crediting Mozilla Contributors / Express / OWASP.
- **Non-Commercial / Restricted Redistribution (`CC BY-NC-SA`, `roadmap.sh`, `Laravel Docs`):** Strictly **link-only** references. Zero verbatim copying of prose, exercises, or diagrams.
- **No Fake Videos:** Lessons without a verified publicly embeddable video display a clean structured interactive reading + code walkthrough view rather than fake video players or broken dummy embeds.

## 4. Admin Editorial Workflow
All new courses, lessons, and source links entered through `/admin` follow a 4-stage lifecycle:
`draft` → `review` → `published` → `archived`
ensuring external citations are validated before appearing in the public student catalog.
