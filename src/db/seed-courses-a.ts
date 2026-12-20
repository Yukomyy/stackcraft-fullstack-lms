import type { DifficultyLevel, LessonStructuredContent } from "@/types/lms";

export interface SeedCategory {
  trackNumber: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface SeedLessonInput {
  title: string;
  slug: string;
  summary: string;
  estimatedMinutes: number;
  isPreview?: boolean;
  sourceKeys: string[];
  content: LessonStructuredContent;
}

export interface SeedModuleInput {
  title: string;
  description: string;
  lessons: SeedLessonInput[];
}

export interface SeedCourseInput {
  categorySlug: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  thumbnailStyle: string;
  difficulty: DifficultyLevel;
  prerequisites: string[];
  outcomes: string[];
  stack: string[];
  tags: string[];
  finalProjectSummary: string;
  modules: SeedModuleInput[];
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    trackNumber: 1,
    name: "Computer Science Fundamentals",
    slug: "computer-science-fundamentals",
    description:
      "Cara kerja internet, HTTP/HTTPS, DNS, arsitektur browser, logika pemrograman, algoritma, dan struktur data inti.",
    icon: "cpu",
  },
  {
    trackNumber: 2,
    name: "HTML & CSS",
    slug: "html-css",
    description:
      "HTML semantik, formulir aksesibel, Box Model, Flexbox, CSS Grid, desain responsif, dan Tailwind CSS modern.",
    icon: "layout",
  },
  {
    trackNumber: 3,
    name: "JavaScript",
    slug: "javascript",
    description:
      "Fundamental ES6+, manipulasi DOM, event loop, asynchronous Promises/async-await, dan integrasi Fetch Web API.",
    icon: "code-2",
  },
  {
    trackNumber: 4,
    name: "TypeScript",
    slug: "typescript",
    description:
      "Static type system, interfaces, generics, utility types, type narrowing, dan praktik TypeScript pada aplikasi React/Node.",
    icon: "file-code-2",
  },
  {
    trackNumber: 5,
    name: "Frontend Development",
    slug: "frontend-development",
    description:
      "Arsitektur komponen React 19, hooks, state management, Next.js App Router, SSR vs CSR, dan optimasi performa UI.",
    icon: "monitor",
  },
  {
    trackNumber: 6,
    name: "Backend Development",
    slug: "backend-development",
    description:
      "Arsitektur server, REST API, autentikasi, otorisasi RBAC, middleware, validasi, dan caching dengan Node.js/Express maupun PHP 8/Laravel.",
    icon: "server",
  },
  {
    trackNumber: 7,
    name: "Database Engineering",
    slug: "database-engineering",
    description:
      "Pemodelan relasional, ERD, normalisasi, SQL Joins, indexing, transaksi ACID, query optimization, NoSQL, dan Redis.",
    icon: "database",
  },
  {
    trackNumber: 8,
    name: "Software Engineering",
    slug: "software-engineering",
    description:
      "Git workflow, Clean Code, prinsip SOLID, Design Patterns, arsitektur MVC/layered, automated testing, dan code review.",
    icon: "git-branch",
  },
  {
    trackNumber: 9,
    name: "DevOps & Deployment",
    slug: "devops-deployment",
    description:
      "Linux CLI, SSH, environment variables, Docker, NGINX reverse proxy, CI/CD GitHub Actions, SSL, dan keamanan OWASP.",
    icon: "terminal",
  },
  {
    trackNumber: 10,
    name: "UI/UX & Product Development",
    slug: "ui-ux-product",
    description:
      "Hierarki visual, information architecture, wireframing, design systems, aksesibilitas WCAG, dan Figma-to-code handoff.",
    icon: "palette",
  },
  {
    trackNumber: 11,
    name: "Data Engineering & Analytics",
    slug: "data-engineering-analytics",
    description:
      "Python untuk pengolahan data, SQL analitik lanjutan, data modeling, pipeline ETL/ELT, dan penyajian metrik bisnis.",
    icon: "bar-chart-3",
  },
  {
    trackNumber: 12,
    name: "AI-Assisted Development",
    slug: "ai-assisted-development",
    description:
      "Fundamental LLM, prompt engineering terstruktur, AI coding workflow yang disiplin, RAG, vector database, dan integrasi AI API.",
    icon: "sparkles",
  },
  {
    trackNumber: 13,
    name: "Project-Based Learning",
    slug: "project-based-learning",
    description:
      "Integrasi seluruh layer fullstack menjadi aplikasi produksi lengkap dengan testing, deployment, dan dokumentasi portofolio.",
    icon: "rocket",
  },
];

