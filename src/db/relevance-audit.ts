export type RelevanceStatus =
  | "fresh_2025_2026"
  | "evergreen"
  | "concept_valid_with_updates";

export interface RelevanceAuditInfo {
  status: RelevanceStatus;
  badgeLabel: string;
  targetVersion: string;
  summary: string;
  updates2026: string[];
  modernAlternative?: {
    title: string;
    channel: string;
    year: string;
    url: string;
  };
}

const COURSE_AUDITS: Record<string, RelevanceAuditInfo> = {
  "fundamental-ilmu-komputer-web": {
    status: "evergreen",
    badgeLabel: "Evergreen 2026 · 100% Relevan",
    targetVersion: "HTTP/2 & HTTP/3, DNS, Big-O",
    summary:
      "Materi fondasi protokol web, status code HTTP, arsitektur browser, dan logika algoritma tidak usang — aman diikuti 100% dari video WPU & Programmer Zaman Now.",
    updates2026: [
      "HTTP/3 (QUIC) kini makin luas dipakai CDN modern, tetapi semantik Method (`GET/POST/PATCH/DELETE`), Header, dan Status Code (`200/401/403/404/500`) identik 100%.",
      "Gunakan `fetch()` modern dan DevTools Network tab untuk inspeksi request langsung.",
    ],
  },
  "html-semantik-modern-css-tailwind": {
    status: "concept_valid_with_updates",
    badgeLabel: "CSS Evergreen · Tailwind Sudah v4 (2026)",
    targetVersion: "HTML5, CSS Grid + Subgrid, Tailwind CSS v4",
    summary:
      "Video HTML Dasar, Flexbox, dan CSS Grid WPU masih 95%+ sama persis dipakai di 2026. Untuk Tailwind, video utama sudah memakai **Tailwind CSS v4** — abaikan langkah setup v3 (`tailwind.config.js`) bila menonton playlist lama.",
    updates2026: [
      "**CSS Grid & Layout modern (2025–2026):** Seluruh properti dasar WPU tetap berlaku, ditambah 3 fitur baru yang kini didukung semua browser: `subgrid`, Container Queries (`@container`), dan `:has()`.",
      "**Tailwind CSS v4:** File `tailwind.config.js` dan `@tailwind base/components/utilities` dihapus — ganti dengan `@import \"tailwindcss\";`, `@theme { ... }`, dan `@tailwindcss/postcss`.",
      "Utility class inti (`flex`, `grid`, `gap-4`, `p-6`, `rounded-xl`) tetap sama seperti di video WPU.",
    ],
    modernAlternative: {
      title: "Container Queries & Subgrid: Modern CSS Layouts Explained",
      channel: "Frontend House",
      year: "2026",
      url: "https://www.youtube.com/watch?v=mms3ctyl-hc",
    },
  },
  "javascript-modern-dom-async": {
    status: "evergreen",
    badgeLabel: "Evergreen 2026 · 95% Relevan",
    targetVersion: "ES2023+ · DOM API · Fetch · Async/Await",
    summary:
      "Fundamental JS, DOM manipulation, Promise, Async/Await, dan Fetch API di WPU & PZN tetap menjadi standar inti 2026.",
    updates2026: [
      "Jika video lama masih memakai `var`, selalu biasakan menulis `const` atau `let`.",
      "Lewati `XMLHttpRequest` / jQuery AJAX — langsung pakai `fetch()` + `async/await` + pengecekan `res.ok`.",
      "Gunakan metode immutable baru seperti `.toSorted()` atau spread `[...arr].sort()` agar tidak memutasi array asli.",
    ],
  },
  "typescript-praktis-fullstack": {
    status: "fresh_2025_2026",
    badgeLabel: "Terkini 2025–2026 · Sangat Relevan",
    targetVersion: "TypeScript 5.7+ Strict Mode",
    summary:
      "Type system, interface, union, generic, dan integrasi React TypeScript stabil dan sudah dilengkapi video rilis 2025–2026.",
    updates2026: [
      "Selalu aktifkan `\"strict\": true` di `tsconfig.json` dan hindari `any`.",
      "Di React 19 + TypeScript, `ref` kini cukup ditulis langsung sebagai prop biasa tanpa `forwardRef`.",
    ],
    modernAlternative: {
      title: "TypeScript Crash Course (2026 Refresh)",
      channel: "Traversy Media",
      year: "2026",
      url: "https://www.youtube.com/watch?v=NNS4a9_nY44",
    },
  },
  "frontend-react-nextjs-app-router": {
    status: "fresh_2025_2026",
    badgeLabel: "Diperbarui ke React 19 & Next.js 15/16",
    targetVersion: "React 19 · Next.js 15/16 App Router",
    summary:
      "Video konsep React WPU tetap sangat jernih untuk pemula, dan kini sudah dipadukan dengan video **React 19 (2025)** serta **Next.js 15/16 App Router** terbaru.",
    updates2026: [
      "**React 19:** `forwardRef` tidak dibutuhkan lagi (`ref` langsung jadi prop), `useFormState` berubah nama menjadi `useActionState`, plus hook baru `useOptimistic` & `use()`.",
      "**Setup React SPA:** Jangan pakai `create-react-app` (sudah dihentikan); gunakan **Vite** atau **Next.js**.",
      "**Next.js 15 & 16 App Router:** `params`, `searchParams`, `cookies()`, dan `headers()` wajib di-`await`; Turbopack menjadi default bundler di Next.js 16; caching kini eksplisit (tidak agresif otomatis).",
    ],
    modernAlternative: {
      title: "React JS 19 Full Course 2025 (2 Jam)",
      channel: "JavaScript Mastery",
      year: "2025",
      url: "https://www.youtube.com/watch?v=dCLhUialKPQ",
    },
  },
  "backend-nodejs-express-rest-api": {
    status: "concept_valid_with_updates",
    badgeLabel: "Diperbarui 2025–2026 · Catatan Express 5",
    targetVersion: "Node.js 22–26 LTS · Express 5",
    summary:
      "Arsitektur REST API, middleware, dan autentikasi tetap sama, dan lesson utama sudah diperbarui ke video Express 2025–2026 dengan catatan perubahan Express 5.",
    updates2026: [
      "**Express 5 (default di npm):** Error di dalam handler `async/await` kini otomatis diteruskan ke error middleware tanpa perlu `express-async-handler`.",
      "`req.query` sekarang bersifat read-only, `app.del()` dihapus (pakai `app.delete()`), dan `express.urlencoded()` default ke `extended: false`.",
      "Node.js 22+ sudah punya `fetch()`, `node:test`, dan `node:sqlite` bawaan tanpa perlu library tambahan.",
    ],
    modernAlternative: {
      title: "Type-Safe Express.js REST API + Prisma, TypeScript & Postgres",
      channel: "Alex Rusin",
      year: "2026",
      url: "https://www.youtube.com/watch?v=1EQ9RD8NonE",
    },
  },
  "backend-php8-laravel-fullstack": {
    status: "fresh_2025_2026",
    badgeLabel: "Relevan 2026 · Laravel 11/12/13 (PHP 8.3–8.5)",
    targetVersion: "PHP 8.3–8.5 · Laravel 12 & 13",
    summary:
      "Struktur ringkas Laravel 11 WPU diteruskan persis ke Laravel 12 (2025) & Laravel 13 (2026), dan kini sudah ditambahkan video **Laravel 12 Bahasa Indonesia (2025)**.",
    updates2026: [
      "Struktur folder ramping sejak Laravel 11 tetap dipakai sama persis di Laravel 12 dan Laravel 13.",
      "**Laravel 13 (Maret 2026):** Memerlukan PHP 8.3–8.5, mendukung PHP Attributes opsional pada Model/Controller, Laravel AI SDK resmi, dan dukungan Passkey via Fortify.",
      "Prinsip FormRequest Validation, Eager Loading (`with()`/`withCount()`), dan Policies tetap identik 100%.",
    ],
    modernAlternative: {
      title: "Tutorial Laravel 12 Dasar Untuk Pemula (5 Jam 45 Menit)",
      channel: "Kenapa Coding",
      year: "2025",
      url: "https://www.youtube.com/watch?v=bvTbiPm1Wws",
    },
  },
  "database-engineering-sql-postgresql": {
    status: "evergreen",
    badgeLabel: "Evergreen 2026 · 100% Relevan",
    targetVersion: "PostgreSQL 17/18 · SQLite · MySQL 8.4",
    summary:
      "Pemodelan ERD, normalisasi 3NF, SQL Joins, B-Tree Index, `EXPLAIN`, dan transaksi ACID adalah ilmu abadi — seluruh video PZN & freeCodeCamp tetap 100% akurat.",
    updates2026: [
      "Semua query `JOIN`, `GROUP BY`, `CTE`, dan `Window Functions` berjalan persis sama dan bisa langsung diuji di SQL Sandbox di bawah.",
      "Untuk aplikasi AI/RAG modern, PostgreSQL kini juga sering dipasangi ekstensi `pgvector` untuk pencarian vektor.",
    ],
  },
  "software-engineering-git-clean-code-testing": {
    status: "evergreen",
    badgeLabel: "Evergreen 2026 · 95% Relevan",
    targetVersion: "Git 2.45+ · Node Test / Vitest · Playwright",
    summary:
      "Branching Git, Pull Request, Clean Code, dan prinsip penulisan automated test tetap 100% berlaku.",
    updates2026: [
      "Branch default GitHub sekarang memakai `main` (di video lama WPU masih terlihat `master` — fungsinya identik).",
      "Di ekosistem JS modern, selain Jest kini sangat populer memakai `node:test` bawaan Node atau Vitest + Playwright untuk E2E.",
    ],
  },
  "devops-linux-docker-nginx-security": {
    status: "evergreen",
    badgeLabel: "Evergreen 2026 · 95% Relevan",
    targetVersion: "Linux · Docker Compose v2 · NGINX · OWASP",
    summary:
      "Fundamental Linux CLI, SSH key, Dockerfile multi-stage, NGINX Reverse Proxy, CI/CD, dan OWASP Top 10 sangat stabil.",
    updates2026: [
      "Gunakan perintah `docker compose up` (spasi, v2 bawaan Docker CLI) menggantikan `docker-compose` (strip, v1 lama).",
      "Di `docker-compose.yml` terbaru, baris `version: '3.8'` di paling atas sudah tidak perlu ditulis lagi.",
    ],
  },
  "ui-ux-design-system-figma-handoff": {
    status: "fresh_2025_2026",
    badgeLabel: "Terkini 2025–2026 · Figma Variables",
    targetVersion: "Figma Auto-Layout & Variables · WCAG 2.2 AA",
    summary:
      "Video Figma yang dipasang sudah rilisan 2025–2026 — fokus pada Auto-Layout, Design Variables/Tokens, dan WCAG 2.2 AA.",
    updates2026: [
      "Gunakan Figma Variables untuk warna & spasi agar langsung selaras dengan CSS custom properties (`:root`) di Tailwind v4.",
      "Terapkan WCAG 2.2 AA: kontras teks minimal 4.5:1, fokus keyboard tidak tertutup sticky header (`scroll-padding-top`), dan `prefers-reduced-motion`.",
    ],
  },
  "data-engineering-analytics-python-sql": {
    status: "evergreen",
    badgeLabel: "Evergreen 2026 · 95% Relevan",
    targetVersion: "Python 3.11–3.13 · SQL Window Functions · ETL",
    summary:
      "Python dasar, pengolahan data CSV/JSON, SQL CTE & Window Functions, dan prinsip ETL idempoten tetap relevan 100%.",
    updates2026: [
      "Di ekosistem Python 2025–2026, tool `uv` makin populer untuk manajemen virtual environment cepat selain `pip`/`venv`, sementara sintaks Python & SQL-nya identik.",
    ],
  },
  "ai-assisted-development-rag-apps": {
    status: "fresh_2025_2026",
    badgeLabel: "Rilisan 2025–2026 · Cek Docs SDK",
    targetVersion: "AI Coding Agents · MCP · Production RAG (2026)",
    summary:
      "Video AI Agent (PZN) dan RAG/MCP (freeCodeCamp) sudah rilisan terbaru, namun API/SDK AI berubah cepat setiap beberapa bulan.",
    updates2026: [
      "Pegang kuat arsitektur inti yang awet: chunking ber-overlap, hybrid retrieval (keyword + vector), grounded prompt bersitasi, backend proxy, dan golden eval set.",
      "Saat menulis kode integrasi provider (Gemini/OpenAI/Anthropic/LangChain), selalu cek versi SDK terbaru di dokumentasi resmi sebelum install.",
    ],
  },
  "capstone-fullstack-production": {
    status: "fresh_2025_2026",
    badgeLabel: "Diperbarui 2025–2026 · Next.js 15/16",
    targetVersion: "Fullstack Production & Portfolio (2026)",
    summary:
      "Strategi Vertical Slice (1–4 jam/hari) dan walkthrough proyek Next.js 15/16 + deployment modern sudah selaras dengan standar portofolio 2026.",
    updates2026: [
      "Sertakan diagram arsitektur, ERD, langkah setup lokal <= 3 perintah, dan hasil tes otomatis di README GitHub.",
      "Selalu uji persistensi database lewat reload penuh (`F5`) dan layout HP `375px` sebelum mempublikasikan demo.",
    ],
    modernAlternative: {
      title: "Next.js 16 Full Course | Build & Deploy Production Full-Stack App",
      channel: "JavaScript Mastery",
      year: "2026",
      url: "https://www.youtube.com/watch?v=I1V9YWqRIeI",
    },
  },
};

export function getCourseRelevanceAudit(courseSlug: string): RelevanceAuditInfo {
  return (
    COURSE_AUDITS[courseSlug] ?? {
      status: "evergreen",
      badgeLabel: "Terkurasi 2026",
      targetVersion: "Standar Web 2026",
      summary: "Materi konsep inti relevan untuk praktik pengembangan web modern.",
      updates2026: [],
    }
  );
}
