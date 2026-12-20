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
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · 100% Relevan",
    targetVersion: "HTTP/2 & HTTP/3, DNS, Browser Pipeline, Big-O",
    summary:
      "Semua 4 lesson sudah memakai video **rilis 2025–2026** (Hello World, Future Coding Stars, Sajjaad Khader, freeCodeCamp). Playlist klasik PZN & WPU Bahasa Indonesia tetap tersedia di bawah sebagai pendamping.",
    updates2026: [
      "HTTP/3 (QUIC) kini makin luas dipakai CDN modern, sementara semantik Method (`GET/POST/PATCH/DELETE`), Header, dan Status Code (`200/401/403/404/500`) identik 100%.",
      "Gunakan `fetch()` modern dan DevTools Network tab untuk inspeksi request langsung.",
    ],
  },
  "html-semantik-modern-css-tailwind": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Tailwind v4",
    targetVersion: "HTML5, CSS Grid + Subgrid, Tailwind CSS v4",
    summary:
      "Semua 4 lesson memakai video **rilis 2025–2026** (Coder Coder 2026, freeCodeCamp 2025, WPU Tailwind 4.0, JavaScript Mastery Tailwind v4 2026).",
    updates2026: [
      "**CSS Layout modern (2025–2026):** Selain Flexbox & Grid dasar, semua browser modern kini mendukung `subgrid`, Container Queries (`@container`), dan `:has()`.",
      "**Tailwind CSS v4:** File `tailwind.config.js` dan `@tailwind base/components/utilities` dihapus — gunakan `@import \"tailwindcss\";`, `@theme { ... }`, dan `@tailwindcss/postcss`.",
      "Utility class inti (`flex`, `grid`, `gap-4`, `p-6`, `rounded-xl`) tetap sama seperti sebelumnya.",
    ],
    modernAlternative: {
      title: "Container Queries & Subgrid: Modern CSS Layouts Explained",
      channel: "Frontend House",
      year: "2026",
      url: "https://www.youtube.com/watch?v=mms3ctyl-hc",
    },
  },
  "javascript-modern-dom-async": {
    status: "fresh_2025_2026",
    badgeLabel: "100% Video Rilis 2026",
    targetVersion: "ES2024+ · DOM API · Event Loop · Fetch",
    summary:
      "Keempat lesson sudah di-upgrade ke video **rilis 2026** (Frontend to AI, RStudios Inc., freeCodeCamp Event Loop 2026, Future Coding Stars Fetch API 2026).",
    updates2026: [
      "Biasakan selalu menulis `const` atau `let` (hindari `var`) dan langsung gunakan `fetch()` + `async/await` + pengecekan `res.ok`.",
      "Gunakan metode immutable modern seperti `.toSorted()` atau spread `[...arr].sort()` agar tidak memutasi array asli.",
    ],
    modernAlternative: {
      title: "Learn All the JavaScript Basics in 20 Minutes",
      channel: "Coding2GO",
      year: "2026",
      url: "https://www.youtube.com/watch?v=xKOyDDuQSVY",
    },
  },
  "typescript-praktis-fullstack": {
    status: "fresh_2025_2026",
    badgeLabel: "100% Video Rilis 2026",
    targetVersion: "TypeScript 5.7+ Strict Mode & React 19",
    summary:
      "Semua 3 lesson memakai video **rilis 2026** (Traversy Media 2026, Future Coding Stars Generics 2026, freeCodeCamp TypeScript in React 2026).",
    updates2026: [
      "Selalu aktifkan `\"strict\": true` di `tsconfig.json` dan hindari `any`.",
      "Di React 19 + TypeScript, `ref` kini cukup ditulis langsung sebagai prop biasa tanpa `forwardRef`.",
    ],
    modernAlternative: {
      title: "TypeScript Full Course 4.5 Jam (Boot.dev / Web Dev Simplified)",
      channel: "Boot.dev",
      year: "2025",
      url: "https://www.youtube.com/watch?v=K01hLNDdqg4",
    },
  },
  "frontend-react-nextjs-app-router": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · React 19 & Next.js 15/16",
    targetVersion: "React 19 · Next.js 15/16 App Router",
    summary:
      "Semua 4 lesson memakai video **rilis 2025–2026** (JavaScript Mastery React 19, Codevolution React 19, ByteGrad Next.js Tutorial 2026 & Next.js 15 Auth).",
    updates2026: [
      "**React 19:** `forwardRef` tidak dibutuhkan lagi (`ref` langsung jadi prop), `useFormState` berubah nama menjadi `useActionState`, plus hook baru `useOptimistic` & `use()`.",
      "**Setup React SPA:** Jangan pakai `create-react-app` (sudah dihentikan); gunakan **Vite** atau **Next.js**.",
      "**Next.js 15 & 16 App Router:** `params`, `searchParams`, `cookies()`, dan `headers()` wajib di-`await`; Turbopack menjadi default bundler di Next.js 16; caching kini eksplisit.",
    ],
    modernAlternative: {
      title: "Next.js 16 Full Course | Build & Deploy Production App (4 Jam)",
      channel: "JavaScript Mastery",
      year: "2025",
      url: "https://www.youtube.com/watch?v=I1V9YWqRIeI",
    },
  },
  "backend-nodejs-express-rest-api": {
    status: "concept_valid_with_updates",
    badgeLabel: "Video Rilis 2025–2026 · Catatan Express 5",
    targetVersion: "Node.js 22–26 LTS · Express 5",
    summary:
      "Semua 4 lesson sudah memakai video **rilis 2025–2026** termasuk Best Practice Logging Management **Programmer Zaman Now (Jul 2026)**, Express Full Course 2025, Node Security 2026, dan Type-Safe Express+TS+Postgres 2026.",
    updates2026: [
      "**Express 5 (default di npm):** Error di dalam handler `async/await` kini otomatis diteruskan ke error middleware tanpa perlu `express-async-handler`.",
      "`req.query` sekarang bersifat read-only, `app.del()` dihapus (pakai `app.delete()`), dan `express.urlencoded()` default ke `extended: false`.",
      "Node.js 22+ sudah punya `fetch()`, `node:test`, dan `node:sqlite` bawaan tanpa perlu library tambahan.",
    ],
    modernAlternative: {
      title: "Node.js Background Jobs with BullMQ & Postgres",
      channel: "Alex Rusin",
      year: "2026",
      url: "https://www.youtube.com/watch?v=kxgO32H0jmc",
    },
  },
  "backend-php8-laravel-fullstack": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Laravel 12/13",
    targetVersion: "PHP 8.3–8.5 · Laravel 12 & 13",
    summary:
      "Semua 4 lesson sudah memakai video **rilis 2025–2026** (The Codeholic PHP 2025, **Kenapa Coding Laravel 12 Indo 2025**, Code With Dary Eloquent 2026, Laravel Official Bootcamp 2025).",
    updates2026: [
      "Struktur folder ramping sejak Laravel 11 tetap dipakai sama persis di Laravel 12 dan Laravel 13.",
      "**Laravel 13 (Maret 2026):** Memerlukan PHP 8.3–8.5, mendukung PHP Attributes opsional pada Model/Controller, Laravel AI SDK resmi, dan dukungan Passkey via Fortify.",
      "Prinsip FormRequest Validation, Eager Loading (`with()`/`withCount()`), dan Policies tetap identik 100%.",
    ],
    modernAlternative: {
      title: "PHP OOP Explained in 26 Minutes",
      channel: "TayyabBits",
      year: "2026",
      url: "https://www.youtube.com/watch?v=UNjPsyylxfk",
    },
  },
  "database-engineering-sql-postgresql": {
    status: "fresh_2025_2026",
    badgeLabel: "100% Video Rilis 2026 · PostgreSQL & Redis",
    targetVersion: "PostgreSQL 17/18 · SQLite · Redis 8",
    summary:
      "Keempat lesson sudah di-upgrade ke video **rilis 2026**, termasuk **SVAN Indexing & EXPLAIN ANALYZE (Nov 2026, Indo)**, **Programmer Zaman Now Caching Redis (Apr 2026, Indo)**, freeCodeCamp DB Design (Jan 2026), dan PostgreSQL 2026.",
    updates2026: [
      "Semua query `JOIN`, `GROUP BY`, `CTE`, dan `Window Functions` berjalan persis sama dan bisa langsung diuji di SQL Sandbox di bawah.",
      "Untuk aplikasi AI/RAG modern, PostgreSQL kini juga sering dipasangi ekstensi `pgvector` untuk pencarian vektor.",
    ],
    modernAlternative: {
      title: "PostgreSQL Tutorial for Beginners (1.5 Jam · Des 2026)",
      channel: "Caleb Curry",
      year: "2026",
      url: "https://www.youtube.com/watch?v=l1X9_4NsnyI",
    },
  },
  "software-engineering-git-clean-code-testing": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Playwright & SOLID",
    targetVersion: "Git 2.45+ · Node Test / Vitest · Playwright",
    summary:
      "Semua 3 lesson sudah memakai video **rilis 2025–2026** (freeCodeCamp Git & GitHub [2026], Neural Download SOLID 2026, freeCodeCamp Playwright E2E Testing 2026).",
    updates2026: [
      "Branch default GitHub memakai `main` (bukan `master`).",
      "Di ekosistem JS modern, selain Jest kini sangat populer memakai `node:test` bawaan Node atau Vitest + Playwright untuk E2E.",
    ],
    modernAlternative: {
      title: "Tutorial GIT & GitHub Untuk Pemula (Bahasa Indonesia)",
      channel: "HyELqi",
      year: "2026",
      url: "https://www.youtube.com/watch?v=xQRR1OUg8tM",
    },
  },
  "devops-linux-docker-nginx-security": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Docker & OWASP",
    targetVersion: "Linux · Docker Compose v2 · GitHub Actions · OWASP",
    summary:
      "Keempat lesson sudah di-upgrade ke video **rilis 2025–2026**: **Kelas Terbuka Setup VPS & SSH (2025, Indo)**, freeCodeCamp Docker DevOps (Jun 2026), Traversy Media CI/CD (Okt 2026), dan OWASP Top 10 Full Course (Agu 2026).",
    updates2026: [
      "Gunakan perintah `docker compose up` (spasi, v2 bawaan Docker CLI) menggantikan `docker-compose` (strip, v1 lama).",
      "Di `docker-compose.yml` terbaru, baris `version: '3.8'` di paling atas sudah tidak perlu ditulis lagi.",
    ],
    modernAlternative: {
      title: "Learn Linux on the Command Line (8-Hour Hands-On Course)",
      channel: "Mischa van den Burg",
      year: "2026",
      url: "https://www.youtube.com/watch?v=t8ImptcC0zk",
    },
  },
  "ui-ux-design-system-figma-handoff": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Figma Variables",
    targetVersion: "Figma Era AI · Auto-Layout & Variables · WCAG 2.2 AA",
    summary:
      "Semua 3 lesson memakai video **rilis 2025–2026** termasuk **UX Orbit Design Belajar Figma 2026 Era AI (Nov 2026, Indo)** dan Codex Community Figma 2026.",
    updates2026: [
      "Gunakan Figma Variables untuk warna & spasi agar langsung selaras dengan CSS custom properties (`:root`) di Tailwind v4.",
      "Terapkan WCAG 2.2 AA: kontras teks minimal 4.5:1, fokus keyboard tidak tertutup sticky header (`scroll-padding-top`), dan `prefers-reduced-motion`.",
    ],
  },
  "data-engineering-analytics-python-sql": {
    status: "fresh_2025_2026",
    badgeLabel: "100% Video Rilis 2026 · Python ETL & SQL",
    targetVersion: "Python 3.12+ · PostgreSQL Window Functions · ETL",
    summary:
      "Ketiga lesson sudah di-upgrade ke video **rilis 2026** (Alex The Analyst Window Functions 2026, Data Network End-to-End Python & Postgres ETL 2026, Boot.dev & Alex The Analyst 2026).",
    updates2026: [
      "Di ekosistem Python 2025–2026, tool `uv` makin populer untuk manajemen virtual environment cepat selain `pip`/`venv`, sementara sintaks Python & SQL-nya identik.",
    ],
  },
  "ai-assisted-development-rag-apps": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Cek Docs SDK",
    targetVersion: "AI Coding Agents · MCP · Production RAG (2026)",
    summary:
      "Semua 3 lesson memakai video **rilis 2025–2026** (Programmer Zaman Now AI Agent Indo, freeCodeCamp RAG Next.js & MCP Crash Course), namun SDK provider AI berubah cepat.",
    updates2026: [
      "Pegang kuat arsitektur inti yang awet: chunking ber-overlap, hybrid retrieval (keyword + vector), grounded prompt bersitasi, backend proxy, dan golden eval set.",
      "Saat menulis kode integrasi provider (Gemini/OpenAI/Anthropic/LangChain), selalu cek versi SDK terbaru di dokumentasi resmi sebelum install.",
    ],
  },
  "capstone-fullstack-production": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Next.js 16 & Deploy",
    targetVersion: "Next.js 16 Fullstack Production & Automation (2026)",
    summary:
      "Ketiga lesson sudah di-upgrade ke video **rilis 2025–2026** (PedroTech Next.js 16 Jan 2026, JavaScript Mastery Next.js 16, dan freeCodeCamp Full-Stack Deploy & Automate Sep 2026).",
    updates2026: [
      "Sertakan diagram arsitektur, ERD, langkah setup lokal <= 3 perintah, dan hasil tes otomatis di README GitHub.",
      "Selalu uji persistensi database lewat reload penuh (`F5`) dan layout HP `375px` sebelum mempublikasikan demo.",
    ],
    modernAlternative: {
      title: "Build a Full Stack AI Note Taking App with Next.js & Supabase",
      channel: "freeCodeCamp.org",
      year: "2025",
      url: "https://www.youtube.com/watch?v=6ChzCaljcaI",
    },
  },
  "backend-realtime-storage-oauth-graphql": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · Real-Time, S3 & OAuth",
    targetVersion: "WebSockets · SSE · S3/R2 Presigned · OAuth 2.0 + PKCE · OpenAPI 3.1",
    summary:
      "Menutup celah kritis backend skala produksi: streaming SSE/WebSockets, direct upload S3/R2 tanpa membebani server, OAuth 2.0 + Refresh Token Rotation, GraphQL/OpenAPI, dan Webhook HMAC idempoten.",
    updates2026: [
      "Untuk streaming AI & notifikasi 1-arah di 2026, **SSE** lebih hemat daripada WebSockets dan kompatibel langsung dengan Edge/Serverless.",
      "Gunakan **Authorization Code + PKCE** untuk semua client OAuth 2.0 (Implicit Flow lama sudah tidak direkomendasikan lagi).",
      "Selalu validasi webhook memakai `rawBody` + `crypto.timingSafeEqual` + tabel unik `event_id`.",
    ],
  },
  "system-design-scalability-architecture": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · 20 Konsep System Design",
    targetVersion: "Modular Monolith · Caching · Queues · OpenTelemetry · ISO 14764",
    summary:
      "Selaras 100% dengan 20 konsep inti System Design, 6 pilar Software Quality, dan 4 kategori maintenance ISO/IEC 14764.",
    updates2026: [
      "Mulai dari **Modular Monolith stateless** + Connection Pooling + Redis Cache sebelum mempertimbangkan Microservices.",
      "Gunakan OpenTelemetry standar industri untuk menyatukan Logs, Metrics, dan Distributed Traces di Grafana/Sentry.",
    ],
  },
  "cloud-aws-terraform-ansible-monitoring": {
    status: "fresh_2025_2026",
    badgeLabel: "Video Rilis 2025–2026 · AWS, Terraform & Ansible",
    targetVersion: "AWS (IAM/VPC/EC2/S3/Route53/SES) · Monit · Prometheus · Terraform · Ansible",
    summary:
      "Melengkapi seluruh tahap Cloud & DevOps pada roadmap.sh Full Stack PDF ditambah strategi wajib Backup 3-2-1.",
    updates2026: [
      "Selalu pasang **AWS Budgets / Billing Alarm** & IAM Role sebelum membuat resource EC2/RDS pertama.",
      "Simpan `terraform.tfstate` di remote backend terenkripsi + state locking — jangan pernah commit file `.tfstate` ke Git.",
    ],
    modernAlternative: {
      title: "AWS Tutorial for Everyone in One Shot (10 Jam · Jul 2026)",
      channel: "Telusko",
      year: "2026",
      url: "https://www.youtube.com/watch?v=KmsfUenqK4w",
    },
  },
};

export function getCourseRelevanceAudit(courseSlug: string): RelevanceAuditInfo {
  return (
    COURSE_AUDITS[courseSlug] ?? {
      status: "fresh_2025_2026",
      badgeLabel: "Terkurasi 2026",
      targetVersion: "Standar Web 2026",
      summary: "Materi konsep inti relevan untuk praktik pengembangan web modern.",
      updates2026: [],
    }
  );
}
