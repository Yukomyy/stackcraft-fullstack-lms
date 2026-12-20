# Roadmap & Known Limitations — StackCraft LMS

## 1. Known Limitations (Honest Disclosure)
1. **Content Origin Status:** The 50 initial Indonesian lessons across 14 courses are authored originally as structured 12-section study materials tagged `ai_original_needs_review` with verified official documentation citations. Human instructor review and ongoing refinement are encouraged via `/admin`.
2. **Code Runner Sandbox:** To comply with strict security rules (never running arbitrary untrusted user code directly on the application server), `/practice` coding exercises currently operate in **Code Review + Rubric Self-Assessment** mode with model solution comparison. Adding a real WebAssembly / isolated microVM / container code runner is planned for Phase 2.
3. **Password Reset Delivery:** Local self-hosted mode has no external SMTP provider configured; requesting a reset in non-production (`NODE_ENV !== "production"`) displays the generated 30-minute dev token on screen for verification. Production deployments should wire an SMTP/transactional email provider (Resend/Postmark/SES) inside `/api/auth/reset-password`.
4. **Single-Node SQLite & Rate Limiter:** Native `node:sqlite` (WAL mode) and in-memory rate limiting work excellently for self-hosted / single-VPS LMS deployments. Multi-instance cloud scaling should migrate the DB adapter to PostgreSQL and rate limiting to Redis.
5. **Reference Notion Log Unavailable:** During Phase 1 reverse engineering, the external `kelasfullstack.id` Notion 2025 update link returned "page couldn't be found / no access" and was documented honestly as unavailable rather than fabricated.

## 2. Future Development Roadmap
- **v1.1 (Self-Study Boost):** Study streak calendar, daily 1–4 hour Pomodoro focus timer integrated into `/learn`, and Markdown export of personal notes.
- **v1.2 (Isolated Sandbox):** Client-side WebAssembly JS/TS/SQL playground (e.g., WebContainers / PGlite) for interactive in-browser code execution without server execution risk.
- **v1.3 (Curriculum Expansion):** Add deeper Vue 3 / Nuxt, Go, and Kubernetes modules directly through the existing `/admin` CMS & JSON/CSV importer without code changes.
- **v1.4 (Production Scale):** Optional PostgreSQL + Drizzle/Prisma adapter, SMTP password reset emails, and automated Playwright E2E CI pipeline.
