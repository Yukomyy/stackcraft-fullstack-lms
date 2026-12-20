# Phase 1 — Website Reverse Engineering Analysis (`kelasfullstack.id`)

- **Primary Reference:** `https://www.kelasfullstack.id/courses`
- **Website Reference:** `https://www.kelasfullstack.id/`
- **Audit Date:** 2026-12-20
- **Audit Scope:** Strictly publicly accessible pages, public client-side metadata, and responsive viewports. No login, registration, paywall bypass, or checkout endpoints were executed.

---

## 1. Website Overview & Product Positioning
`kelasfullstack.id` (operated by CodePolitan) positions itself as an Indonesian all-in-one Fullstack Web Development video course bundle ("Belajar Fullstack Web Development dalam Satu Tempat") aimed at beginners to job-ready developers. Its public value proposition emphasizes:
- Access to **104 publicly listed courses across 12 sequential categories** (`Pengenalan Pemrograman` through `Bonus Spesial`).
- Four selectable career specialization paths surfaced in the homepage FAQ:
  1. Frontend ReactJS – NextJS
  2. Frontend VueJS – NuxtJS
  3. Backend NodeJS – ExpressJS
  4. Backend PHP – Laravel
- Subscription tiers (`1`, `3`, `12` months) redirecting to external `pay.codepolitan.com` checkout, while actual logged-in learning occurs externally at `codepolitan.com/dashboard/learn/roadmaps/menjadi-fullstack-web-developer`.

---

## 2. Information Architecture & Navigation Structure

### Top Navigation Bar (Desktop `>=1280px`; collapses to Vaul drawer on Mobile `375px` and Tablet `768px`)
- **Primary links:** `Lihat Program` (`/courses`), `Konsultasi` (`/forum`), `Latihan NEW` (`/exercises`), `Testimoni` (`/testimoni`), `Blog` (`/blog`), `Media` (`/media`).
- **`Member` dropdown:** `Lulusan` (`/alumni`), `Karya Member` (`/showcase`), `Magang` (`/internship`), `Lorong Belajar` (`/activity`), `Resources NEW` (`/resources`).
- **Conversion / Auth entry points:**
  - `Login Member` → external CodePolitan login (`https://www.codepolitan.com/login?callback=...`).
  - `Gabung Program` → anchor `/#invest` (pricing section).

### Footer & Supporting Public Pages
- Brand links (`Codepolitan`, Email, WhatsApp, Instagram + floating WhatsApp button).
- Standalone routes: `/kelas-satuan` (4 standalone courses), `/comparison` (platform comparison), `/resources` (free starter code + tool recommendations: VS Code, XAMPP, Font Awesome, Postman, Git, Netlify, DBeaver), and Terms Google Doc.

---

## 3. Course Discovery & Learning Experience Analysis

### Catalog (`/courses`)
- Renders **all 12 categories and 104 courses** on a single vertical page where each category is a **horizontal scrolling carousel track** (no multi-row catalog grid).
- **Zero filtering or search controls:** No keyword search bar, no category filter, no tech stack filter, no difficulty filter, no duration filter, no sorting, and no pagination.
- **Card metadata:** Course thumbnail, title, module count, and duration (hours). Note: at least 2 courses in Back End Basic - JS show `0 Modul · 0 Jam` (placeholder/upcoming entries).

### Course Detail (`/courses/<slug>`)
- Clicking a course card updates the URL via `history.pushState` (0 additional network requests) and renders a centered **Radix `alertdialog` modal**.
- Modal contents: Cover image, yellow `Gabung Member` CTA linking to `/#invest`, title, description, rating + review count, difficulty level, module count, duration, instructor avatar/bio, and a collapsible **`Daftar Materi`** accordion listing non-clickable lesson titles with `MM:SS` durations.
- **No free lesson preview or interactive learning workspace** is available publicly on `kelasfullstack.id`; learning happens after login on `codepolitan.com`.

### Public Update Document
- The button **"Lihat Update Materi"** links to `https://codepolitan.notion.site/Update-Materi-KelasFullstack-2025-22c944ea682e80aba1cdc978550d981b`.
- **Verification result:** Inaccessible / Private or Deleted ("This page couldn't be found — You may not have access, or it might have been deleted or moved").

---