export const SEED_COURSES_PART_A: SeedCourseInput[] = [
  {
    categorySlug: "computer-science-fundamentals",
    title: "Fundamental Ilmu Komputer & Cara Kerja Web",
    slug: "fundamental-ilmu-komputer-web",
    summary:
      "Pahami perjalanan request dari browser ke server, DNS, HTTP/HTTPS, serta logika algoritma dan struktur data dasar.",
    description:
      "Kursus pembuka untuk membangun mental model yang kuat sebelum menulis kode framework. Kamu akan memahami siklus HTTP, resolusi DNS, arsitektur client-server, serta dasar kompleksitas algoritma dan struktur data yang dipakai setiap hari oleh fullstack engineer.",
    thumbnailStyle: "slate",
    difficulty: "beginner",
    prerequisites: [
      "Komputer/laptop dengan browser modern dan terminal",
      "Tidak membutuhkan pengalaman coding sebelumnya",
    ],
    outcomes: [
      "Menjelaskan alur lengkap DNS lookup, TCP/TLS handshake, dan HTTP request-response",
      "Membaca HTTP status code, header, dan payload di Browser DevTools",
      "Memilih struktur data dasar (Array, Hash Map, Queue) sesuai kebutuhan kasus",
      "Menganalisis efisiensi algoritma sederhana menggunakan notasi Big-O",
    ],
    stack: ["HTTP/HTTPS", "DNS", "DevTools", "Algorithms", "CLI"],
    tags: ["Fundamentals", "Web", "Algorithms", "HTTP"],
    finalProjectSummary:
      "Membuat dokumen trace arsitektur request-response sebuah aplikasi web nyata lengkap dengan diagram alur dan audit header HTTP.",
    modules: [
      {
        title: "Cara Kerja Internet & Protokol Web",
        description: "Membedah perjalanan data dari URL di browser hingga respon server.",
        lessons: [
          {
            title: "Siklus Client-Server, DNS, dan HTTP/HTTPS",
            slug: "siklus-client-server-dns-http",
            summary:
              "Bagaimana browser menerjemahkan domain menjadi IP dan bertukar data aman lewat HTTPS.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["mdn", "webdev"],
            content: {
              learningObjective:
                "Memahami urutan kejadian saat pengguna mengetik URL hingga halaman tampil, termasuk peran DNS, TLS, dan HTTP method/status code.",
              introduction:
                "Banyak pemula langsung belajar framework tanpa mengerti apa yang sebenarnya terjadi di jaringan. Akibatnya, saat muncul error 401, 404, 502, atau masalah CORS, proses debugging menjadi tebak-tebakan. Memahami protokol web sejak hari pertama akan menghemat ratusan jam debugging.",
              mainExplanation:
                "Web bekerja dengan model Client-Server. Browser (client) mengirim HTTP Request menuju komputer jarak jauh (server). Sebelum koneksi terbentuk, browser meminta DNS resolver menerjemahkan nama domain (misal `api.example.com`) menjadi alamat IP. Pada HTTPS, terjadi TLS handshake untuk mengenkripsi komunikasi agar data seperti password tidak bisa disadap di jaringan publik.",
              conceptBreakdown: [
                {
                  title: "DNS (Domain Name System)",
                  detail:
                    "Buku telepon internet yang memetakan nama domain mudah dibaca manusia ke alamat IPv4/IPv6 server.",
                },
                {
                  title: "HTTP Methods",
                  detail:
                    "GET (ambil data), POST (buat data), PUT/PATCH (ubah data), DELETE (hapus data). Setiap method punya semantik idempotency sendiri.",
                },
                {
                  title: "HTTP Status Codes",
                  detail:
                    "2xx sukses (200 OK, 201 Created), 3xx redirect, 4xx kesalahan client (400, 401, 403, 404, 422), 5xx kesalahan server (500, 502, 503).",
                },
              ],
              practicalExample:
                "Saat kamu login di aplikasi LMS, browser mengirim `POST /api/auth/login` berisi JSON email & password melalui HTTPS. Server memverifikasi kredensial, lalu membalas `200 OK` beserta header `Set-Cookie: session=...; HttpOnly`.",
              codeExample: {
                language: "http",
                filename: "http-exchange.http",
                code: `POST /api/courses/enroll HTTP/1.1
Host: learn.stackcraft.local
Content-Type: application/json
Cookie: stackcraft_session=abc123

{
  "courseSlug": "fundamental-ilmu-komputer-web"
}

--- RESPONSE ---
HTTP/1.1 201 Created
Content-Type: application/json

{
  "enrolled": true,
  "enrolledAt": "2026-12-20T15:00:00Z"
}`,
                explanation:
                  "Struktur mentah HTTP request terdiri dari Request Line (method + path + versi), Headers (metadata seperti Content-Type & Cookie), dan Body (payload JSON). Response mengikuti struktur serupa dengan Status Code di baris pertama.",
              },
              stepByStep: [
                "Buka situs web mana saja lalu tekan F12 untuk membuka Browser DevTools.",
                "Pindah ke tab Network dan centang 'Preserve log', lalu refresh halaman.",
                "Klik request dokumen paling atas dan periksa tab Headers (Request URL, Status Code, Remote Address).",
                "Periksa header Response seperti `content-type`, `cache-control`, dan `strict-transport-security`.",
              ],
              commonMistakes: [
                "Menggunakan method GET untuk operasi yang mengubah database (seperti hapus data), sehingga rentan CSRF dan terpicu prefetch browser.",
                "Mengembalikan status 200 OK padahal request gagal validasi, seharusnya gunakan 400 atau 422.",
                "Menaruh password atau API key di query string URL karena URL tercatat di browser history dan server access log.",
              ],
              bestPractices: [
                "Selalu gunakan HTTPS di production agar cookie session dan kredensial terenkripsi.",
                "Gunakan status code HTTP secara akurat agar frontend dan monitoring tool mudah membedakan error client vs server.",
                "Biasakan memeriksa tab Network DevTools sebelum menyalahkan kode UI atau backend.",
              ],
              exercise: {
                prompt:
                  "Buka tab Network saat mengakses halaman `/courses` di platform ini, catat 3 request berbeda, sebutkan HTTP method, status code, dan Content-Type masing-masing.",
                hint: "Filter tab Network pada kategori 'Doc' dan 'Fetch/XHR'.",
                expectedOutcome:
                  "Kamu mampu membedakan response HTML (`text/html`), JSON API (`application/json`), dan aset statis berdasarkan header HTTP.",
              },
              summary:
                "HTTP adalah fondasi komunikasi seluruh aplikasi web. Menguasai DNS, HTTPS, method, headers, dan status code membuat kamu jauh lebih cepat memahami frontend maupun backend.",
              furtherReading: [
                {
                  title: "MDN: An overview of HTTP",
                  url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
                  note: "Referensi resmi protokol HTTP oleh Mozilla Contributors.",
                },
              ],
            },
          },
          {
            title: "Arsitektur Browser & Critical Rendering Path",
            slug: "arsitektur-browser-rendering-path",
            summary:
              "Bagaimana browser mem-parsing HTML, CSS, dan JS menjadi piksel di layar tanpa lag.",
            estimatedMinutes: 18,
            sourceKeys: ["mdn", "webdev"],
            content: {
              learningObjective:
                "Memahami tahapan DOM, CSSOM, Render Tree, Layout, dan Paint agar mampu menulis halaman yang cepat dan bebas layout shift.",
              introduction:
                "Browser bukan sekadar penampil teks; ia adalah mesin kompilasi dan grafis yang kompleks. Mengerti bagaimana browser merender halaman membantu kamu mencegah halaman lambat, berkedip (FOUC), atau loncat-loncat (CLS).",
              mainExplanation:
                "Ketika HTML diterima browser, parser mengubah tag HTML menjadi pohon objek bernama DOM (Document Object Model). Secara paralel, file CSS diubah menjadi CSSOM. Keduanya digabung menjadi Render Tree (hanya node yang terlihat), lalu browser menghitung posisi & ukuran tiap elemen (Layout/Reflow), menggambar piksel (Paint), dan menyusun layer GPU (Composite).",
              conceptBreakdown: [
                {
                  title: "DOM & CSSOM",
                  detail:
                    "Representasi struktur dokumen HTML dan aturan styling CSS di memori yang bisa dibaca/diubah JavaScript.",
                },
                {
                  title: "Reflow (Layout) vs Repaint",
                  detail:
                    "Mengubah `width`/`top` memicu recalculation layout (mahal), sedangkan `transform` dan `opacity` ditangani langsung di GPU compositor (jauh lebih ringan).",
                },
                {
                  title: "Render-Blocking Resources",
                  detail:
                    "Script sinkron di `<head>` menghentikan parsing HTML. Gunakan atribut `defer` atau `async` agar rendering tetap responsif.",
                },
              ],
              practicalExample:
                "Pada kartu kursus yang diberi efek hover halus, menganimasikan `transform: translateY(-2px)` jauh lebih mulus daripada menganimasikan `margin-top`.",
              codeExample: {
                language: "html",
                filename: "non-blocking-head.html",
                code: `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Render Cepat</title>
    <!-- Script dengan defer tidak memblokir parsing HTML -->
    <script src="/app.js" defer></script>
  </head>
  <body>
    <main>Konten tampil segera tanpa menunggu script selesai diunduh.</main>
  </body>
</html>`,
                explanation:
                  "Atribut `defer` mengunduh JavaScript secara paralel lalu mengeksekusinya setelah DOM selesai diparse, menjaga First Contentful Paint tetap cepat.",
              },
              stepByStep: [
                "Identifikasi semua tag `<script>` dan stylesheet di dokumen HTML.",
                "Tambahkan `defer` pada script yang membutuhkan DOM.",
                "Tetapkan rasio atau ukuran gambar (`width`/`height` atau `aspect-ratio`) untuk mencegah pergeseran layout.",
                "Gunakan CSS `transform` dan `opacity` untuk transisi UI.",
              ],
              commonMistakes: [
                "Memasukkan banyak font weight yang tidak dipakai sehingga teks terlambat muncul.",
                "Membaca `element.offsetHeight` lalu langsung mengubah style di dalam loop (layout thrashing).",
              ],
              bestPractices: [
                "Jaga DOM tetap ramping dan semantik.",
                "Ukur performa menggunakan Lighthouse dan tab Performance di DevTools.",
              ],
              exercise: {
                prompt:
                  "Jelaskan dengan bahasamu sendiri mengapa mengubah `transform: translateX(20px)` lebih hemat CPU dibandingkan mengubah `left: 20px` saat membuat animasi sidebar.",
                hint: "Hubungkan dengan tahapan Layout, Paint, dan Composite.",
                expectedOutcome:
                  "Kamu bisa menjelaskan bahwa `left` memicu tahap Layout ulang seluruh elemen terkait, sedangkan `transform` berjalan di tahap Composite.",
              },
              summary:
                "Memahami Critical Rendering Path membuat kamu otomatis menulis HTML, CSS, dan JavaScript yang ringan sejak awal.",
              furtherReading: [
                {
                  title: "web.dev: Critical Rendering Path",
                  url: "https://web.dev/articles/critical-rendering-path",
                  note: "Panduan resmi optimasi rendering oleh Google Developers.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Logika Pemrograman, Algoritma & Struktur Data",
        description: "Pola berpikir komputasional untuk memecahkan masalah kode secara sistematis.",
        lessons: [
          {
            title: "Berpikir Komputasional, Dekomposisi & Kompleksitas Big-O",
            slug: "berpikir-komputasional-big-o",
            summary:
              "Memecah masalah besar menjadi fungsi kecil dan mengukur kecepatan kode saat data membesar.",
            estimatedMinutes: 22,
            sourceKeys: ["fcc", "mdn"],
            content: {
              learningObjective:
                "Mampu memecah fitur menjadi langkah logis (dekomposisi) dan membedakan kompleksitas waktu O(1), O(n), dan O(n²).",
              introduction:
                "Bahasa pemrograman boleh berganti dari JavaScript ke PHP atau Python, tetapi kemampuan memecah masalah menjadi langkah terstruktur adalah skill abadi seorang engineer.",
              mainExplanation:
                "Notasi Big-O mengukur bagaimana waktu eksekusi atau memori suatu algoritma bertumbuh ketika jumlah input `n` meningkat drastis. Mencari item di array tak terurut memerlukan O(n), sedangkan mencari lewat Hash Map (`Map`/`Object`) hanya O(1). Perbedaan ini sangat terasa saat menangani 100.000 baris data user atau transaksi.",
              conceptBreakdown: [
                {
                  title: "O(1) — Constant Time",
                  detail:
                    "Waktu akses tetap sama berapa pun ukuran data, misalnya lookup kunci pada `Map` atau akses indeks array `arr[0]`.",
                },
                {
                  title: "O(n) — Linear Time",
                  detail:
                    "Waktu tumbuh sebanding dengan jumlah item, misalnya satu kali iterasi `for` pada daftar kursus.",
                },
                {
                  title: "O(n²) — Quadratic Time",
                  detail:
                    "Nested loop (loop di dalam loop). Pada 10.000 data, iterasi menjadi 100 juta operasi—wajib dihindari jika bisa diganti `Set`/`Map`.",
                },
              ],
              practicalExample:
                "Saat mencocokkan daftar `completedLessonIds` dengan ratusan lesson di sidebar, mengubah array menjadi `Set` menurunkan kompleksitas pengecekan dari O(n×m) menjadi O(n + m).",
              codeExample: {
                language: "typescript",
                filename: "lookup-optimization.ts",
                code: `// Lambat: O(n * m) karena array.includes dipanggil di dalam map
function markSlow(lessonIds: number[], completedIds: number[]) {
  return lessonIds.map((id) => ({
    id,
    done: completedIds.includes(id),
  }));
}

// Cepat: O(n + m) menggunakan Set (lookup O(1))
function markFast(lessonIds: number[], completedIds: number[]) {
  const completedSet = new Set(completedIds);
  return lessonIds.map((id) => ({
    id,
    done: completedSet.has(id),
  }));
}`,
                explanation:
                  "Dengan memindahkan `completedIds` ke dalam `Set` sebelum iterasi, pengecekan status selesai berlangsung konstan O(1) per lesson.",
              },
              stepByStep: [
                "Tuliskan input, proses transformasi, dan output yang diharapkan sebelum menulis kode.",
                "Identifikasi apakah ada pencarian berulang di dalam loop.",
                "Gunakan `Set` untuk cek keberadaan unik dan `Map` untuk pengelompokan/lookup berbasis ID.",
              ],
              commonMistakes: [
                "Melakukan optimasi dini yang rumit untuk array berisi 5 item sehingga kode sulit dibaca.",
                "Menggunakan `.find()` atau `.includes()` berulang kali di dalam `.map()` pada dataset ribuan baris.",
              ],
              bestPractices: [
                "Utamakan kejelasan kode lebih dulu, lalu optimalkan bottleneck yang punya kompleksitas O(n²).",
                "Pecah fungsi panjang menjadi helper kecil dengan satu tanggung jawab jelas.",
              ],
              exercise: {
                prompt:
                  "Diberikan daftar 5.000 `courses` dan 500 `enrollments`. Tulis pseudocode atau fungsi TypeScript untuk menggabungkan status progress ke tiap course dalam kompleksitas O(n + m).",
                hint: "Bangun `Map<courseId, progress>` terlebih dahulu.",
                expectedOutcome:
                  "Solusi hanya melakukan 1 loop untuk enrollments dan 1 loop untuk courses tanpa nested loop.",
              },
              summary:
                "Pemilihan struktur data yang tepat sering kali menghasilkan peningkatan performa 10x–100x dengan kode yang justru lebih ringkas.",
              furtherReading: [
                {
                  title: "freeCodeCamp: Big O Notation Explained",
                  url: "https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/",
                  note: "Panduan praktis analisis kompleksitas waktu dan ruang.",
                },
              ],
            },
          },
          {
            title: "Terminal CLI & Lingkungan Kerja Developer",
            slug: "terminal-cli-lingkungan-developer",
            summary:
              "Navigasi direktori, manajemen proses, environment variables, dan workflow CLI harian.",
            estimatedMinutes: 15,
            sourceKeys: ["odin", "mdn"],
            content: {
              learningObjective:
                "Mampu menggunakan terminal (PowerShell/Bash) dengan percaya diri untuk navigasi proyek, menjalankan server lokal, dan mengatur variabel lingkungan.",
              introduction:
                "Hampir seluruh tooling fullstack—mulai dari Git, npm, Composer, Laravel Artisan, hingga Docker dan SSH VPS—dijalankan lewat Command Line Interface (CLI).",
              mainExplanation:
                "Terminal memungkinkan kamu mengotomatisasi tugas berulang dengan cepat. Memahami konsep working directory (`pwd`/`Get-Location`), relative vs absolute path, exit code (`0` sukses, non-zero error), dan environment variables (`process.env`) adalah keterampilan dasar yang langsung terpakai di seluruh track berikutnya.",
              conceptBreakdown: [
                {
                  title: "Working Directory & Path",
                  detail:
                    "`.` berarti folder aktif saat ini, `..` berarti satu tingkat di atas. Selalu pastikan lokasi terminal sebelum menjalankan perintah build atau migrasi.",
                },
                {
                  title: "Environment Variables",
                  detail:
                    "Konfigurasi sensitif seperti `DATABASE_URL` atau `API_KEY` disimpan di `.env` (bukan di-commit ke Git).",
                },
              ],
              practicalExample:
                "Menjalankan server lokal, mengecek typecheck, dan menjalankan unit test langsung dari satu terminal proyek.",
              codeExample: {
                language: "bash",
                filename: "daily-cli-commands.sh",
                code: `# Cek lokasi aktif & daftar file
pwd
ls -la

# Install dependency & jalankan validasi proyek
npm install
npm run typecheck
npm test

# Jalankan development server
npm run dev`,
                explanation:
                  "Empat perintah dasar di atas merupakan ritme harian hampir setiap proyek Node.js/Next.js modern.",
              },
              stepByStep: [
                "Buka terminal terintegrasi di editor kode (Ctrl + ` di VS Code).",
                "Latih berpindah folder (`cd`), membuat folder (`mkdir`), dan membaca isi file.",
                "Biasakan membaca pesan error baris pertama dan terakhir saat perintah gagal.",
              ],
              commonMistakes: [
                "Menjalankan `npm run dev` di folder induk yang tidak memiliki `package.json`.",
                "Meng-commit file `.env` berisi password database ke repository publik GitHub.",
              ],
              bestPractices: [
                "Selalu sediakan `.env.example` tanpa nilai rahasia untuk dokumentasi tim.",
                "Catat perintah CLI yang sering dipakai di bagian `scripts` pada `package.json`.",
              ],
              exercise: {
                prompt:
                  "Buat file `.env.example` untuk aplikasi LMS yang memuat minimal 3 variabel konfigurasi tanpa nilai sensitif.",
                hint: "Sertakan `APP_URL`, `DATABASE_PATH`, dan `SESSION_TTL_DAYS`.",
                expectedOutcome:
                  "Template konfigurasi rapi yang aman disimpan di Git.",
              },
              summary:
                "Kenyamanan memakai CLI membuka pintu ke Git, automation testing, dan server Linux di tahap DevOps nanti.",
              furtherReading: [
                {
                  title: "The Odin Project: Command Line Basics",
                  url: "https://www.theodinproject.com/lessons/foundations-command-line-basics",
                  note: "Pengantar CLI terstruktur untuk pemula web development.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "html-css",
    title: "HTML Semantik, Modern CSS & Tailwind CSS",
    slug: "html-semantik-modern-css-tailwind",
    summary:
      "Bangun antarmuka responsif, aksesibel, dan rapi menggunakan HTML5 semantik, Flexbox, CSS Grid, dan Tailwind CSS v4.",
    description:
      "Menguasai fondasi struktur dokumen web dan sistem tata letak modern. Kamu akan belajar mengapa semantik HTML penting untuk SEO dan aksesibilitas, menguasai Box Model, Flexbox, dan CSS Grid tanpa menebak-nebak, lalu mempercepat slicing UI dengan Tailwind CSS.",
    thumbnailStyle: "blue",
    difficulty: "beginner",
    prerequisites: ["Fundamental Ilmu Komputer & Cara Kerja Web"],
    outcomes: [
      "Menulis dokumen HTML5 semantik (`header`, `nav`, `main`, `article`, `section`, `footer`) dengan form aksesibel",
      "Menguasai CSS Box Model, specificity, Flexbox 1-dimensi, dan CSS Grid 2-dimensi",
      "Membangun desain responsif mobile-first pada breakpoint 375px hingga 1440px",
      "Menerapkan Tailwind CSS v4 dan design tokens secara konsisten tanpa CSS bloat",
    ],
    stack: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Tailwind CSS v4"],
    tags: ["HTML", "CSS", "Tailwind", "Responsive", "Accessibility"],
    finalProjectSummary:
      "Membangun halaman katalog produk responsif mobile-first dengan navigasi aksesibel, filter bar, dan kartu grid menggunakan Tailwind CSS.",
    modules: [
      {
        title: "HTML Semantik & Formulir Aksesibel",
        description: "Struktur dokumen bersih untuk manusia, screen reader, dan mesin pencari.",
        lessons: [
          {
            title: "Semantic HTML5 & Struktur Aksesibilitas Dasar",
            slug: "semantic-html5-aksesibilitas",
            summary:
              "Mengganti tumpukan `<div>` dengan elemen bermakna untuk navigasi keyboard, SEO, dan screen reader.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["mdn", "webdev"],
            content: {
              learningObjective:
                "Mampu menyusun struktur halaman web menggunakan elemen semantik HTML5, hierarki heading yang benar, serta label aksesibel.",
              introduction:
                "Secara visual, `<div class='button'>` mungkin tampak mirip `<button>`. Namun secara fungsional, `<div>` tidak bisa difokuskan dengan tombol Tab, tidak merespons tombol Enter/Space, dan membingungkan pengguna screen reader.",
              mainExplanation:
                "HTML semantik memberi makna pada setiap bagian halaman. Elemen landmark (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) memungkinkan teknologi bantu melompat langsung ke konten utama. Selain itu, hierarki heading (`<h1>` satu kali per halaman, diikuti `<h2>`, `<h3>` berurutan) memudahkan pengguna memindai dokumen teknis.",
              conceptBreakdown: [
                {
                  title: "Landmark Elements",
                  detail:
                    "`<main>` menandai isi utama unik halaman; `<nav>` menandai navigasi utama; `<article>` untuk konten mandiri seperti kartu kursus atau artikel.",
                },
                {
                  title: "Interactive Semantics",
                  detail:
                    "Gunakan `<a href>` untuk navigasi pindah halaman/URL dan `<button type='button|submit'>` untuk aksi dalam halaman.",
                },
                {
                  title: "Accessible Form Labels",
                  detail:
                    "Setiap `<input>` wajib terhubung ke `<label htmlFor='...'>`, bukan hanya mengandalkan `placeholder` yang hilang saat diketik.",
                },
              ],
              practicalExample:
                "Pada halaman kursus StackCraft, judul utama memakai `<h1>`, judul modul memakai `<h2>`, tombol buka accordion memakai `<button aria-expanded>`, dan tautan skip-to-content membantu pengguna keyboard.",
              codeExample: {
                language: "html",
                filename: "semantic-course-card.html",
                code: `<article aria-labelledby="course-html-title">
  <header>
    <p class="track-label">Track 02 · Beginner</p>
    <h2 id="course-html-title">
      <a href="/courses/html-semantik-modern-css-tailwind">
        HTML Semantik & Modern CSS
      </a>
    </h2>
  </header>
  <p>Pelajari fondasi struktur dokumen web yang bersih dan responsif.</p>
  <footer>
    <span>4 Lesson · 80 Menit</span>
  </footer>
</article>`,
                explanation:
                  "Elemen `<article>` yang terhubung dengan `aria-labelledby` membuat setiap kartu kursus dapat dikenali sebagai entitas mandiri oleh browser maupun screen reader.",
              },
              stepByStep: [
                "Buat kerangka halaman dengan `<header>`, `<main id='main-content'>`, dan `<footer>`.",
                "Tambahkan tautan 'Langsung ke konten utama' tepat di awal `<body>`.",
                "Pastikan semua input form memiliki `<label>` eksplisit dan atribut `id` unik.",
                "Uji navigasi seluruh halaman hanya menggunakan tombol `Tab`, `Shift+Tab`, dan `Enter`.",
              ],
              commonMistakes: [
                "Melompati tingkat heading dari `<h1>` langsung ke `<h4>` hanya demi mengecilkan ukuran teks.",
                "Menggunakan `<a>` tanpa `href` atau `<div>` dengan `onClick` untuk tombol aksi.",
              ],
              bestPractices: [
                "Pisahkan semantik (tag HTML) dari ukuran visual (class CSS).",
                "Sertakan `alt` deskriptif pada gambar informatif dan `aria-hidden='true'` pada ikon dekoratif.",
              ],
              exercise: {
                prompt:
                  "Refactor formulir login yang hanya memakai `<div>` dan `placeholder` menjadi `<form>` semantik lengkap dengan `<label>`, `type='email'`, `required`, dan `<button type='submit'>`.",
                hint: "Hubungkan atribut `for` pada label dengan `id` pada input.",
                expectedOutcome:
                  "Mengklik teks label otomatis memfokuskan input, dan menekan Enter langsung men-submit form.",
              },
              summary:
                "HTML semantik adalah fondasi aksesibilitas, SEO, dan kode yang mudah dipelihara jangka panjang.",
              furtherReading: [
                {
                  title: "MDN: HTML Semantics",
                  url: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantics_in_html",
                  note: "Panduan resmi elemen semantik HTML5.",
                },
              ],
            },
          },
          {
            title: "Box Model, Flexbox, dan CSS Grid Tanpa Bingung",
            slug: "box-model-flexbox-css-grid",
            summary:
              "Kapan memilih Flexbox vs CSS Grid untuk membangun layout responsif yang presisi.",
            estimatedMinutes: 25,
            sourceKeys: ["mdn", "webdev"],
            content: {
              learningObjective:
                "Menguasai `box-sizing: border-box`, alignment Flexbox, dan grid multi-kolom responsif menggunakan CSS Grid.",
              introduction:
                "Layout CSS terasa sulit jika kamu tidak membedakan ruang satu dimensi (baris atau kolom) dan ruang dua dimensi (baris dan kolom sekaligus).",
              mainExplanation:
                "Setiap elemen HTML adalah sebuah kotak yang terdiri dari Content, Padding, Border, dan Margin. Dengan `box-sizing: border-box`, lebar elemen sudah termasuk padding dan border sehingga hitungan layout selalu konsisten. Gunakan **Flexbox** untuk menyusun navbar, baris tombol, atau badge; gunakan **CSS Grid** untuk katalog kartu, dashboard multi-panel, dan layout halaman utama.",
              conceptBreakdown: [
                {
                  title: "Flexbox (1-Dimensi)",
                  detail:
                    "Kontrol distribusi sepanjang main-axis (`justify-content`) dan cross-axis (`align-items`) dengan `gap` yang konsisten.",
                },
                {
                  title: "CSS Grid (2-Dimensi)",
                  detail:
                    "Mendefinisikan kolom dan baris secara eksplisit seperti `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))`.",
                },
                {
                  title: "Unit Relatif",
                  detail:
                    "Gunakan `rem` untuk tipografi dan spacing agar menghormati preferensi ukuran teks browser pengguna.",
                },
              ],
              practicalExample:
                "Halaman katalog kursus memakai CSS Grid 1 kolom di mobile (`375px`), 2 kolom di tablet (`768px`), dan 3 kolom di desktop (`1280px+`), sementara bagian dalam tiap kartu memakai Flexbox vertikal agar footer kartu selalu sejajar di bawah.",
              codeExample: {
                language: "css",
                filename: "responsive-grid.css",
                code: `.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.25rem;
}

.course-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
}`,
                explanation:
                  "Kombinasi CSS Grid di container luar dan Flexbox vertikal di dalam kartu memastikan seluruh kartu pada baris yang sama memiliki tinggi seragam.",
              },
              stepByStep: [
                "Aktifkan `box-sizing: border-box` secara global.",
                "Tentukan struktur luar halaman memakai CSS Grid (`grid-template-columns`).",
                "Susun komponen internal (header bar, tombol aksi, metadata) dengan Flexbox dan `gap`.",
                "Uji ukuran layar 375px untuk memastikan tidak ada overflow horizontal.",
              ],
              commonMistakes: [
                "Memakai lebar tetap `width: 400px` yang menyebabkan scrollbar horizontal pada layar HP 375px.",
                "Menggunakan `margin` manual pada tiap item padahal properti `gap` jauh lebih bersih.",
              ],
              bestPractices: [
                "Gunakan `min-width: 0` pada item flex/grid yang berisi teks panjang atau blok kode agar tidak melebar keluar container.",
                "Desain mobile-first: mulai dari 1 kolom, lalu tambah kolom pada breakpoint `md:` dan `lg:`.",
              ],
              exercise: {
                prompt:
                  "Buat layout 2 panel (sidebar 280px + konten fleksibel `1fr`) di desktop yang otomatis berubah menjadi tumpukan 1 kolom di bawah 768px.",
                hint: "Gunakan `grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]`.",
                expectedOutcome:
                  "Konten utama tetap rapi tanpa overflow saat layar dipersempit ke 375px.",
              },
              summary:
                "Flexbox dan CSS Grid bukan saingan, melainkan pasangan: Grid mengatur arsitektur bidang, Flexbox merapikan komponen di dalamnya.",
              furtherReading: [
                {
                  title: "web.dev: Learn CSS Grid",
                  url: "https://web.dev/learn/css/grid",
                  note: "Modul interaktif CSS Grid resmi dari web.dev.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Desain Responsif & Tailwind CSS v4",
        description: "Membangun sistem UI konsisten dan cepat dengan utility-first CSS dan token warna.",
        lessons: [
          {
            title: "Utility-First & Semantic Design Tokens di Tailwind CSS",
            slug: "utility-first-design-tokens-tailwind",
            summary:
              "Menggunakan variabel CSS semantik bersama Tailwind CSS agar UI konsisten di light & dark mode.",
            estimatedMinutes: 20,
            sourceKeys: ["tailwind", "webdev"],
            content: {
              learningObjective:
                "Memahami cara menggabungkan CSS custom properties (design tokens) dengan utility classes Tailwind CSS v4.",
              introduction:
                "Tailwind CSS mempercepat pengembangan UI tanpa perlu berpindah-pindah file stylesheet. Namun tanpa disiplin design token, warna hex acak mudah tersebar di puluhan komponen.",
              mainExplanation:
                "Pendekatan terbaik di produksi adalah mendefinisikan token semantik di `:root` (`--color-background`, `--color-card`, `--color-border`, `--color-accent`) lalu memetakannya ke utility class. Saat tema gelap diaktifkan atau warna brand diperbarui, seluruh halaman ikut menyesuaikan secara otomatis.",
              conceptBreakdown: [
                {
                  title: "Semantic Tokens vs Raw Hex",
                  detail:
                    "Gunakan `var(--color-card)` ketimbang hardcode `#ffffff` agar dark mode dan kontras tetap terjaga.",
                },
                {
                  title: "Responsive Prefixes",
                  detail:
                    "`sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px) diterapkan mobile-first secara kumulatif.",
                },
              ],
              practicalExample:
                "Setiap kartu di StackCraft memakai token `--color-card` dan `--color-border`, sehingga pergantian Light/Dark Mode langsung konsisten di seluruh halaman.",
              codeExample: {
                language: "css",
                filename: "tokens.css",
                code: `:root {
  --color-background: #f8fafc;
  --color-foreground: #1e293b;
  --color-card: #ffffff;
  --color-border: #e2e8f0;
  --color-accent: #2563eb;
}

[data-theme="dark"] {
  --color-background: #0b1120;
  --color-foreground: #f8fafc;
  --color-card: #131c31;
  --color-border: #293548;
  --color-accent: #3b82f6;
}`,
                explanation:
                  "Cukup mengganti atribut `data-theme` pada elemen `<html>`, seluruh komponen otomatis mewarisi palet warna baru tanpa duplikasi class.",
              },
              stepByStep: [
                "Definisikan token warna, spasi, dan font di `globals.css`.",
                "Gunakan token tersebut pada komponen tombol, kartu, input, dan navbar.",
                "Tambahkan media query `@media (prefers-reduced-motion: reduce)` untuk aksesibilitas gerak.",
              ],
              commonMistakes: [
                "Menumpuk 20 utility class identik di 15 tempat berbeda tanpa mengekstrak komponen React reusable.",
                "Mengabaikan kontras teks muted pada latar belakang terang atau gelap (minimal 4.5:1 WCAG AA).",
              ],
              bestPractices: [
                "Ekstrak pola berulang menjadi komponen (`Button`, `Badge`, `Card`) daripada copy-paste class panjang.",
                "Gunakan `focus-visible:outline-2` agar pengguna keyboard selalu melihat posisi fokus.",
              ],
              exercise: {
                prompt:
                  "Buat komponen kartu status dengan padding konsisten, border 1px memakai token `--color-border`, dan teks kontras tinggi untuk mode terang & gelap.",
                hint: "Manfaatkan arbitrary CSS variable Tailwind seperti `bg-[var(--color-card)]`.",
                expectedOutcome:
                  "Kartu tetap terbaca jelas baik di mode terang maupun gelap.",
              },
              summary:
                "Tailwind CSS yang dipadukan dengan design tokens menghasilkan UI profesional yang konsisten dan mudah dikembangkan.",
              furtherReading: [
                {
                  title: "Tailwind CSS Documentation",
                  url: "https://tailwindcss.com/docs",
                  note: "Dokumentasi resmi Tailwind CSS v4 (MIT).",
                },
              ],
            },
          },
          {
            title: "Tipografi Teknis & Pengalaman Membaca Nyaman",
            slug: "tipografi-teknis-reading-experience",
            summary:
              "Mengatur panjang baris optimal (measure), line-height, dan blok kode untuk kenyamanan belajar 1–4 jam/hari.",
            estimatedMinutes: 15,
            sourceKeys: ["webdev", "mdn"],
            content: {
              learningObjective:
                "Menerapkan prinsip tipografi editorial (measure 65–75ch, skala kontras, font monospace untuk kode) agar materi panjang nyaman dibaca.",
              introduction:
                "Platform belajar sering gagal bukan karena materinya kurang, melainkan karena teks membentang selebar monitor 1440px sehingga mata cepat lelah saat berpindah baris.",
              mainExplanation:
                "Panjang baris ideal untuk membaca teks paragraf adalah 60–75 karakter (`max-w-[72ch]`) dengan ukuran dasar `16px` dan `line-height: 1.65`. Gunakan pasangan font sans-serif yang jernih (seperti `IBM Plex Sans`) untuk prosa dan font monospace (`JetBrains Mono`) untuk kode, angka statistik (`tabular-nums`), dan label teknis.",
              conceptBreakdown: [
                {
                  title: "Line Length (Measure)",
                  detail:
                    "Batasi lebar artikel bacaan dengan `max-w-3xl` atau `max-w-[72ch]` agar mata tidak kehilangan posisi baris berikutnya.",
                },
                {
                  title: "Tabular Numerals",
                  detail:
                    "Gunakan `tabular-nums` pada angka persentase progress dan durasi agar tabel dan KPI sejajar vertikal.",
                },
              ],
              practicalExample:
                "Halaman Learning Player menyediakan tombol Focus Mode yang menyembunyikan sidebar navigasi sehingga area baca berada tepat di tengah dengan measure ideal.",
              codeExample: {
                language: "css",
                filename: "prose-reading.css",
                code: `.lesson-prose {
  max-width: 72ch;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--color-foreground);
}

.lesson-code {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.875rem;
  overflow-x: auto;
}`,
                explanation:
                  "`overflow-x: auto` pada blok kode memastikan baris kode panjang dapat digulir di dalam kotaknya sendiri tanpa merusak layout halaman mobile.",
              },
              stepByStep: [
                "Tetapkan ukuran body minimal 16px dan line-height 1.6–1.75 untuk artikel.",
                "Batasi lebar teks utama di kisaran 65–75 karakter.",
                "Bungkus semua blok kode dengan scroll horizontal internal dan tombol Salin Kode.",
              ],
              commonMistakes: [
                "Menggunakan teks abu-abu terlalu pudar (`#9ca3af` di atas putih) yang gagal rasio kontras 4.5:1.",
                "Memakai font dekoratif untuk paragraf bacaan panjang.",
              ],
              bestPractices: [
                "Gunakan maksimum 2 keluarga font (1 sans-serif + 1 monospace).",
                "Sediakan jeda visual antar bagian (heading, callout, contoh kode, latihan).",
              ],
              exercise: {
                prompt:
                  "Evaluasi halaman bacaan favoritmu di ukuran 1440px dan 375px: ukur perkiraan jumlah karakter per baris serta apakah blok kodenya merusak viewport mobile.",
                hint: "Gunakan DevTools Responsive Mode (`Ctrl+Shift+M`).",
                expectedOutcome:
                  "Kamu bisa mengidentifikasi 3 peningkatan tipografi konkret untuk antarmuka bacaan.",
              },
              summary:
                "Tipografi yang baik nyaris tak terlihat—ia membuat pelajar fokus penuh pada konsep teknis, bukan bertarung dengan tata letak.",
              furtherReading: [
                {
                  title: "web.dev: Typography & Readability",
                  url: "https://web.dev/learn/design/typography",
                  note: "Prinsip tipografi responsif dari web.dev.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "javascript",
    title: "JavaScript Modern: Fundamental, DOM & Asynchronous",
    slug: "javascript-modern-dom-async",
    summary:
      "Kuasai bahasa utama web dari variabel, array/object methods, DOM events, hingga Promises, async/await, dan Fetch API.",
    description:
      "JavaScript adalah jembatan yang menghubungkan antarmuka browser dan server Node.js. Kursus ini membahas sintaks ES6+, immutability pada array/object, interaksi DOM, cara kerja Event Loop, penanganan asynchronous dengan async/await, serta konsumsi REST API dengan penanganan error yang benar.",
    thumbnailStyle: "amber",
    difficulty: "beginner",
    prerequisites: ["HTML Semantik, Modern CSS & Tailwind CSS"],
    outcomes: [
      "Menulis kode JavaScript ES6+ bersih menggunakan `const/let`, destructuring, dan array methods (`map`, `filter`, `reduce`)",
      "Memanipulasi DOM dan menangani event pengguna secara aman tanpa XSS",
      "Memahami Event Loop, microtask queue, Promise, dan `async/await`",
      "Mengambil dan mengirim data ke REST API memakai `fetch()` lengkap dengan penanganan status HTTP error",
    ],
    stack: ["JavaScript ES2023", "DOM API", "Async/Await", "Fetch API"],
    tags: ["JavaScript", "DOM", "Async", "API"],
    finalProjectSummary:
      "Membangun aplikasi pencari & penyimpan bookmark artikel berbasis Fetch API dengan debounced search dan persistensi lokal.",
    modules: [
      {
        title: "Inti JavaScript ES6+ & Transformasi Data",
        description: "Pola pengolahan data modern yang selalu dipakai di React maupun Node.js.",
        lessons: [
          {
            title: "Scope, Closure, Destructuring & Array Methods",
            slug: "scope-closure-array-methods",
            summary:
              "Mengolah koleksi data secara deklaratif dengan `map`, `filter`, dan `reduce` tanpa mutasi tak terduga.",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["mdn", "jsinfo"],
            content: {
              learningObjective:
                "Menguasai perbedaan `const`/`let`, lexical scope, closure, serta transformasi data immutable memakai `map`, `filter`, dan `reduce`.",
              introduction:
                "Di aplikasi web nyata, hampir setiap fitur adalah transformasi data: memfilter katalog kursus, menghitung persentase progress, atau mengelompokkan lesson ke dalam modul.",
              mainExplanation:
                "Biasakan memakai `const` secara default dan `let` hanya ketika nilai benar-benar perlu di-reassign (hindari `var` karena function-scoped dan rentan bug hoisting). Closure terjadi ketika fungsi dalam mengingat variabel dari scope luarnya—konsep ini adalah fondasi React Hooks, debounce, dan middleware Express.",
              conceptBreakdown: [
                {
                  title: "Immutability",
                  detail:
                    "`map` dan `filter` menghasilkan array baru tanpa merusak array sumber—sangat penting agar state UI React mendeteksi perubahan.",
                },
                {
                  title: "Closure",
                  detail:
                    "Fungsi yang 'membawa' akses ke variabel di lingkungan tempat ia didefinisikan, berguna untuk enkapsulasi state atau rate limiter.",
                },
              ],
              practicalExample:
                "Menghitung total durasi belajar dan menyaring kursus tingkat pemula dari array katalog JSON.",
              codeExample: {
                language: "javascript",
                filename: "catalog-transform.js",
                code: `const courses = [
  { title: "HTML & CSS", difficulty: "beginner", minutes: 80 },
  { title: "TypeScript", difficulty: "intermediate", minutes: 65 },
  { title: "JavaScript Modern", difficulty: "beginner", minutes: 95 },
];

const beginnerCourses = courses.filter((c) => c.difficulty === "beginner");
const totalBeginnerMinutes = beginnerCourses.reduce(
  (sum, course) => sum + course.minutes,
  0
);

console.log({ count: beginnerCourses.length, totalBeginnerMinutes });`,
                explanation:
                  "Pendekatan deklaratif `filter` + `reduce` jauh lebih mudah dibaca dan diuji dibandingkan memutasi variabel global di dalam loop manual.",
              },
              stepByStep: [
                "Ganti seluruh deklarasi `var` dengan `const` atau `let`.",
                "Gunakan destructuring `{ title, minutes }` untuk mengekstrak properti penting.",
                "Rangkai `filter` untuk seleksi dan `reduce` untuk agregasi angka.",
              ],
              commonMistakes: [
                "Mengira `const obj = {}` membuat isi objek tidak bisa diubah (`const` hanya mencegah reassignment referensi).",
                "Memakai `.sort()` langsung pada array state tanpa membuat salinan (`[...items].sort(...)`), sehingga memutasi data asli.",
              ],
              bestPractices: [
                "Selalu berikan nilai awal pada `.reduce((acc, item) => ..., 0)` untuk menghindari error pada array kosong.",
                "Gunakan optional chaining (`user?.profile?.name`) dan nullish coalescing (`score ?? 0`).",
              ],
              exercise: {
                prompt:
                  "Buat fungsi `groupByCategory(courses)` menggunakan `reduce` yang mengembalikan object `{ [category]: Course[] }`.",
                hint: "Inisialisasi accumulator `{}` lalu dorong item berdasarkan `course.category`.",
                expectedOutcome:
                  "Fungsi mengelompokkan daftar kursus tanpa memutasi array input.",
              },
              summary:
                "Penguasaan `const`, destructuring, closure, dan array methods adalah modal utama sebelum masuk ke TypeScript dan React.",
              furtherReading: [
                {
                  title: "MDN: Array.prototype.reduce()",
                  url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
                  note: "Dokumentasi lengkap metode array JavaScript.",
                },
                {
                  title: "javascript.info: Closures",
                  url: "https://javascript.info/closure",
                  note: "Penjelasan mendalam lexical environment dan closure (referensi tautan).",
                },
              ],
            },
          },
          {
            title: "Manipulasi DOM & Event Delegation yang Aman",
            slug: "dom-manipulation-event-delegation",
            summary:
              "Menangani interaksi klik/input secara efisien dan menghindari celah XSS dari `innerHTML`.",
            estimatedMinutes: 20,
            sourceKeys: ["mdn", "owasp"],
            content: {
              learningObjective:
                "Mampu membaca/mengubah DOM secara aman menggunakan `textContent`, mengelola event form, serta menerapkan event delegation.",
              introduction:
                "Meski React/Next.js menangani sebagian besar pembaruan DOM secara deklaratif, memahami cara kerja native DOM events membuat kamu paham mengapa event bubbling, `preventDefault()`, dan sanitasi input bekerja sebagaimana mestinya.",
              mainExplanation:
                "Saat pengguna mengklik tombol di dalam daftar, event merambat naik ke elemen induknya (event bubbling). Dengan menaruh satu event listener di elemen induk (Event Delegation), kamu bisa menangani ratusan item daftar sekaligus tanpa membebani memori. Untuk keamanan, selalu gunakan `textContent` saat menampilkan input pengguna agar tag `<script>` tidak dieksekusi (mencegah XSS).",
              conceptBreakdown: [
                {
                  title: "`textContent` vs `innerHTML`",
                  detail:
                    "`textContent` memperlakukan string murni sebagai teks aman; `innerHTML` mem-parse HTML dan berbahaya jika menerima input user mentah.",
                },
                {
                  title: "Event Delegation",
                  detail:
                    "Gunakan `event.target.closest('[data-action]')` pada container induk untuk menangani aksi dari elemen dinamis.",
                },
              ],
              practicalExample:
                "Daftar bookmark lesson menangani klik tombol hapus melalui satu listener delegasi dan mencegah submit form memuat ulang halaman lewat `event.preventDefault()`.",
              codeExample: {
                language: "javascript",
                filename: "safe-dom.js",
                code: `const listEl = document.querySelector("#notes-list");

function appendSafeNote(noteText) {
  const li = document.createElement("li");
  // Aman dari XSS: tag HTML akan ditampilkan sebagai teks biasa
  li.textContent = noteText;
  listEl.appendChild(li);
}

listEl?.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-delete-id]");
  if (!btn) return;
  console.log("Hapus catatan ID:", btn.dataset.deleteId);
});`,
                explanation:
                  "Pola `createElement` + `textContent` menutup celah Cross-Site Scripting (XSS) di level DOM.",
              },
              stepByStep: [
                "Pilih elemen secara defensif dengan pengecekan null.",
                "Gunakan `textContent` untuk seluruh data teks dinamis.",
                "Tangani formulir dengan `submit` event (bukan hanya `click` pada tombol) agar tombol Enter tetap bekerja.",
              ],
              commonMistakes: [
                "Menyisipkan input komentar pengguna langsung ke `innerHTML`.",
                "Lupa memanggil `event.preventDefault()` saat memproses form lewat Fetch API.",
              ],
              bestPractices: [
                "Pasang listener pada event `submit` form, bukan hanya klik tombol.",
                "Lepas event listener saat komponen dibongkar untuk mencegah memory leak.",
              ],
              exercise: {
                prompt:
                  "Jelaskan apa yang terjadi jika user mengetik `<img src=x onerror=alert(1)>` pada kolom catatan lalu kode merendernya dengan `innerHTML` vs `textContent`.",
                hint: "Bandingkan perilaku HTML parser pada kedua properti tersebut.",
                expectedOutcome:
                  "Kamu memahami risiko XSS DOM dan mengapa React melakukan auto-escaping secara bawaan.",
              },
              summary:
                "Memahami DOM dan keamanan teks menjaga antarmuka tetap cepat, responsif, dan kebal XSS.",
              furtherReading: [
                {
                  title: "MDN: Introduction to events",
                  url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events",
                  note: "Panduan resmi event bubbling dan delegation.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Asynchronous JavaScript & Fetch Web API",
        description: "Mengelola operasi jaringan, Promise, dan penanganan error tanpa callback hell.",
        lessons: [
          {
            title: "Event Loop, Promise & Async/Await",
            slug: "event-loop-promise-async-await",
            summary:
              "Memahami cara JavaScript single-threaded tetap responsif saat menunggu respons database dan API.",
            estimatedMinutes: 25,
            sourceKeys: ["mdn", "jsinfo"],
            content: {
              learningObjective:
                "Memahami urutan eksekusi Call Stack vs Microtask Queue serta menulis alur asynchronous paralel dengan `async/await` dan `Promise.all`.",
              introduction:
                "JavaScript menjalankan kode pada satu main thread. Jika request jaringan memblokir thread itu, seluruh tombol dan animasi browser akan membeku. Solusinya adalah arsitektur non-blocking asynchronous.",
              mainExplanation:
                "`Promise` merepresentasikan nilai yang akan tersedia di masa depan (`pending`, `fulfilled`, atau `rejected`). Sintaks `async/await` hanyalah pembungkus elegan di atas Promise yang membuat kode asynchronous terbaca seperti kode sinkron. Saat beberapa request tidak saling bergantung, jalankan secara paralel dengan `Promise.all` agar waktu tunggu tidak bertumpuk.",
              conceptBreakdown: [
                {
                  title: "Sequential vs Parallel Await",
                  detail:
                    "Menulis dua `await` berurutan membuat request kedua menunggu yang pertama selesai; `Promise.all([reqA, reqB])` menjalankan keduanya serentak.",
                },
                {
                  title: "Error Handling (`try/catch`)",
                  detail:
                    "Selalu bungkus `await` dengan `try/catch` agar kegagalan jaringan tertangani rapi di UI.",
                },
              ],
              practicalExample:
                "Dashboard siswa memuat daftar kursus terdaftar dan daftar bookmark secara paralel lewat `Promise.all` sehingga halaman tampil 2x lebih cepat.",
              codeExample: {
                language: "typescript",
                filename: "parallel-fetch.ts",
                code: `async function loadDashboardSummary() {
  try {
    const [coursesRes, bookmarksRes] = await Promise.all([
      fetch("/api/courses"),
      fetch("/api/bookmarks"),
    ]);

    if (!coursesRes.ok || !bookmarksRes.ok) {
      throw new Error("Gagal mengambil data dashboard");
    }

    const [courses, bookmarks] = await Promise.all([
      coursesRes.json(),
      bookmarksRes.json(),
    ]);

    return { courses, bookmarks };
  } catch (error) {
    console.error("Dashboard load error:", error);
    throw error;
  }
}`,
                explanation:
                  "Perhatikan bahwa `fetch()` TIDAK otomatis melempar error untuk HTTP 404 atau 500—kita wajib memeriksa `response.ok` secara eksplisit.",
              },
              stepByStep: [
                "Identifikasi operasi async mana yang saling bergantung dan mana yang independen.",
                "Gunakan `Promise.all` untuk request independen.",
                "Selalu periksa `res.ok` sebelum memanggil `res.json()`.",
                "Tampilkan status loading dan pesan error yang informatif pada UI.",
              ],
              commonMistakes: [
                "Mengira `try/catch` pada `fetch()` otomatis menangkap status HTTP 400/500 tanpa cek `res.ok`.",
                "Memakai `await` di dalam `.forEach()` (`.forEach` tidak menunggu Promise; gunakan `for...of` atau `Promise.all(items.map(...))`).",
              ],
              bestPractices: [
                "Gunakan `AbortController` saat membatalkan request pencarian lama agar tidak terjadi race condition.",
                "Selalu tangani 3 state UI: `loading`, `error`, dan `empty`.",
              ],
              exercise: {
                prompt:
                  "Ubah fungsi yang memanggil 3 endpoint API secara berurutan (`await a(); await b(); await c();`) menjadi eksekusi paralel yang tetap aman jika salah satu gagal menggunakan `Promise.allSettled`.",
                hint: "Periksa `result.status === 'fulfilled'` untuk setiap item hasil.",
                expectedOutcome:
                  "Data yang sukses tetap tampil sementara kegagalan parsial dilaporkan dengan aman.",
              },
              summary:
                "Menguasai `async/await`, `Promise.all`, dan pengecekan `res.ok` adalah syarat mutlak komunikasi frontend-backend yang andal.",
              furtherReading: [
                {
                  title: "MDN: Using the Fetch API",
                  url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
                  note: "Panduan resmi penggunaan Fetch API dan penanganan error HTTP.",
                },
              ],
            },
          },
          {
            title: "Desain Konsumsi REST API & Error Recovery di Frontend",
            slug: "konsumsi-rest-api-error-recovery",
            summary:
              "Menyusun helper API client terpusat dengan timeout, validasi response, dan UX feedback jelas.",
            estimatedMinutes: 20,
            sourceKeys: ["mdn", "webdev"],
            content: {
              learningObjective:
                "Mampu membangun wrapper API client yang konsisten untuk request GET/POST/PATCH/DELETE dan mengelola state error secara ramah pengguna.",
              introduction:
                "Ketika aplikasi tumbuh menjadi belasan halaman, menulis blok `fetch` berulang dengan header JSON dan parsing error yang berbeda-beda akan membuat bug sulit dilacak.",
              mainExplanation:
                "Membuat satu helper `apiRequest<T>(url, options)` memusatkan pengaturan `Content-Type: application/json`, parsing pesan error JSON dari server, serta penanganan redirect saat sesi 401 kedaluwarsa.",
              conceptBreakdown: [
                {
                  title: "Kontrak Error Konsisten",
                  detail:
                    "Pastikan backend selalu mengembalikan format `{ error: string }` sehingga frontend tahu persis pesan apa yang harus ditampilkan.",
                },
                {
                  title: "Optimistic vs Pessimistic Update",
                  detail:
                    "Untuk tombol bookmark atau checklist selesai, tampilkan feedback cepat lalu sinkronkan dengan response database.",
                },
              ],
              practicalExample:
                "Tombol 'Tandai Selesai' pada Learning Player mengirim `POST /api/learn/progress`, menampilkan state loading singkat, lalu memperbarui progress bar secara real-time.",
              codeExample: {
                language: "typescript",
                filename: "api-client.ts",
                code: `export async function apiJson<T>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || \`Request gagal (\${res.status})\`);
  }
  return data as T;
}`,
                explanation:
                  "Wrapper kecil ini menstandarkan header JSON dan langsung menerjemahkan status error HTTP menjadi Error JavaScript bermakna.",
              },
              stepByStep: [
                "Buat fungsi helper `apiJson` di `src/lib/`.",
                "Gunakan helper pada aksi enroll, simpan catatan, dan submit kuis.",
                "Tampilkan pesan error tepat di dekat tombol atau form terkait.",
              ],
              commonMistakes: [
                "Menelan error secara diam-diam di blok `catch {}` tanpa memberi tahu pengguna.",
                "Lupa mendisable tombol submit saat request masih berjalan sehingga tercipta data duplikat.",
              ],
              bestPractices: [
                "Selalu sediakan tombol aksi ulang (retry) atau pesan perbaikan spesifik saat request gagal.",
              ],
              exercise: {
                prompt:
                  "Tambahkan dukungan timeout 10 detik menggunakan `AbortController` ke dalam fungsi `apiJson` di atas.",
                hint: "Gunakan `setTimeout(() => controller.abort(), 10000)` dan bersihkan dengan `clearTimeout` di blok `finally`.",
                expectedOutcome:
                  "Request yang menggantung otomatis dibatalkan dengan pesan error yang rapi.",
              },
              summary:
                "Layer API client yang bersih menjaga interaksi frontend-backend tetap stabil, aman, dan mudah dirawat.",
              furtherReading: [
                {
                  title: "MDN: AbortController",
                  url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController",
                  note: "Dokumentasi pembatalan request Fetch API.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "typescript",
    title: "TypeScript Praktis untuk Fullstack Engineer",
    slug: "typescript-praktis-fullstack",
    summary:
      "Cegah bug runtime sebelum kode dijalankan lewat strict typing, interfaces, discriminated unions, generics, dan TypeScript + React.",
    description:
      "TypeScript adalah standar industri untuk proyek React, Next.js, dan Node.js modern. Kursus ini fokus pada TypeScript pragmatis yang langsung dipakai sehari-hari: memodelkan entitas database, mengetik API payload, memanfaatkan utility types, hingga menulis komponen React yang type-safe.",
    thumbnailStyle: "indigo",
    difficulty: "intermediate",
    prerequisites: ["JavaScript Modern: Fundamental, DOM & Asynchronous"],
    outcomes: [
      "Mengonfigurasi `strict: true` dan membaca pesan error compiler TypeScript secara efektif",
      "Memodelkan domain aplikasi menggunakan `interface`, `type`, dan Discriminated Unions",
      "Menulis fungsi dan helper API reusable menggunakan Generics & Utility Types (`Pick`, `Omit`, `Partial`, `Record`)",
      "Mengetik props, state, dan event handler komponen React tanpa `any`",
    ],
    stack: ["TypeScript 5", "Generics", "Strict Mode", "React TS"],
    tags: ["TypeScript", "Types", "Fullstack"],
    finalProjectSummary:
      "Mengubah modul API dan komponen katalog JavaScript menjadi 100% strict TypeScript bebas `any` dengan nol error `tsc --noEmit`.",
    modules: [
      {
        title: "Sistem Tipe & Pemodelan Domain",
        description: "Merancang kontrak data antara database, backend API, dan komponen UI.",
        lessons: [
          {
            title: "Type System, Interfaces & Discriminated Unions",
            slug: "type-system-interfaces-unions",
            summary:
              "Memodelkan state UI dan entitas LMS agar state mustahil tidak bisa terjadi di kompilasi.",
            estimatedMinutes: 22,
            isPreview: true,
            sourceKeys: ["typescript"],
            content: {
              learningObjective:
                "Mampu mendesain tipe data domain menggunakan `interface`, union types, dan discriminated unions untuk state UI yang anti-bug.",
              introduction:
                "Salah satu sumber bug terbesar di JavaScript adalah `Cannot read properties of undefined`. TypeScript menangkap kesalahan struktur data tersebut langsung di editor sebelum kode sempat di-deploy.",
              mainExplanation:
                "Alih-alih memakai boolean terpisah seperti `isLoading`, `isError`, dan `data` yang bisa saling bertabrakan (misal `isLoading: true` sekaligus `isError: true`), gunakan **Discriminated Union** berbasis properti `status`. TypeScript otomatis melakukan *type narrowing* saat kamu memeriksa `state.status`.",
              conceptBreakdown: [
                {
                  title: "Type Narrowing",
                  detail:
                    "Compiler mempersempit tipe secara otomatis di dalam blok `if` atau `switch` berdasarkan properti pembeda (`status`).",
                },
                {
                  title: "`unknown` vs `any`",
                  detail:
                    "`any` mematikan seluruh perlindungan tipe; `unknown` memaksa kamu memvalidasi bentuk data dulu sebelum memakainya.",
                },
              ],
              practicalExample:
                "Status submit kuis dimodelkan sebagai union `'idle' | 'submitting' | 'graded' | 'error'`, sehingga skor hanya diakses saat status benar-benar `'graded'`.",
              codeExample: {
                language: "typescript",
                filename: "discriminated-union.ts",
                code: `type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

function renderStatus(state: FetchState<string[]>): string {
  switch (state.status) {
    case "idle":
      return "Siap memuat kursus";
    case "loading":
      return "Memuat data...";
    case "error":
      return \`Gagal: \${state.message}\`;
    case "success":
      return \`Ditemukan \${state.data.length} kursus\`;
  }
}`,
                explanation:
                  "Di dalam `case 'success'`, TypeScript menjamin `state.data` pasti tersedia tanpa perlu tanda seru `!` atau casting paksa.",
              },
              stepByStep: [
                "Aktifkan `\"strict\": true` di `tsconfig.json`.",
                "Definisikan kontrak entitas bersama di `src/types/`.",
                "Ganti kombinasi boolean state ambigu dengan Discriminated Union.",
              ],
              commonMistakes: [
                "Menaburkan `as any` hanya untuk membungkam garis merah compiler.",
                "Mengira TypeScript otomatis memvalidasi JSON runtime dari user—validasi runtime tetap wajib di boundary API!",
              ],
              bestPractices: [
                "Validasi payload API di server dengan helper validator lalu kembalikan tipe sempit yang terjamin.",
                "Jalankan `npm run typecheck` (`tsc --noEmit`) sebelum setiap commit.",
              ],
              exercise: {
                prompt:
                  "Buat tipe Discriminated Union `LessonStatus` untuk status editorial `draft`, `review` (punya `reviewerName`), `published` (punya `publishedAt`), dan `archived` (punya `reason`).",
                hint: "Gunakan properti `status` sebagai penanda pada keempat cabang union.",
                expectedOutcome:
                  "Setiap cabang hanya mewajibkan field yang relevan untuk status tersebut.",
              },
              summary:
                "Discriminated Union dan `strict: true` membuat compiler bertindak sebagai pair-programmer yang menjaga integritas kode sepanjang waktu.",
              furtherReading: [
                {
                  title: "TypeScript Handbook: Narrowing",
                  url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
                  note: "Dokumentasi resmi TypeScript oleh Microsoft (Apache 2.0).",
                },
              ],
            },
          },
          {
            title: "Generics & Utility Types dalam Proyek Nyata",
            slug: "generics-utility-types",
            summary:
              "Mengurangi duplikasi tipe dengan `Partial`, `Pick`, `Omit`, `Record`, dan Generic API response.",
            estimatedMinutes: 20,
            sourceKeys: ["typescript"],
            content: {
              learningObjective:
                "Mampu menulis fungsi generic dan menurunkan tipe DTO update/create dari tipe entitas utama menggunakan Utility Types.",
              introduction:
                "Jika kamu menyalin-tempel interface `Course` menjadi `CourseCreate`, `CourseUpdate`, dan `CourseCard` secara manual, perubahan satu kolom di database akan menimbulkan ketidaksinkronan.",
              mainExplanation:
                "Utility Types bawaan TypeScript memungkinkan kamu menurunkan tipe baru langsung dari satu sumber kebenaran (*single source of truth*): `Omit<Course, 'id' | 'createdAt'>` untuk payload pembuatan data, `Partial<...>` untuk payload PATCH, dan `Pick<Course, 'id' | 'title' | 'slug'>` untuk ringkasan kartu.",
              conceptBreakdown: [
                {
                  title: "Generics (`<T>`)",
                  detail:
                    "Parameter tipe agar satu struktur (misal `PaginatedResult<T>`) bisa dipakai ulang untuk Courses, Users, maupun Projects dengan tetap menjaga autocomplete.",
                },
                {
                  title: "Utility Types",
                  detail:
                    "`Pick`, `Omit`, `Partial`, `Required`, `Readonly`, dan `Record<K, V>` menghilangkan boilerplate tipe.",
                },
              ],
              practicalExample:
                "Endpoint `/api/courses` dan `/api/admin/users` memakai satu kontrak generic `PaginatedResponse<T>` yang seragam.",
              codeExample: {
                language: "typescript",
                filename: "generics-dto.ts",
                code: `interface CourseEntity {
  id: number;
  title: string;
  slug: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  status: "draft" | "review" | "published" | "archived";
}

type CreateCourseDto = Omit<CourseEntity, "id">;
type UpdateCourseDto = Partial<CreateCourseDto>;

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}`,
                explanation:
                  "Jika nanti kolom `difficulty` ditambah atau diubah pada `CourseEntity`, `CreateCourseDto` dan `UpdateCourseDto` otomatis ikut ter-update.",
              },
              stepByStep: [
                "Definisikan tipe entitas induk secara lengkap.",
                "Turunkan tipe form/API menggunakan `Pick`, `Omit`, dan `Partial`.",
                "Gunakan `Record<DifficultyLevel, string>` untuk pemetaan label atau warna badge agar semua enum pasti tercakup.",
              ],
              commonMistakes: [
                "Membuat generic berlapis-lapis yang sulit dibaca padahal tipe eksplisit sederhana sudah cukup.",
              ],
              bestPractices: [
                "Gunakan `Record<UnionType, Value>` agar TypeScript mengingatkan jika ada status/enum baru yang belum diberi label UI.",
              ],
              exercise: {
                prompt:
                  "Buat tipe `PaginatedResponse<T>` dan fungsi `paginate<T>(items: T[], page: number, pageSize: number): PaginatedResponse<T>`.",
                hint: "Hitung `offset = (page - 1) * pageSize` dan potong array dengan `.slice()`.",
                expectedOutcome:
                  "Fungsi bekerja untuk array tipe apa pun sambil mempertahankan tipe elemen `items`.",
              },
              summary:
                "Generics dan Utility Types menjaga tipe tetap DRY (Don't Repeat Yourself) dan sinkron antara backend dan frontend.",
              furtherReading: [
                {
                  title: "TypeScript Utility Types Reference",
                  url: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
                  note: "Daftar resmi seluruh Utility Types TypeScript.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "TypeScript bersama React & API Boundary",
        description: "Mengetik komponen, form events, dan validasi payload API secara aman.",
        lessons: [
          {
            title: "TypeScript untuk Komponen React, Hooks & Event Handler",
            slug: "typescript-react-hooks-events",
            summary:
              "Pola pengetikan props, `useState`, form events, dan reusable UI component yang bersih.",
            estimatedMinutes: 20,
            sourceKeys: ["typescript", "react"],
            content: {
              learningObjective:
                "Mampu mengetik props komponen React, generic state, dan DOM event handler (`FormEvent`, `ChangeEvent`) secara idiomatis.",
              introduction:
                "Menggabungkan React dan TypeScript membuat refactor UI skala besar jauh lebih tenang—begitu kamu mengganti nama prop, semua file pemanggil yang terdampak langsung ditandai.",
              mainExplanation:
                "Definisikan `interface` eksplisit untuk props komponen, gunakan `React.ReactNode` untuk `children`, dan manfaatkan inferensi tipe otomatis pada `useState(false)` (berikan generic `useState<string | null>(null)` hanya jika nilai awalnya `null` atau array kosong).",
              conceptBreakdown: [
                {
                  title: "Extending Native HTML Props",
                  detail:
                    "`React.ButtonHTMLAttributes<HTMLButtonElement>` memungkinkan komponen tombol menerima `disabled`, `aria-label`, dan `type` secara native.",
                },
                {
                  title: "Event Types",
                  detail:
                    "Gunakan `React.FormEvent<HTMLFormElement>` untuk `onSubmit` dan `React.ChangeEvent<HTMLInputElement>` untuk `onChange`.",
                },
              ],
              practicalExample:
                "Komponen filter katalog di StackCraft mengetik callback `onFilterChange(next: CatalogFilterState)` sehingga salah ketik nama filter langsung terdeteksi.",
              codeExample: {
                language: "tsx",
                filename: "typed-button.tsx",
                code: `import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  loading?: boolean;
  children: ReactNode;
}

export function ActionButton({
  variant = "primary",
  loading = false,
  disabled,
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button disabled={disabled || loading} data-variant={variant} {...rest}>
      {loading ? "Memproses..." : children}
    </button>
  );
}`,
                explanation:
                  "Mewarisi `ButtonHTMLAttributes` menjaga aksesibilitas dan fleksibilitas tombol tanpa harus mendeklarasikan ulang puluhan atribut standar HTML.",
              },
              stepByStep: [
                "Buat interface props di atas setiap komponen.",
                "Beri tipe eksplisit pada `useState` yang dimulai dari `null` atau `[]`.",
                "Hindari `React.FC` jika tidak perlu—cukup fungsi biasa dengan tipe props langsung.",
              ],
              commonMistakes: [
                "Mengetik event handler sebagai `(e: any)` padahal React sudah menyediakan tipe spesifiknya.",
              ],
              bestPractices: [
                "Gunakan `import type { ... }` untuk impor yang murni dipakai pada tahap kompilasi tipe.",
              ],
              exercise: {
                prompt:
                  "Tulis interface props untuk komponen `<CourseBadge difficulty={...} />` yang hanya menerima `'beginner' | 'intermediate' | 'advanced'`.",
                hint: "Gabungkan dengan `Record<DifficultyLevel, string>` untuk label Bahasa Indonesia.",
                expectedOutcome:
                  "Compiler menolak string bebas seperti `'mudah'` dan hanya menerima 3 level valid.",
              },
              summary:
                "Kombinasi TypeScript + React mengubah refactoring komponen dari aktivitas menegangkan menjadi proses yang terprediksi.",
              furtherReading: [
                {
                  title: "React Docs: Using TypeScript",
                  url: "https://react.dev/learn/typescript",
                  note: "Panduan resmi TypeScript di dokumentasi React (MIT).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "frontend-development",
    title: "Frontend Modern dengan React 19 & Next.js App Router",
    slug: "frontend-react-nextjs-app-router",
    summary:
      "Bangun aplikasi web fullstack cepat menggunakan arsitektur komponen React, Hooks, Next.js App Router, Server Components, dan autentikasi UI.",
    description:
      "Pelajari cara membangun aplikasi web modern dengan React 19 dan Next.js App Router secara benar—bukan sekadar melempar `'use client'` ke semua file. Kamu akan menguasai pemisahan Server vs Client Components, state management yang bersih, routing dinamis `[slug]`, data fetching server-side, dan optimasi performa.",
    thumbnailStyle: "sky",
    difficulty: "intermediate",
    prerequisites: ["TypeScript Praktis untuk Fullstack Engineer"],
    outcomes: [
      "Merancang arsitektur komponen React modular dengan komposisi bersih",
      "Menguasai `useState`, `useEffect` (dan kapan TIDAK memakainya), serta derived state",
      "Membedakan Server Components (RSC) dan Client Components di Next.js App Router",
      "Membangun halaman dinamis `/courses/[slug]`, form interaktif, dan proteksi rute autentikasi",
    ],
    stack: ["React 19", "Next.js 15", "App Router", "TypeScript", "Tailwind CSS"],
    tags: ["React", "Next.js", "Frontend", "SSR"],
    finalProjectSummary:
      "Membangun modul Katalog Kursus & Learning Workspace interaktif lengkap dengan filter URL query, Focus Mode, dan penyimpanan progress ke backend.",
    modules: [
      {
        title: "Arsitektur Komponen React & State Management",
        description: "Pola berpikir deklaratif React agar UI selalu sinkron dengan data.",
        lessons: [
          {
            title: "Thinking in React: Komposisi, Props & Derived State",
            slug: "thinking-in-react-derived-state",
            summary:
              "Menghindari state duplikat dan `useEffect` tak perlu dengan menghitung state turunan langsung saat render.",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["react"],
            content: {
              learningObjective:
                "Mampu memisahkan minimal state dari derived state agar komponen bebas bug sinkronisasi dan re-render berlebihan.",
              introduction:
                "Kesalahan paling umum pemula React adalah menyalin props ke dalam `useState` lalu mencoba menyinkronkannya kembali memakai `useEffect`. Pola itu menciptakan render ganda dan state basi.",
              mainExplanation:
                "Rumus emas React: **simpan hanya state minimal yang tidak bisa dihitung dari state/props lain**. Daftar kursus hasil filter, jumlah lesson selesai, dan persentase progress seharusnya dihitung langsung saat render (derived state), bukan disimpan di state terpisah.",
              conceptBreakdown: [
                {
                  title: "Minimal State",
                  detail:
                    "Simpan `searchQuery` dan `selectedDifficulty` di state; hitung `filteredCourses` langsung dari keduanya.",
                },
                {
                  title: "Lifting State Up",
                  detail:
                    "Ketika dua komponen bersaudara perlu berbagi data (misal tombol Mark Complete dan progress bar sidebar), naikkan state ke parent terdekat.",
                },
              ],
              practicalExample:
                "Di halaman katalog, mengubah kata pencarian langsung menghitung ulang daftar yang tampil tanpa satu baris pun `useEffect`.",
              codeExample: {
                language: "tsx",
                filename: "derived-filter.tsx",
                code: `import { useState } from "react";

interface Item { id: number; title: string; difficulty: string }

export function CourseFilterList({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("all");

  // Derived state: tidak butuh useEffect atau state tambahan!
  const visibleItems = items.filter((item) => {
    const matchText = item.title.toLowerCase().includes(query.toLowerCase());
    const matchLevel = level === "all" || item.difficulty === level;
    return matchText && matchLevel;
  });

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari kursus..."
      />
      <p>Menampilkan {visibleItems.length} dari {items.length} kursus</p>
    </div>
  );
}`,
                explanation:
                  "Karena `visibleItems` dihitung langsung dari `items`, `query`, dan `level`, UI dijamin selalu konsisten dalam satu kali render.",
              },
              stepByStep: [
                "Daftar semua nilai dinamis pada komponen.",
                "Coret nilai yang bisa dihitung dari props atau state lain.",
                "Gunakan `useEffect` hanya untuk sinkronisasi dengan sistem eksternal (API, timer, event browser).",
              ],
              commonMistakes: [
                "Menyimpan `filteredItems` di `useState` terpisah dan memperbaruinya via `useEffect`.",
                "Menggunakan indeks array sebagai `key` pada daftar yang bisa difilter atau diurutkan ulang.",
              ],
              bestPractices: [
                "Selalu gunakan ID stabil (`course.id`) sebagai `key` elemen list.",
                "Baca panduan resmi React 'You Might Not Need an Effect' sebagai acuan utama.",
              ],
              exercise: {
                prompt:
                  "Diberikan array `lessons` (`{ id, completed }`), hitung `completedCount` dan `percent` sebagai derived values tanpa `useState` tambahan.",
                hint: "Tangani kasus `lessons.length === 0` agar tidak menghasilkan `NaN`.",
                expectedOutcome:
                  "Persentase otomatis berubah akurat begitu status 1 lesson diperbarui.",
              },
              summary:
                "Semakin sedikit state yang kamu duplikasi, semakin sedikit bug yang bisa muncul di aplikasi React.",
              furtherReading: [
                {
                  title: "React Docs: You Might Not Need an Effect",
                  url: "https://react.dev/learn/you-might-not-need-an-effect",
                  note: "Artikel wajib dari dokumentasi resmi React.",
                },
              ],
            },
          },
          {
            title: "Custom Hooks & Pengelolaan Form Interaktif",
            slug: "custom-hooks-form-interaktif",
            summary:
              "Mengekstrak logika reusable menjadi custom hook dan membangun UX form dengan validasi jelas.",
            estimatedMinutes: 20,
            sourceKeys: ["react"],
            content: {
              learningObjective:
                "Mampu mengekstrak logika stateful yang berulang menjadi Custom Hook dan membangun form dengan status submit, validasi inline, serta feedback jelas.",
              introduction:
                "Saat beberapa halaman sama-sama membutuhkan logika seperti menyimpan preferensi tema, debounce pencarian, atau toggle modal, Custom Hook menjaga kode tetap bersih tanpa mengulang boilerplate.",
              mainExplanation:
                "Custom Hook hanyalah fungsi JavaScript yang diawali kata `use` dan boleh memanggil hook React lain di dalamnya. Untuk form produksi, pastikan selalu ada label terlihat, pesan error dekat field terkait, status tombol disabled saat loading, dan feedback sukses.",
              conceptBreakdown: [
                {
                  title: "Custom Hook (`useDebounce`)",
                  detail:
                    "Menunda pemanggilan API pencarian beberapa ratus milidetik setelah pengguna berhenti mengetik untuk menghemat beban server.",
                },
                {
                  title: "Controlled Form UX",
                  detail:
                    "Menampilkan error validasi spesifik per field dan tetap menjaga input pengguna tidak hilang saat server mengembalikan 422.",
                },
              ],
              practicalExample:
                "Editor Catatan Pribadi pada Learning Player menyimpan isi catatan ke database dan menampilkan timestamp 'Tersimpan' secara jelas.",
              codeExample: {
                language: "ts",
                filename: "useDebounce.ts",
                code: `import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}`,
                explanation:
                  "Cleanup function `clearTimeout` membatalkan timer sebelumnya setiap kali pengguna mengetik karakter baru.",
              },
              stepByStep: [
                "Identifikasi logika stateful yang dipakai di lebih dari 2 komponen.",
                "Pindahkan ke fungsi `use...` di `src/hooks/`.",
                "Selalu bersihkan timer atau listener di return callback `useEffect`.",
              ],
              commonMistakes: [
                "Memanggil Hook di dalam kondisi `if` atau loop (melanggar Rules of Hooks).",
              ],
              bestPractices: [
                "Beri nama deskriptif dan kembalikan tipe eksplisit dari setiap Custom Hook.",
              ],
              exercise: {
                prompt:
                  "Gunakan `useDebounce` pada input pencarian katalog sehingga request ke `/api/courses?q=...` hanya dikirim 300ms setelah user berhenti mengetik.",
                hint: "Masukkan `debouncedQuery` ke dependency array fetch.",
                expectedOutcome:
                  "Mengetik kata 'laravel' hanya memicu 1 request API, bukan 7 request.",
              },
              summary:
                "Custom Hooks adalah cara paling idiomatis di React untuk berbagi perilaku stateful tanpa mewarisi hierarki komponen rumit.",
              furtherReading: [
                {
                  title: "React Docs: Reusing Logic with Custom Hooks",
                  url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
                  note: "Panduan resmi Custom Hooks dari React.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Next.js App Router: Server & Client Rendering",
        description: "Menggabungkan kecepatan Server Components dengan interaktivitas Client Components.",
        lessons: [
          {
            title: "Server Components vs Client Components di App Router",
            slug: "server-vs-client-components-nextjs",
            summary:
              "Strategi menentukan batas `'use client'` agar halaman cepat, SEO kuat, dan aman mengakses database.",
            estimatedMinutes: 25,
            sourceKeys: ["nextjs", "react"],
            content: {
              learningObjective:
                "Memahami perbedaan eksekusi Server Component dan Client Component serta pola menyisipkan pulau interaktif ('use client') di dalam halaman server.",
              introduction:
                "Di Next.js App Router, setiap file di dalam folder `app/` secara default adalah **React Server Component (RSC)**. Artinya, kode tersebut berjalan di server, tidak masuk ke JavaScript bundle browser, dan boleh membaca database secara langsung.",
              mainExplanation:
                "Gunakan Server Component untuk mengambil data awal (katalog kursus, detail lesson, metadata SEO). Tambahkan `'use client'` hanya pada bagian kecil yang benar-benar memerlukan interaktivitas browser seperti state form, accordion, focus mode toggle, atau editor catatan. Pola ini memperkecil ukuran JS klien dan mempercepat Time to Interactive.",
              conceptBreakdown: [
                {
                  title: "Server Component (Default)",
                  detail:
                    "Bisa `async`, baca DB/cookie server secara aman, menghasilkan HTML siap tampil untuk SEO.",
                },
                {
                  title: "Client Component (`'use client'`)",
                  detail:
                    "Wajib untuk `useState`, `useEffect`, `onClick`, dan API browser (`localStorage`, `window`).",
                },
              ],
              practicalExample:
                "Halaman `/courses/[slug]` di StackCraft merender deskripsi, silabus, dan metadata di Server Component, lalu menyisipkan komponen kecil `<EnrollButton />` sebagai Client Component.",
              codeExample: {
                language: "tsx",
                filename: "app/courses/[slug]/page.tsx",
                code: `import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/lms-service";
import { EnrollButton } from "@/components/EnrollButton";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <main>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      {/* Hanya tombol interaktif yang menjadi Client Component */}
      <EnrollButton courseId={course.id} courseSlug={course.slug} />
    </main>
  );
}`,
                explanation:
                  "Data diambil langsung di server tanpa loading spinner kosong, sementara interaktivitas tetap responsif lewat pulau Client Component.",
              },
              stepByStep: [
                "Mulai semua `page.tsx` dan `layout.tsx` sebagai Server Component.",
                "Ekstrak bagian interaktif (filter, form, modal) ke folder `src/components/` dengan `'use client'`.",
                "Kirim hanya data serializable (plain object/string/number) dari Server ke Client Component.",
              ],
              commonMistakes: [
                "Menaruh `'use client'` di `layout.tsx` paling atas sehingga seluruh aplikasi berubah menjadi client-rendered.",
                "Mengimpor modul server (`node:sqlite` atau `fs`) ke dalam file `'use client'`.",
              ],
              bestPractices: [
                "Dorong `'use client'` sedalam mungkin ke daun (leaf components).",
                "Gunakan `notFound()` dari `next/navigation` untuk slug yang tidak ada di database.",
              ],
              exercise: {
                prompt:
                  "Rancang pemisahan Server vs Client Component untuk halaman `/learn/[courseSlug]/[lessonSlug]` yang memiliki materi bacaan, sidebar modul, editor catatan, dan tombol tandai selesai.",
                hint: "Baca data lesson + notes awal di Server Component, lalu kirim sebagai props ke Client Workspace.",
                expectedOutcome:
                  "Arsitektur jelas dengan bundle klien minimal dan muat halaman instan.",
              },
              summary:
                "Memahami batas Server dan Client Component adalah kunci utama menulis aplikasi Next.js 15 yang cepat, aman, dan rapi.",
              furtherReading: [
                {
                  title: "Next.js Docs: Server and Client Components",
                  url: "https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns",
                  note: "Pola komposisi resmi Next.js App Router (MIT).",
                },
              ],
            },
          },
          {
            title: "Route Handlers, Dynamic Routes & Proteksi Sesi",
            slug: "route-handlers-proteksi-sesi",
            summary:
              "Membangun endpoint REST API di Next.js dan mengamankan halaman `/dashboard` serta `/admin` berdasarkan role.",
            estimatedMinutes: 20,
            sourceKeys: ["nextjs", "owasp"],
            content: {
              learningObjective:
                "Mampu membangun Route Handler (`route.ts`) dengan validasi input dan melindungi halaman privat lewat verifikasi sesi di server.",
              introduction:
                "Menyembunyikan tombol Admin di navbar saja BUKAN keamanan. Proteksi wajib ditegakkan di sisi server baik pada halaman maupun API endpoint.",
              mainExplanation:
                "Di Next.js App Router, file `route.ts` mengekspor handler `GET`, `POST`, `PATCH`, `DELETE`. Setiap handler mutasi harus memeriksa sesi cookie `HttpOnly`, memverifikasi role pengguna (`admin`/`instructor`), memeriksa origin request, dan memvalidasi payload sebelum menyentuh database.",
              conceptBreakdown: [
                {
                  title: "Server-Side Redirect Guard",
                  detail:
                    "Pada `app/admin/page.tsx`, panggil `getCurrentUser()` di server; jika belum login redirect ke `/login`, jika bukan admin tampilkan status 403 / redirect.",
                },
                {
                  title: "API Authorization Check",
                  detail:
                    "API mengembalikan `401 Unauthorized` jika belum login dan `403 Forbidden` jika role tidak berhak.",
                },
              ],
              practicalExample:
                "Endpoint `POST /api/admin/courses` menolak pengguna dengan role `student` dengan status `403 Forbidden` meskipun mereka mengirim request langsung via `curl` atau Postman.",
              codeExample: {
                language: "ts",
                filename: "app/api/admin/courses/route.ts",
                code: `import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan" }, { status: 401 });
  }
  if (!canManageContent(user)) {
    return NextResponse.json({ error: "Akses ditolak" }, { status: 403 });
  }

  const body = await request.json();
  // Validasi body sebelum insert ke SQL...
  return NextResponse.json({ ok: true, title: body.title }, { status: 201 });
}`,
                explanation:
                  "Pengecekan `401` dan `403` dilakukan paling awal sebelum logika bisnis atau query database dijalankan.",
              },
              stepByStep: [
                "Buat helper `getCurrentUser()` yang memverifikasi token sesi dari database.",
                "Terapkan guard yang sama pada halaman privat (`page.tsx`) dan semua Route Handler privat (`route.ts`).",
                "Uji akses langsung endpoint admin menggunakan akun student untuk memastikan balasan 403.",
              ],
              commonMistakes: [
                "Hanya mengecek login di client-side `useEffect`, sementara API tetap terbuka untuk siapa saja.",
              ],
              bestPractices: [
                "Bedakan selalu `401` (belum login) dan `403` (sudah login tetapi tidak punya izin).",
              ],
              exercise: {
                prompt:
                  "Tulis daftar 4 endpoint API pada aplikasi LMS beserta status HTTP yang tepat saat diakses oleh guest, student, dan admin.",
                hint: "Cakup `/api/courses`, `/api/learn/progress`, `/api/notes`, dan `/api/admin/courses`.",
                expectedOutcome:
                  "Matriks otorisasi jelas tanpa celah Broken Access Control.",
              },
              summary:
                "Keamanan dimulai dari server: setiap pintu masuk data harus memverifikasi identitas dan hak akses terlebih dahulu.",
              furtherReading: [
                {
                  title: "Next.js Docs: Route Handlers",
                  url: "https://nextjs.org/docs/app/building-your-application/routing/route-handlers",
                  note: "Panduan resmi API Route Handlers Next.js.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "backend-development",
    title: "Backend REST API dengan Node.js, Express & Auth",
    slug: "backend-nodejs-express-rest-api",
    summary:
      "Rancang backend scalable memakai Node.js & Express: arsitektur layered, middleware, validasi, session/JWT auth, RBAC, dan error handling.",
    description:
      "Jalur backend JavaScript/TypeScript dari fundamental runtime Node.js hingga membangun REST API siap produksi. Kamu akan belajar siklus middleware Express, desain endpoint RESTful yang konsisten, hashing password modern (`scrypt`/`argon2`), session & RBAC, rate limiting, serta centralized error handling.",
    thumbnailStyle: "emerald",
    difficulty: "intermediate",
    prerequisites: ["JavaScript Modern: Fundamental, DOM & Asynchronous"],
    outcomes: [
      "Merancang struktur folder backend berlapis (Routes → Controllers → Services → Repositories)",
      "Membangun middleware autentikasi, otorisasi RBAC, logging, dan rate limiting di Express",
      "Mengamankan password dengan salted hashing modern dan manajemen sesi tahan serangan",
      "Menangani validasi input dan centralized error handler tanpa membocorkan stack trace di production",
    ],
    stack: ["Node.js", "Express.js", "REST API", "Auth & RBAC", "SQL"],
    tags: ["Node.js", "Express", "Backend", "REST API", "Security"],
    finalProjectSummary:
      "Membangun REST API manajemen kursus & enrollment lengkap dengan autentikasi, role admin/student, pagination, dan automated integration tests.",
    modules: [
      {
        title: "Arsitektur REST API & Pipeline Middleware Express",
        description: "Menyusun endpoint yang bersih, tervalidasi, dan mudah dirawat.",
        lessons: [
          {
            title: "Desain RESTful API, Middleware & Centralized Error Handling",
            slug: "rest-api-middleware-error-handling",
            summary:
              "Memahami alur `req -> middleware -> handler -> errorMiddleware` agar kode backend tetap rapi.",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["nodejs", "express"],
            content: {
              learningObjective:
                "Mampu merancang URI RESTful yang konsisten, menulis middleware Express, dan menerapkan centralized error handler.",
              introduction:
                "Backend yang berantakan biasanya menumpuk validasi, query SQL, auth, dan formatting JSON di satu fungsi route sepanjang 200 baris. Memisahkan tanggung jawab lewat middleware dan layer service membuat backend mudah dites.",
              mainExplanation:
                "Dalam desain RESTful, URL merepresentasikan *resource* (kata benda jamak seperti `/api/courses`, `/api/courses/:slug/enroll`), sementara HTTP Method menentukan aksinya (`GET`, `POST`, `PATCH`, `DELETE`). Middleware di Express berjalan berurutan: parsing JSON → logging → rate limit → verifikasi auth → controller → error handler (4 parameter `(err, req, res, next)`).",
              conceptBreakdown: [
                {
                  title: "Middleware Chain",
                  detail:
                    "Fungsi perantara yang bisa memodifikasi `req`/`res`, menghentikan request lebih awal (misal 401/429), atau meneruskannya dengan `next()`.",
                },
                {
                  title: "Centralized Error Handler",
                  detail:
                    "Menangkap seluruh error operasional di satu titik, mencatat log lengkap di server, dan mengirim pesan aman ke client.",
                },
              ],
              practicalExample:
                "Semua endpoint mutasi dilindungi oleh middleware `requireAuth` dan `validateBody`, sehingga controller hanya fokus pada aturan bisnis.",
              codeExample: {
                language: "typescript",
                filename: "express-error-middleware.ts",
                code: `import type { NextFunction, Request, Response } from "express";

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  console.error("Unhandled server error:", err);
  return res.status(500).json({ error: "Terjadi kesalahan internal server." });
}`,
                explanation:
                  "Dengan memisahkan `AppError` (kesalahan operasional yang aman ditampilkan) dari error tak terduga, stack trace sensitif tidak pernah bocor ke pengguna.",
              },
              stepByStep: [
                "Rancang kontrak URL dan response JSON sebelum menulis kode route.",
                "Pisahkan logika database ke modul repository agar route tetap ramping.",
                "Pasang middleware error handler di baris paling akhir konfigurasi Express.",
              ],
              commonMistakes: [
                "Menulis nama endpoint berbasis kata kerja seperti `POST /api/deleteCourseById` ketimbang `DELETE /api/courses/:id`.",
                "Mengirim objek `err.stack` mentah ke client di lingkungan production.",
              ],
              bestPractices: [
                "Selalu batasi ukuran body JSON (`express.json({ limit: '1mb' })`) untuk mencegah serangan payload besar.",
                "Gunakan pagination (`page`, `limit`) pada setiap endpoint koleksi data.",
              ],
              exercise: {
                prompt:
                  "Rancang 5 endpoint RESTful untuk fitur `notes` (lihat daftar catatan user, buat/ubah catatan lesson, hapus catatan) lengkap dengan method dan status code sukses/gagal.",
                hint: "Gunakan resource `/api/notes` dan `/api/notes/:id`.",
                expectedOutcome:
                  "Spesifikasi endpoint RESTful yang jelas dan konsisten.",
              },
              summary:
                "Struktur middleware dan error handling terpusat adalah pembeda utama antara skrip backend coba-coba dan API siap produksi.",
              furtherReading: [
                {
                  title: "Express.js Guide: Error Handling",
                  url: "https://expressjs.com/en/guide/error-handling.html",
                  note: "Panduan resmi middleware & error handling Express (CC BY-SA 3.0).",
                },
              ],
            },
          },
          {
            title: "Autentikasi Aman, Password Hashing & RBAC",
            slug: "autentikasi-hashing-rbac",
            summary:
              "Mengimplementasikan hashing `scrypt`, cookie `HttpOnly`, proteksi brute-force, dan Role-Based Access Control.",
            estimatedMinutes: 25,
            sourceKeys: ["nodejs", "owasp"],
            content: {
              learningObjective:
                "Mampu mengimplementasikan alur registrasi, login, session management, dan RBAC sesuai standar OWASP.",
              introduction:
                "Autentikasi (siapa kamu?) dan otorisasi (apa yang boleh kamu lakukan?) adalah garis pertahanan pertama aplikasi web. Kesalahan kecil seperti menyimpan password tanpa salt atau memakai perbandingan string biasa berakibat fatal.",
              mainExplanation:
                "Password tidak pernah boleh disimpan dalam bentuk teks biasa maupun hash cepat seperti MD5/SHA256. Gunakan fungsi key-derivation lambat dengan random salt unik per user (`scrypt`, `bcrypt`, atau `argon2`) dan bandingkan hash memakai `crypto.timingSafeEqual` untuk mencegah timing attack. Simpan token sesi yang telah di-hash di database dan kirim token mentahnya melalui cookie `HttpOnly; SameSite=Lax; Secure`.",
              conceptBreakdown: [
                {
                  title: "Salted Scrypt Hashing",
                  detail:
                    "Salt acak memastikan dua pengguna dengan password sama menghasilkan hash yang sepenuhnya berbeda di database.",
                },
                {
                  title: "Session Revocation",
                  detail:
                    "Menyimpan sesi di tabel SQL memungkinkan logout instan dan pencabutan seluruh sesi saat user mereset password.",
                },
              ],
              practicalExample:
                "StackCraft LMS memakai `crypto.scryptSync` + tabel `sessions` + tabel `roles` (`student`, `instructor`, `admin`) untuk melindungi `/dashboard` dan `/admin`.",
              codeExample: {
                language: "typescript",
                filename: "password-scrypt.ts",
                code: `import crypto from "node:crypto";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(password, salt, 64).toString("hex");
  return \`scrypt$\${salt}$\${key}\`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [, salt, hashHex] = stored.split("$");
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hashHex, "hex");
  return derived.length === expected.length &&
    crypto.timingSafeEqual(derived, expected);
}`,
                explanation:
                  "Implementasi ini hanya memakai modul bawaan `node:crypto`—aman, cepat di-deploy lintas OS, dan bebas ketergantungan native addon.",
              },
              stepByStep: [
                "Validasi panjang password minimal 8 karakter saat registrasi.",
                "Hash password dengan salt unik sebelum menyimpan ke tabel `users`.",
                "Terbitkan cookie `HttpOnly` berisi session token acak 32 byte dan simpan hash SHA-256 tokennya di tabel `sessions`.",
                "Terapkan rate limiter pada endpoint `/login` dan `/forgot-password`.",
              ],
              commonMistakes: [
                "Menyimpan JWT atau session token di `localStorage` sehingga mudah dicuri jika terjadi celah XSS.",
                "Memberi pesan error berbeda ('Email tidak ditemukan' vs 'Password salah') yang mempermudah enumerasi akun.",
              ],
              bestPractices: [
                "Gunakan pesan error generik ('Email atau password tidak sesuai') saat login gagal.",
                "Hapus seluruh sesi aktif pengguna setelah reset password berhasil.",
              ],
              exercise: {
                prompt:
                  "Jelaskan mengapa kita menyimpan SHA-256 hash dari session token di tabel `sessions`, bukan menyimpan raw token secara langsung.",
                hint: "Bayangkan jika salinan backup database bocor ke pihak tak berwenang.",
                expectedOutcome:
                  "Jika database bocor, penyerang tetap tidak bisa memakai hash token langsung sebagai cookie sesi.",
              },
              summary:
                "Autentikasi yang benar memadukan hashing tahan brute-force, cookie `HttpOnly`, rate limiting, dan RBAC ketat di server.",
              furtherReading: [
                {
                  title: "OWASP Authentication Cheat Sheet",
                  url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
                  note: "Standar industri keamanan autentikasi oleh OWASP.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Caching, Validasi & File Upload Aman",
        description: "Pola produksi untuk performa dan ketahanan API backend.",
        lessons: [
          {
            title: "Validasi Input, Pagination & Strategi Caching Backend",
            slug: "validasi-input-pagination-caching",
            summary:
              "Menjaga integritas data di boundary API dan mempercepat query baca yang sering diakses.",
            estimatedMinutes: 20,
            sourceKeys: ["nodejs", "owasp"],
            content: {
              learningObjective:
                "Mampu menerapkan validasi schema sisi server, pagination terukur, dan strategi caching sederhana untuk endpoint baca tinggi.",
              introduction:
                "Jangan pernah mempercayai data yang datang dari browser—validasi HTML `required` bisa dilewati dalam 2 detik lewat DevTools atau `curl`.",
              mainExplanation:
                "Setiap endpoint `POST`/`PATCH` wajib memvalidasi tipe, panjang string, enum yang diizinkan, dan format URL/email di server. Untuk endpoint baca seperti katalog kursus, kombinasikan `LIMIT/OFFSET` (atau cursor pagination) dengan indeks SQL dan header `Cache-Control` atau Redis cache.",
              conceptBreakdown: [
                {
                  title: "Allowlist Validation",
                  detail:
                    "Hanya ambil field yang diizinkan secara eksplisit (mencegah Mass Assignment, misal user menyelipkan `role: 'admin'` di body registrasi).",
                },
                {
                  title: "Cache Invalidation",
                  detail:
                    "Gunakan TTL pendek atau hapus kunci cache segera ketika admin memperbarui data kursus.",
                },
              ],
              practicalExample:
                "Endpoint registrasi hanya membaca `name`, `email`, dan `password`, serta memaksa role default `'student'` dari server.",
              codeExample: {
                language: "typescript",
                filename: "validate-course.ts",
                code: `const ALLOWED_LEVELS = new Set(["beginner", "intermediate", "advanced"]);

export function validateCoursePayload(input: Record<string, unknown>) {
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const difficulty = typeof input.difficulty === "string" ? input.difficulty : "";

  if (title.length < 4 || title.length > 140) {
    return { ok: false as const, error: "Judul kursus harus 4–140 karakter." };
  }
  if (!ALLOWED_LEVELS.has(difficulty)) {
    return { ok: false as const, error: "Level kesulitan tidak valid." };
  }
  return { ok: true as const, data: { title, difficulty } };
}`,
                explanation:
                  "Pola allowlist memastikan hanya data bersih dan terverifikasi yang pernah menyentuh layer database.",
              },
              stepByStep: [
                "Buat validator eksplisit untuk setiap payload API.",
                "Tolak nilai di luar enum atau URL dengan protokol berbahaya (`javascript:`).",
                "Batasi `pageSize` maksimum (misal max 50) agar klien tidak meminta 1 juta baris sekaligus.",
              ],
              commonMistakes: [
                "Menyebarkan `req.body` langsung ke query `INSERT`/`UPDATE` tanpa menyaring kolom (Mass Assignment).",
              ],
              bestPractices: [
                "Validasi di frontend untuk kenyamanan UX, dan validasi ulang di backend untuk keamanan mutlak.",
              ],
              exercise: {
                prompt:
                  "Tambahkan validasi `sanitizeUrl` pada field `repoUrl` project submission agar hanya mengizinkan protokol `https://` atau `http://`.",
                hint: "Gunakan konstruktor `new URL(raw)` lalu cek `parsed.protocol`.",
                expectedOutcome:
                  "Input seperti `javascript:alert(1)` ditolak dengan status 400.",
              },
              summary:
                "Validasi allowlist dan pagination defensif menjaga backend tetap cepat, aman, dan stabil saat skala meningkat.",
              furtherReading: [
                {
                  title: "OWASP Input Validation Cheat Sheet",
                  url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
                  note: "Panduan resmi validasi input aman OWASP.",
                },
              ],
            },
          },
          {
            title: "Background Jobs, Logging Terstruktur & Observability",
            slug: "background-jobs-structured-logging",
            summary:
              "Memisahkan proses berat dari HTTP request dan mencatat log JSON yang mudah ditelusuri.",
            estimatedMinutes: 18,
            sourceKeys: ["nodejs"],
            content: {
              learningObjective:
                "Memahami kapan tugas harus dipindah ke antrean background job serta standar structured logging di server.",
              introduction:
                "Mengirim email reset password, membuat laporan PDF, atau memproses ratusan baris impor CSV langsung di dalam HTTP request membuat pengguna menunggu lama dan rawan timeout.",
              mainExplanation:
                "Untuk tugas berdurasi >1 detik yang tidak dibutuhkan seketika oleh response, pindahkan ke job queue (misal BullMQ + Redis di Node.js atau Laravel Queue). Di sisi observability, catat log terstruktur berisi `timestamp`, `level`, `route`, `userId`, dan `durationMs`—tanpa pernah mencetak password, token sesi, atau data kartu kredit.",
              conceptBreakdown: [
                {
                  title: "Async Job Queue",
                  detail:
                    "API segera membalas `202 Accepted` sementara worker terpisah memproses tugas dengan mekanisme retry otomatis.",
                },
                {
                  title: "Log Redaction",
                  detail:
                    "Masking field sensitif (`authorization`, `cookie`, `password`) sebelum masuk ke file log.",
                },
              ],
              practicalExample:
                "Health-check endpoint `/api/health` memverifikasi koneksi database dalam milidetik agar monitoring server tahu aplikasi berjalan sehat.",
              codeExample: {
                language: "typescript",
                filename: "structured-logger.ts",
                code: `export function logEvent(
  level: "info" | "warn" | "error",
  event: string,
  meta: Record<string, unknown> = {}
) {
  const safeMeta = { ...meta };
  delete safeMeta.password;
  delete safeMeta.token;
  console.log(
    JSON.stringify({
      ts: new Date().toISOString(),
      level,
      event,
      ...safeMeta,
    })
  );
}`,
                explanation:
                  "Format JSON per baris mudah diindeks oleh alat monitoring produksi sekaligus menyaring field rahasia secara otomatis.",
              },
              stepByStep: [
                "Buat endpoint `/api/health` yang mengecek koneksi database.",
                "Gunakan logger terstruktur pada event penting (login gagal, impor CMS, error 500).",
                "Pastikan tidak ada kredensial tercetak di console log.",
              ],
              commonMistakes: [
                "Menumpuk `console.log(req)` yang tanpa sengaja membocorkan header `Cookie` ke log server.",
              ],
              bestPractices: [
                "Sertakan `requestId` untuk melacak satu transaksi lintas service.",
              ],
              exercise: {
                prompt:
                  "Identifikasi 3 fitur di aplikasi LMS yang cocok dipindahkan ke Background Job saat jumlah pengguna mencapai 10.000 orang.",
                hint: "Pikirkan email notifikasi, generator sertifikat PDF, dan agregasi analitik harian.",
                expectedOutcome:
                  "Daftar prioritas job queue beserta alasan performa.",
              },
              summary:
                "Structured logging dan pemisahan tugas berat membuat aplikasi backend mudah dipantau dan skalabel di dunia nyata.",
              furtherReading: [
                {
                  title: "Node.js Official Documentation",
                  url: "https://nodejs.org/docs/latest/api/",
                  note: "Referensi runtime Node.js resmi (MIT).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "backend-development",
    title: "Backend Fullstack dengan PHP 8 & Laravel 11/12",
    slug: "backend-php8-laravel-fullstack",
    summary:
      "Kuasai ekosistem backend paling dicari di Indonesia: PHP 8 modern OOP, arsitektur MVC Laravel, Eloquent ORM, Policies, dan REST API.",
    description:
      "Terinspirasi dari kebutuhan nyata pasar kerja dan agensi di Indonesia, kursus ini membedah PHP 8 modern (tanpa gaya lama PHP 5/7) dan Laravel 11/12 secara sistematis: routing, Form Request validation, Eloquent relationships & pencegahan N+1 query, Sanctum API Auth, serta arsitektur service layer.",
    thumbnailStyle: "rose",
    difficulty: "intermediate",
    prerequisites: ["Fundamental Ilmu Komputer & Cara Kerja Web", "HTML Semantik, Modern CSS & Tailwind CSS"],
    outcomes: [
      "Menulis PHP 8 modern dengan strict types, constructor property promotion, dan Enum",
      "Memahami Request Lifecycle Laravel: Routes, Middleware, Controller, Form Request, dan Blade/API Resource",
      "Menguasai Eloquent ORM, Migration, Seeder, dan menghindari masalah N+1 query memakai `with()`",
      "Mengamankan aplikasi Laravel lewat Policies, CSRF protection, dan Sanctum API Authentication",
    ],
    stack: ["PHP 8", "Laravel 11/12", "Eloquent ORM", "MySQL/PostgreSQL", "REST API"],
    tags: ["PHP", "Laravel", "Backend", "MVC", "Eloquent"],
    finalProjectSummary:
      "Merancang backend sistem manajemen kelas & pembayaran donasi menggunakan Laravel MVC, Eloquent relationships, Policy RBAC, dan API Resource.",
    modules: [
      {
        title: "PHP 8 Modern OOP & Request Lifecycle Laravel",
        description: "Fondasi PHP 8 berstandar modern dan struktur inti framework Laravel.",
        lessons: [
          {
            title: "PHP 8 Modern: Strict Types, Constructor Promotion & Enum",
            slug: "php8-modern-strict-types-enum",
            summary:
              "Menulis kode PHP 8 yang rapi, aman tipe, dan bebas pola prosedural jadul.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["php"],
            content: {
              learningObjective:
                "Mampu memanfaatkan fitur inti PHP 8 (`declare(strict_types=1)`, typed properties, constructor promotion, backed enums, dan match expression).",
              introduction:
                "PHP modern versi 8.x sangat berbeda dari stereotip PHP lama. Dengan strict typing, Enum, dan ekosistem Composer/Laravel, PHP 8 adalah salah satu runtime backend paling produktif untuk membangun aplikasi bisnis cepat.",
              mainExplanation:
                "Tambahkan `declare(strict_types=1);` di awal file class PHP untuk mencegah konversi tipe implisit yang membingungkan. Gunakan Constructor Property Promotion agar DTO dan Service class tetap ringkas, serta Backed Enum untuk status seperti `CourseStatus::Published`.",
              conceptBreakdown: [
                {
                  title: "Backed Enums (PHP 8.1+)",
                  detail:
                    "Menggantikan magic string `'draft'` / `'published'` dengan tipe aman yang langsung didukung Eloquent casting Laravel.",
                },
                {
                  title: "Constructor Property Promotion",
                  detail:
                    "Mendeklarasikan dan menginisialisasi properti `readonly` langsung di parameter constructor.",
                },
              ],
              practicalExample:
                "Mendefinisikan status editorial kursus dan objek DTO pendaftaran dengan PHP 8 yang bersih.",
              codeExample: {
                language: "php",
                filename: "CourseStatus.php",
                code: `<?php
declare(strict_types=1);

enum CourseStatus: string
{
    case Draft = 'draft';
    case Review = 'review';
    case Published = 'published';
    case Archived = 'archived';
}

final readonly class CourseSummaryDto
{
    public function __construct(
        public int $id,
        public string $title,
        public CourseStatus $status,
    ) {}
}`,
                explanation:
                  "Class `readonly` dikombinasikan dengan Enum memastikan data yang dikirim antar layer tidak termutasi secara tidak sengaja.",
              },
              stepByStep: [
                "Pastikan versi PHP lokal minimal 8.2+ (`php -v`) dan Composer terpasang.",
                "Aktifkan `declare(strict_types=1);` pada semua class domain baru.",
                "Gunakan `match` expression menggantikan `switch` yang rawan lupa `break`.",
              ],
              commonMistakes: [
                "Mencampur query SQL mentah tanpa prepared statements (`mysqli_query` dengan string concat) yang rentan SQL Injection.",
              ],
              bestPractices: [
                "Gunakan PDO prepared statements atau Eloquent/Query Builder Laravel untuk seluruh akses database.",
                "Ikuti standar format PSR-12 / Laravel Pint.",
              ],
              exercise: {
                prompt:
                  "Buat Backed Enum `DifficultyLevel` (`beginner`, `intermediate`, `advanced`) di PHP 8 lengkap dengan method `label(): string` menggunakan `match`.",
                hint: "Gunakan `return match ($this) { ... };`.",
                expectedOutcome:
                  "Method mengembalikan label Bahasa Indonesia tanpa kemungkinan case terlewat.",
              },
              summary:
                "Fondasi PHP 8 OOP yang bersih membuat kamu langsung paham seluruh arsitektur modern di dalam Laravel 11/12.",
              furtherReading: [
                {
                  title: "PHP Manual: Enumerations",
                  url: "https://www.php.net/manual/en/language.enumerations.php",
                  note: "Dokumentasi resmi PHP 8 (CC BY 3.0).",
                },
              ],
            },
          },
          {
            title: "Laravel MVC, Form Request Validation & API Resources",
            slug: "laravel-mvc-form-request-resources",
            summary:
              "Menjaga Controller tetap tipis dengan memindahkan validasi ke FormRequest dan format output ke JsonResource.",
            estimatedMinutes: 25,
            sourceKeys: ["laravel"],
            content: {
              learningObjective:
                "Mampu menyusun flow Route → Middleware → FormRequest → Controller → JsonResource di Laravel 11/12.",
              introduction:
                "Keunggulan terbesar Laravel adalah konvensinya yang matang. Namun tanpa disiplin, developer sering menumpuk seluruh logika di Controller ('Fat Controller').",
              mainExplanation:
                "Pisahkan validasi & pengecekan izin ke class `FormRequest`, jalankan aturan bisnis di Service/Action class, dan seragamkan output JSON memakai `JsonResource` agar kolom sensitif seperti `password` atau `remember_token` tidak pernah bocor.",
              conceptBreakdown: [
                {
                  title: "FormRequest Class",
                  detail:
                    "Otomatis memvalidasi request dan mengembalikan HTTP 422 JSON sebelum baris pertama method Controller dieksekusi.",
                },
                {
                  title: "API Resource (`JsonResource`)",
                  detail:
                    "Layer transformasi eksplisit yang menentukan tepat kolom mana yang tampil pada response API.",
                },
              ],
              practicalExample:
                "Endpoint `POST /api/courses` memvalidasi judul, slug unik, dan kategori lewat `StoreCourseRequest` sebelum membuat record via Eloquent.",
              codeExample: {
                language: "php",
                filename: "StoreCourseRequest.php",
                code: `<?php
namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;

class StoreCourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return in_array($this->user()?->role, ['admin', 'instructor'], true);
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'min:4', 'max:140'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'difficulty' => ['required', 'in:beginner,intermediate,advanced'],
        ];
    }
}`,
                explanation:
                  "Aturan `'exists:categories,id'` otomatis memverifikasi integritas referensi di database sebelum controller dijalankan.",
              },
              stepByStep: [
                "Buat FormRequest dengan `php artisan make:request StoreCourseRequest`.",
                "Definisikan `authorize()` dan `rules()` secara ketat.",
                "Gunakan `$request->validated()` (bukan `$request->all()`) saat memanggil `Course::create(...)`.",
              ],
              commonMistakes: [
                "Memakai `Course::create($request->all())` dengan `$guarded = []` yang membuka celah Mass Assignment.",
              ],
              bestPractices: [
                "Selalu gunakan `$request->validated()` dan tentukan `$fillable` secara eksplisit pada Model.",
              ],
              exercise: {
                prompt:
                  "Tuliskan aturan validasi Laravel untuk endpoint simpan catatan (`lesson_id` wajib ada di tabel `lessons`, `content` maksimal 10.000 karakter).",
                hint: "Kombinasikan `'exists:lessons,id'` dan `'max:10000'`.",
                expectedOutcome:
                  "FormRequest yang menolak ID lesson fiktif dengan status 422.",
              },
              summary:
                "Controller tipis + FormRequest + API Resource membuat proyek Laravel tetap mudah dirawat meski memiliki ratusan endpoint.",
              furtherReading: [
                {
                  title: "Laravel Docs: Validation & Form Requests",
                  url: "https://laravel.com/docs/validation#form-request-validation",
                  note: "Referensi tautan resmi dokumentasi Laravel.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Eloquent ORM, Eager Loading & Otentikasi API",
        description: "Performa query relasional dan keamanan otorisasi di Laravel.",
        lessons: [
          {
            title: "Eloquent Relationships & Mengatasi Masalah N+1 Query",
            slug: "eloquent-relationships-n-plus-1",
            summary:
              "Menggunakan `with()` dan `withCount()` agar halaman katalog tidak mengeksekusi ratusan query tersembunyi.",
            estimatedMinutes: 22,
            sourceKeys: ["laravel", "postgres"],
            content: {
              learningObjective:
                "Memahami relasi `hasMany`/`belongsTo`/`belongsToMany` di Eloquent serta mencegah N+1 query problem dengan Eager Loading.",
              introduction:
                "Aplikasi Laravel sering terasa cepat dengan 5 data uji, lalu tiba-tiba melambat parah di production saat ada 100 kursus. Biang keladinya hampir selalu **N+1 Query Problem**.",
              mainExplanation:
                "Jika kamu mengambil 50 kursus (`1 query`), lalu di dalam loop memanggil `$course->category->name`, Eloquent mengeksekusi 50 query tambahan (total 51 query!). Dengan Eager Loading `Course::with('category')->withCount('lessons')->get()`, Laravel hanya menjalankan 2 query efisien.",
              conceptBreakdown: [
                {
                  title: "Eager Loading (`with`)",
                  detail:
                    "Memuat relasi di muka menggunakan klausa SQL `WHERE id IN (...)`.",
                },
                {
                  title: "Strict Mode Development",
                  detail:
                    "`Model::preventLazyLoading(!app()->isProduction())` langsung melempar exception di dev bila ada N+1 tersembunyi.",
                },
              ],
              practicalExample:
                "Halaman katalog mengambil kursus, kategori, tag, dan jumlah modul dalam 3 query saja, bukan 200+ query.",
              codeExample: {
                language: "php",
                filename: "CourseCatalogQuery.php",
                code: `// Cepat: hanya 2-3 query SQL meskipun menampilkan 50 kursus
$courses = Course::query()
    ->where('status', 'published')
    ->with(['category:id,name,slug', 'tags:id,name'])
    ->withCount(['modules', 'lessons'])
    ->latest()
    ->paginate(12);`,
                explanation:
                  "Memilih kolom spesifik (`category:id,name,slug`) juga memangkas penggunaan memori PHP.",
              },
              stepByStep: [
                "Aktifkan `Model::preventLazyLoading()` pada `AppServiceProvider` di lingkungan lokal.",
                "Definisikan relasi yang tepat pada Model (`Course`, `Module`, `Lesson`).",
                "Gunakan `with()` dan `withCount()` di setiap query daftar.",
              ],
              commonMistakes: [
                "Memanggil `count($course->lessons)` yang memuat seluruh isi artikel lesson ke RAM, padahal `withCount('lessons')` cukup menjalankan `COUNT(*)` di SQL.",
              ],
              bestPractices: [
                "Selalu gunakan `paginate()` untuk daftar publik, jangan `all()`.",
              ],
              exercise: {
                prompt:
                  "Berapa total query SQL yang dijalankan saat merender 30 kursus beserta nama kategori dan daftar tag jika memakai lazy loading vs eager loading `with(['category', 'tags'])`?",
                hint: "Hitung 1 query utama + jumlah relasi per baris pada lazy loading.",
                expectedOutcome:
                  "Lazy loading: 1 + 30 + 30 = 61 query; Eager loading: hanya 3 query.",
              },
              summary:
                "Eager loading dan `preventLazyLoading()` adalah kebiasaan wajib setiap engineer Laravel profesional.",
              furtherReading: [
                {
                  title: "Laravel Docs: Eloquent Eager Loading",
                  url: "https://laravel.com/docs/eloquent-relationships#eager-loading",
                  note: "Referensi tautan resmi Eloquent Relationships.",
                },
              ],
            },
          },
          {
            title: "Authorization Policies, Sanctum & Keamanan Laravel",
            slug: "laravel-policies-sanctum-security",
            summary:
              "Mengelola izin akses per-resource dengan Policy dan melindungi API dengan Laravel Sanctum.",
            estimatedMinutes: 20,
            sourceKeys: ["laravel", "owasp"],
            content: {
              learningObjective:
                "Mampu menerapkan Policy untuk mencegah IDOR (mengakses catatan/progress milik user lain) dan mengamankan endpoint API.",
              introduction:
                "Otentikasi memastikan user sudah login, tetapi **Policy** memastikan Siswa A tidak bisa mengedit atau menghapus catatan belajar milik Siswa B dengan sekadar mengganti ID di URL.",
              mainExplanation:
                "Celah tersebut dikenal sebagai **IDOR (Insecure Direct Object Reference / Broken Object Level Authorization)**—peringkat #1 risiko API menurut OWASP. Dengan Laravel Policy (`$this->authorize('update', $note)`), pengecekan kepemilikan `$note->user_id === $user->id` terpusat rapi dan mudah diuji dengan Feature Test.",
              conceptBreakdown: [
                {
                  title: "Policy Authorization",
                  detail:
                    "Memisahkan aturan 'siapa boleh mengubah resource X' ke class khusus per Model.",
                },
                {
                  title: "Sanctum Token / SPA Cookie Auth",
                  detail:
                    "Menyediakan autentikasi SPA berbasis session cookie (CSRF-protected) maupun personal access token untuk mobile/CLI.",
                },
              ],
              practicalExample:
                "Sebelum memperbarui catatan pribadi, backend selalu menyaring `WHERE id = ? AND user_id = ?` atau memanggil `NotePolicy::update`.",
              codeExample: {
                language: "php",
                filename: "NotePolicy.php",
                code: `<?php
namespace App\\Policies;

use App\\Models\\Note;
use App\\Models\\User;

class NotePolicy
{
    public function update(User $user, Note $note): bool
    {
        return $note->user_id === $user->id || $user->role === 'admin';
    }

    public function delete(User $user, Note $note): bool
    {
        return $note->user_id === $user->id || $user->role === 'admin';
    }
}`,
                explanation:
                  "Cukup memanggil `Gate::authorize('update', $note)` di controller, Laravel otomatis melempar 403 jika bukan pemilik atau admin.",
              },
              stepByStep: [
                "Buat Policy untuk setiap resource milik pengguna (`Note`, `Bookmark`, `ProjectSubmission`).",
                "Pastikan query pembacaan catatan selalu terikat ke `user_id` pengguna yang sedang login.",
                "Tulis Feature Test yang membuktikan User B mendapat 403 saat mencoba mengakses data User A.",
              ],
              commonMistakes: [
                "Mempercayai `user_id` yang dikirim dari body JSON frontend ketimbang mengambilnya dari sesi server (`$request->user()->id`).",
              ],
              bestPractices: [
                "Selalu ambil identitas pemilik data dari sesi terautentikasi di server, bukan dari payload klien.",
              ],
              exercise: {
                prompt:
                  "Temukan potensi celah keamanan jika endpoint `POST /api/notes` menerima `{ userId, lessonId, content }` dari request body.",
                hint: "Apa yang terjadi jika penyerang mengganti `userId` menjadi ID admin?",
                expectedOutcome:
                  "Penyerang bisa menimpa catatan user lain; solusinya abaikan `userId` dari client dan pakai ID user dari session cookie.",
              },
              summary:
                "Menggabungkan autentikasi kuat dengan Policy/ownership check menutup celah IDOR paling umum di aplikasi web modern.",
              furtherReading: [
                {
                  title: "Laravel Docs: Authorization & Policies",
                  url: "https://laravel.com/docs/authorization",
                  note: "Panduan resmi Authorization Laravel (referensi tautan).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
];