## 4. Visual Design & UX Observations
- **Theme:** High-contrast dark marketing layout (`#030205` background, `#1c1925` cards, `#2d2937` secondary surfaces, `#ffcc31` accent yellow, `#ffffff` foreground, `#6c6c6c` muted text).
- **Typography:** Single display-heavy sans font (`Kanit`) applied across body and headings—distinctive for marketing headlines, but less readable for dense long-form technical reading and code-heavy documentation.
- **Responsive behavior verified:**
  - `375×812` (mobile): Hamburger Vaul drawer, ~1.2 horizontal cards (`256×316px`) per track.
  - `768×1024` (tablet): Still uses hamburger drawer (desktop navbar only activates at `xl >= 1280px`), ~3 horizontal cards (`222×298px`) per track.
  - `1440×900` (desktop): Horizontal navbar + 4 cards visible (`294×314px`) per horizontal track.
- **Observed UX/Accessibility defects on reference site (to avoid in our build):**
  - Radix `AlertDialogContent` missing `AlertDialogTitle` console error.
  - Unescaped `&amp;` HTML entity in instructor bio (`Founder &amp; Mentor IDStack`).
  - Hero `Gabung Program` button on `/courses` failed to navigate when clicked.
  - Horizontal-only carousels make scanning 23+ courses in `Front End Intermediate` tedious.
  - Several deprecated/legacy courses (`SASS [Deprecated]`, `Directory Listing [Deprecated]`, `jQuery`, `Bootstrap 4`, `Vue 2`, `PHP 7`, `CodeIgniter 3`) are mixed inline with modern courses without clear modernization tags or filters.

---

## 5. Technical Observations
- **Frontend stack:** Astro `v6.3.7` with hydrated React islands (`astro-island`, `client:load`), Tailwind CSS v4 (`oklch` theme tokens), shadcn/ui + Radix UI, Vaul drawer, Sonner toasts, Lucide React, behind Cloudflare caching.
- **Public data source:** `GET https://api.codepolitan.com/v1/roadmap/menjadi-fullstack-web-developer` (`HTTP 200`, CORS-restricted body in cross-origin capture).
- **Crawl & SEO audit:**
  - `/robots.txt`: `HTTP 200` (`User-agent: *` / `Disallow:` — allows all, no `Sitemap:` directive).
  - `/sitemap.xml`: `HTTP 404` (custom Astro 404 page).
  - Missing JSON-LD structured data (`0` `application/ld+json` blocks).
  - Canonical tag on `/courses/` incorrectly points to root (`https://www.kelasfullstack.id`), `og:url` is empty, and `<meta name="keywords">` still contains leftover `"cybersecurity, ethical hacking, codepolitan"`.

---

## 6. Missing / Inaccessible Information (Honest Boundary)
- Actual video streams, lesson transcripts, quizzes, member dashboard, certificate engine, and forum discussions reside behind paid authentication on `codepolitan.com` and were **not accessed**.
- The Notion 2025 material update sheet is **inaccessible / unavailable**.
- Internal syllabus text for all 104 courses beyond the public catalog cards and sampled detail modals was not scraped or copied.

---

## 7. Features to Reproduce Independently & Opportunities for Improvement

| Capability | Reference (`kelasfullstack.id`) | Independent Platform (**StackCraft LMS**) Upgrade |
|---|---|---|
| Course Discovery | Horizontal carousels, no search/filters | Full searchable, filterable grid/catalog (keyword, category, tech stack, difficulty, duration, sort, pagination) |
| Course Detail | Modal overlay, gated syllabus | Dedicated `/courses/[slug]` page with outcomes, prerequisites, stack tags, syllabus accordion, resources, final project, and real enrollment |
| Learning Workspace | External paid platform (`codepolitan.com`) | Built-in `/learn/[courseSlug]/[lessonSlug]` workspace with Focus Mode, structured reading/code lessons, completion tracking, notes, and bookmarks |
| Curriculum Modernization | Mixes legacy (jQuery, PHP 7, CI3) & misses TypeScript/PostgreSQL | Clean 13-track modern Fullstack curriculum (CS, HTML/CSS, JS, TypeScript, React/Next.js, PHP/Laravel & Node/Express, SQL/PostgreSQL, Software Eng, DevOps, UI/UX, Data, AI Dev, Projects) |
| Practice & Projects | Separate basic exercises link | Integrated `/practice` (MCQ quizzes, short-answer checks, code challenges with submission history) + `/projects` milestone lab |
| Content Management | Hardcoded external API feed | Built-in `/admin` CMS + SQL database + JSON/CSV import + Draft/Review/Publish/Archive workflow + Source Attribution Registry |
| SEO & Accessibility | Missing sitemap, JSON-LD, dialog title | Semantic HTML, proper headings, WCAG AA contrast, keyboard navigation, `prefers-reduced-motion`, clean metadata |
