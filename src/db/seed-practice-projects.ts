import type { DifficultyLevel } from "@/types/lms";

export interface SeedLearningPath {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  targetRole: string;
  estimatedHours: number;
  difficulty: DifficultyLevel;
  courseSlugs: string[];
}

export interface SeedQuiz {
  courseSlug: string;
  title: string;
  slug: string;
  description: string;
  difficulty: DifficultyLevel;
  quizType: "quiz" | "coding_exercise";
  starterCode?: string;
  solutionCode?: string;
  evaluationRubric?: string[];
  passingScore: number;
  questions: Array<{
    questionType: "mcq" | "short_answer";
    prompt: string;
    codeSnippet?: string;
    explanation: string;
    answers: Array<{ answerText: string; isCorrect: boolean }>;
  }>;
}

export interface SeedProject {
  courseSlug: string;
  title: string;
  slug: string;
  difficulty: DifficultyLevel;
  problemStatement: string;
  requirements: string[];
  architectureNotes: string;
  databaseDesignNotes: string;
  milestones: Array<{ id: string; title: string; tasks: string[] }>;
  expectedOutput: string;
  testingGuide: string;
  deploymentGuide: string;
  portfolioGuide: string;
  stack: string[];
}

export const SEED_LEARNING_PATHS: SeedLearningPath[] = [
  {
    title: "Fullstack TypeScript & Next.js",
    slug: "fullstack-typescript-nextjs",
    tagline: "Satu ekosistem bahasa dari browser, REST API, database SQL, hingga deployment produksi.",
    description:
      "Jalur paling modern dan dicari startup maupun perusahaan teknologi global. Dirancang bertahap untuk ritme belajar 1–4 jam/hari: fondasi web, HTML/CSS & Tailwind, JavaScript ES6+, TypeScript, React 19 & Next.js App Router, Backend Node.js/Express, SQL Database, Testing, hingga DevOps & Capstone.",
    targetRole: "Fullstack TypeScript Engineer",
    estimatedHours: 48,
    difficulty: "beginner",
    courseSlugs: [
      "fundamental-ilmu-komputer-web",
      "html-semantik-modern-css-tailwind",
      "javascript-modern-dom-async",
      "typescript-praktis-fullstack",
      "frontend-react-nextjs-app-router",
      "backend-nodejs-express-rest-api",
      "database-engineering-sql-postgresql",
      "software-engineering-git-clean-code-testing",
      "devops-linux-docker-nginx-security",
      "capstone-fullstack-production",
    ],
  },
  {
    title: "Backend PHP 8 & Laravel Fullstack",
    slug: "backend-php-laravel",
    tagline: "Kuasai ekosistem PHP 8 & Laravel 11/12 yang paling kuat di pasar kerja Indonesia & freelance.",
    description:
      "Terinspirasi dari jalur paling diminati di industri lokal. Fokus membangun fondasi web dan SQL yang kokoh lalu langsung tancap gas ke PHP 8 modern OOP, Laravel 11/12 (MVC, Eloquent, Policies, REST API), keamanan OWASP, serta deployment Linux VPS + NGINX.",
    targetRole: "Laravel Fullstack Developer",
    estimatedHours: 40,
    difficulty: "beginner",
    courseSlugs: [
      "fundamental-ilmu-komputer-web",
      "html-semantik-modern-css-tailwind",
      "javascript-modern-dom-async",
      "backend-php8-laravel-fullstack",
      "database-engineering-sql-postgresql",
      "software-engineering-git-clean-code-testing",
      "devops-linux-docker-nginx-security",
      "capstone-fullstack-production",
    ],
  },
  {
    title: "Frontend Modern & UI/UX Engineer",
    slug: "frontend-ui-engineer",
    tagline: "Kombinasi slicing UI presisi, aksesibilitas WCAG AA, TypeScript, dan React/Next.js.",
    description:
      "Cocok untuk kamu yang senang membangun produk visual berkelas studio dengan performa tinggi. Mencakup HTML semantik, Flexbox/Grid, Tailwind CSS v4, Design System & Figma handoff, JavaScript modern, TypeScript, React 19 & Next.js App Router, serta E2E testing.",
    targetRole: "Frontend / Design Engineer",
    estimatedHours: 34,
    difficulty: "beginner",
    courseSlugs: [
      "fundamental-ilmu-komputer-web",
      "html-semantik-modern-css-tailwind",
      "ui-ux-design-system-figma-handoff",
      "javascript-modern-dom-async",
      "typescript-praktis-fullstack",
      "frontend-react-nextjs-app-router",
      "software-engineering-git-clean-code-testing",
      "capstone-fullstack-production",
    ],
  },
  {
    title: "Fullstack + Data & AI Applications",
    slug: "fullstack-data-ai",
    tagline: "Lengkapi kemampuan fullstack web dengan SQL analitik, pipeline ETL Python, dan aplikasi RAG.",
    description:
      "Jalur lanjutan bagi developer yang ingin membangun aplikasi modern bertenaga data dan kecerdasan buatan—mulai dari arsitektur fullstack web, pemodelan data & SQL Window Functions, skrip ETL Python, hingga integrasi LLM API dan Retrieval-Augmented Generation (RAG).",
    targetRole: "Fullstack AI & Data Product Engineer",
    estimatedHours: 44,
    difficulty: "intermediate",
    courseSlugs: [
      "javascript-modern-dom-async",
      "typescript-praktis-fullstack",
      "frontend-react-nextjs-app-router",
      "backend-nodejs-express-rest-api",
      "database-engineering-sql-postgresql",
      "data-engineering-analytics-python-sql",
      "ai-assisted-development-rag-apps",
      "capstone-fullstack-production",
    ],
  },
];

export const SEED_QUIZZES: SeedQuiz[] = [
  {
    courseSlug: "fundamental-ilmu-komputer-web",
    title: "Kuis Fundamental HTTP, DNS & Kompleksitas Big-O",
    slug: "kuis-fundamental-http-dns-bigo",
    description:
      "Uji pemahamanmu tentang protokol HTTP, status code, Critical Rendering Path, dan pemilihan struktur data O(1) vs O(n).",
    difficulty: "beginner",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Status HTTP mana yang paling tepat dikembalikan server ketika pengguna sudah login sebagai 'student' tetapi mencoba mengakses endpoint khusus 'admin'?",
        explanation:
          "401 Unauthorized berarti belum terautentikasi (belum login), sedangkan 403 Forbidden berarti identitas diketahui tetapi role tidak memiliki izin.",
        answers: [
          { answerText: "400 Bad Request", isCorrect: false },
          { answerText: "401 Unauthorized", isCorrect: false },
          { answerText: "403 Forbidden", isCorrect: true },
          { answerText: "404 Not Found", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Mengapa mengubah `transform: translateX(16px)` lebih efisien dibandingkan mengubah `left: 16px` untuk animasi UI di browser?",
        explanation:
          "Properti `left` memicu tahap Layout/Reflow dan Paint ulang, sedangkan `transform` diproses langsung di tahap GPU Composite.",
        answers: [
          { answerText: "Karena `transform` melewati tahap Layout dan diproses di GPU Composite", isCorrect: true },
          { answerText: "Karena `left` tidak didukung di browser mobile", isCorrect: false },
          { answerText: "Karena `transform` menonaktifkan DOM parser", isCorrect: false },
          { answerText: "Tidak ada bedanya, keduanya identik secara performa", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Struktur data JavaScript apa yang memiliki waktu lookup rata-rata O(1) untuk mengecek apakah suatu `lessonId` sudah selesai (jawab 1 kata)?",
        explanation:
          "`Set` (atau `Map`) menyediakan lookup O(1) berbasis hash dibandingkan `Array.includes()` yang O(n).",
        answers: [
          { answerText: "Set", isCorrect: true },
          { answerText: "Map", isCorrect: true },
        ],
      },
    ],
  },
  {
    courseSlug: "html-semantik-modern-css-tailwind",
    title: "Kuis HTML Semantik, Layout CSS & Aksesibilitas",
    slug: "kuis-html-semantik-css-layout",
    description:
      "Evaluasi kemampuan memilih elemen semantik HTML5, Flexbox vs CSS Grid, dan prinsip aksesibilitas web.",
    difficulty: "beginner",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Untuk katalog 12 kartu kursus yang otomatis menjadi 1 kolom di mobile, 2 kolom di tablet, dan 3 kolom di desktop, teknik CSS mana yang paling cocok untuk container luar?",
        explanation:
          "CSS Grid dirancang untuk tata letak 2 dimensi (baris & kolom) yang seragam dan responsif.",
        answers: [
          { answerText: "CSS Grid (`display: grid`)", isCorrect: true },
          { answerText: "`position: absolute` dengan koordinat piksel", isCorrect: false },
          { answerText: "HTML `<table>`", isCorrect: false },
          { answerText: "`float: left` dengan `clear: both`", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Atribut HTML apa yang paling tepat pada elemen `<svg>` ikon dekoratif di dalam tombol bertuliskan 'Simpan Catatan' agar tidak dibaca ganda oleh screen reader?",
        explanation:
          "`aria-hidden='true'` menyembunyikan ikon dekoratif dari accessibility tree sementara teks tombol tetap terbaca jelas.",
        answers: [
          { answerText: `aria-hidden="true"`, isCorrect: true },
          { answerText: `role="alert"`, isCorrect: false },
          { answerText: `tabindex="0"`, isCorrect: false },
          { answerText: `disabled="true"`, isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Properti CSS apa yang membuat `width` elemen sudah mencakup `padding` dan `border`? (contoh format: `border-box`)",
        explanation:
          "`box-sizing: border-box` mencegah padding menambah total lebar kotak dan memicu overflow.",
        answers: [
          { answerText: "border-box", isCorrect: true },
          { answerText: "box-sizing: border-box", isCorrect: true },
        ],
      },
    ],
  },
  {
    courseSlug: "javascript-modern-dom-async",
    title: "Kuis JavaScript Async, Fetch API & Keamanan DOM",
    slug: "kuis-javascript-async-fetch-dom",
    description:
      "Pastikan kamu memahami perilaku `fetch()`, `Promise.all`, mutasi array, dan pencegahan XSS pada DOM.",
    difficulty: "beginner",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Apa yang terjadi ketika `await fetch('/api/courses/tidak-ada')` menerima respons HTTP 404 Not Found?",
        explanation:
          "`fetch()` hanya reject Promise saat terjadi kegagalan jaringan; untuk status 404/500 Promise tetap resolve dengan `response.ok === false`.",
        answers: [
          { answerText: "Promise otomatis masuk ke blok `catch`", isCorrect: false },
          { answerText: "Promise tetap resolve dengan `response.ok === false` dan `response.status === 404`", isCorrect: true },
          { answerText: "Browser otomatis melakukan retry 3 kali", isCorrect: false },
          { answerText: "Fungsi mengembalikan `null`", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Properti DOM mana yang aman dipakai untuk menampilkan teks catatan yang diketik pengguna tanpa mengeksekusi tag `<script>`?",
        explanation:
          "`textContent` tidak mem-parse HTML sehingga kebal terhadap injeksi script (XSS).",
        answers: [
          { answerText: "element.innerHTML", isCorrect: false },
          { answerText: "element.outerHTML", isCorrect: false },
          { answerText: "element.textContent", isCorrect: true },
          { answerText: "document.write()", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Metode Promise apa yang dipakai untuk menjalankan 2 request API independen secara paralel dan menunggu keduanya selesai?",
        explanation:
          "`Promise.all` (atau `Promise.allSettled` jika ingin menoleransi kegagalan parsial) menjalankan operasi secara paralel.",
        answers: [
          { answerText: "Promise.all", isCorrect: true },
          { answerText: "Promise.allSettled", isCorrect: true },
        ],
      },
    ],
  },
  {
    courseSlug: "frontend-react-nextjs-app-router",
    title: "Kuis React 19 Derived State & Next.js App Router",
    slug: "kuis-react-nextjs-app-router",
    description:
      "Uji pemahaman arsitektur Server vs Client Components, derived state, dan proteksi rute.",
    difficulty: "intermediate",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Di Next.js App Router, di mana seharusnya kita meletakkan direktif `'use client'`?",
        explanation:
          "Dorong `'use client'` sedalam mungkin hanya ke komponen interaktif agar halaman utama tetap Server Component yang ringan dan SEO-friendly.",
        answers: [
          { answerText: "Di `app/layout.tsx` paling atas agar semua halaman interaktif", isCorrect: false },
          { answerText: "Hanya pada komponen daun (leaf) yang memerlukan state, event browser, atau hooks", isCorrect: true },
          { answerText: "Di semua file `route.ts` API handler", isCorrect: false },
          { answerText: "Di file koneksi database `src/db/client.ts`", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Kamu memiliki array `courses` dari props dan state `searchQuery`. Cara terbaik mendapatkan `filteredCourses` di React adalah:",
        explanation:
          "Menghitung langsung saat render (derived state) menghindari render ganda dan bug sinkronisasi state.",
        answers: [
          { answerText: "Simpan `filteredCourses` di `useState` baru lalu sinkronkan dengan `useEffect`", isCorrect: false },
          { answerText: "Hitung `const filteredCourses = courses.filter(...)` langsung saat render", isCorrect: true },
          { answerText: "Simpan di `window.localStorage` tiap karakter diketik", isCorrect: false },
          { answerText: "Mutasi array props `courses.splice(...)` secara langsung", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Fungsi bawaan `next/navigation` apa yang dipanggil di Server Component ketika slug kursus tidak ditemukan di database agar Next.js merender HTTP 404?",
        explanation:
          "`notFound()` menghentikan render halaman dan menampilkan boundary `not-found.tsx` dengan status 404.",
        answers: [
          { answerText: "notFound", isCorrect: true },
          { answerText: "notFound()", isCorrect: true },
        ],
      },
    ],
  },
  {
    courseSlug: "backend-nodejs-express-rest-api",
    title: "Kuis Backend REST API, Auth & OWASP Security",
    slug: "kuis-backend-auth-owasp",
    description:
      "Evaluasi kemampuan mengamankan password, sesi cookie, otorisasi RBAC, dan mencegah SQL Injection.",
    difficulty: "intermediate",
    quizType: "quiz",
    passingScore: 75,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Mengapa session token sebaiknya disimpan di cookie `HttpOnly` ketimbang `localStorage`?",
        explanation:
          "Cookie `HttpOnly` tidak dapat dibaca oleh `document.cookie` di JavaScript sehingga jauh lebih aman jika suatu saat muncul celah XSS.",
        answers: [
          { answerText: "Cookie `HttpOnly` tidak bisa diakses JavaScript klien sehingga melindungi sesi dari pencurian lewat XSS", isCorrect: true },
          { answerText: "Karena `localStorage` tidak bisa menyimpan string", isCorrect: false },
          { answerText: "Karena cookie tidak pernah dikirim ke server", isCorrect: false },
          { answerText: "Karena `HttpOnly` otomatis mengenkripsi database", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Seorang siswa mengirim `POST /api/notes` dengan payload `{ userId: 1, lessonId: 5, content: 'hack' }` sementara ID miliknya adalah 42. Bagaimana backend harus menangani `userId`?",
        explanation:
          "Identitas pemilik data wajib selalu diambil dari sesi terautentikasi di server (`session.userId`), bukan dari payload klien (mencegah IDOR).",
        answers: [
          { answerText: "Gunakan `body.userId` jika formatnya integer valid", isCorrect: false },
          { answerText: "Abaikan `body.userId` dan selalu pakai `currentUser.id` dari sesi server", isCorrect: true },
          { answerText: "Simpan ke kedua akun sekaligus", isCorrect: false },
          { answerText: "Percayakan validasi sepenuhnya ke frontend React", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Teknik query SQL apa yang memisahkan struktur perintah SQL dari nilai input pengguna menggunakan placeholder (`?` / `$1`) untuk mencegah SQL Injection?",
        explanation:
          "Parameterized query / Prepared Statement memastikan input user tidak pernah dieksekusi sebagai sintaks SQL.",
        answers: [
          { answerText: "prepared statement", isCorrect: true },
          { answerText: "parameterized query", isCorrect: true },
          { answerText: "prepared statements", isCorrect: true },
          { answerText: "parameterized queries", isCorrect: true },
        ],
      },
    ],
  },
  {
    courseSlug: "database-engineering-sql-postgresql",
    title: "Kuis Database Engineering: Normalization, Joins & Indexing",
    slug: "kuis-database-joins-indexing",
    description:
      "Uji keterampilan desain relasional, jebakan `LEFT JOIN`, transaksi ACID, dan strategi B-Tree Index.",
    difficulty: "intermediate",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Kamu melakukan `SELECT c.title, lp.completed FROM courses c LEFT JOIN lesson_progress lp ON lp.course_id = c.id WHERE lp.user_id = 5`. Apa efek menaruh `lp.user_id = 5` di klausa `WHERE`?",
        explanation:
          "Kondisi `WHERE lp.user_id = 5` membuang seluruh baris di mana `lp.user_id IS NULL`, sehingga secara efektif mengubah `LEFT JOIN` menjadi `INNER JOIN`.",
        answers: [
          { answerText: "Kursus yang belum pernah dibuka user 5 ikut terhapus karena `WHERE` membuang baris NULL", isCorrect: true },
          { answerText: "Query menjadi 10x lebih cepat", isCorrect: false },
          { answerText: "Semua kursus tetap muncul dengan nilai 0", isCorrect: false },
          { answerText: "Database mengembalikan error sintaks", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Kapan kita wajib membungkus beberapa perintah `INSERT`/`UPDATE`/`DELETE` di dalam transaksi `BEGIN ... COMMIT`?",
        explanation:
          "Saat beberapa operasi harus bersifat atomik (semua sukses atau semua batal) agar database tidak pernah berada di kondisi setengah jadi.",
        answers: [
          { answerText: "Saat beberapa perubahan tabel harus sukses bersama atau batal bersama (atomicity)", isCorrect: true },
          { answerText: "Hanya untuk query `SELECT` tunggal", isCorrect: false },
          { answerText: "Tidak pernah diperlukan jika memakai SQLite atau PostgreSQL", isCorrect: false },
          { answerText: "Hanya ketika menghapus seluruh tabel", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Perintah SQL apa yang digunakan untuk memeriksa apakah query benar-benar memanfaatkan Index atau melakukan Full Table Scan?",
        explanation:
          "`EXPLAIN` (di PostgreSQL/MySQL) atau `EXPLAIN QUERY PLAN` (di SQLite) menampilkan rencana eksekusi database.",
        answers: [
          { answerText: "EXPLAIN", isCorrect: true },
          { answerText: "EXPLAIN QUERY PLAN", isCorrect: true },
        ],
      },
    ],
  },
  {
    courseSlug: "typescript-praktis-fullstack",
    title: "Latihan Kode: Hitung Progress Kursus & Filter Katalog Type-Safe",
    slug: "latihan-kode-typescript-progress-filter",
    description:
      "Latihan coding praktis berbasis code-review: tulis fungsi TypeScript strict tanpa `any` untuk menghitung persentase progress per kursus dan memfilter katalog.",
    difficulty: "intermediate",
    quizType: "coding_exercise",
    starterCode: `export interface CourseRecord {
  id: number;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  totalLessons: number;
}

export interface ProgressEntry {
  courseId: number;
  completedLessons: number;
}

// TODO:
// 1. Buat fungsi summarizeCatalog(courses, progressList, level)
// 2. Gunakan Map untuk lookup progress O(1) (hindari .find di dalam .map)
// 3. Hitung progressPercent (0-100, aman jika totalLessons === 0)
export function summarizeCatalog(
  courses: CourseRecord[],
  progressList: ProgressEntry[],
  level: "all" | CourseRecord["difficulty"]
) {
  // Tulis implementasimu di sini...
  return [];
}`,
    solutionCode: `export interface CourseRecord {
  id: number;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  totalLessons: number;
}

export interface ProgressEntry {
  courseId: number;
  completedLessons: number;
}

export interface SummarizedCourse extends CourseRecord {
  completedLessons: number;
  progressPercent: number;
}

export function summarizeCatalog(
  courses: CourseRecord[],
  progressList: ProgressEntry[],
  level: "all" | CourseRecord["difficulty"]
): SummarizedCourse[] {
  const progressMap = new Map<number, number>(
    progressList.map((entry) => [entry.courseId, entry.completedLessons])
  );

  return courses
    .filter((course) => level === "all" || course.difficulty === level)
    .map((course) => {
      const completed = Math.min(
        course.totalLessons,
        Math.max(0, progressMap.get(course.id) ?? 0)
      );
      const progressPercent =
        course.totalLessons > 0
          ? Math.round((completed / course.totalLessons) * 100)
          : 0;
      return { ...course, completedLessons: completed, progressPercent };
    });
}`,
    evaluationRubric: [
      "Menggunakan `Map` untuk lookup progress dalam O(1) tanpa nested `.find()`",
      "Menangani kasus `totalLessons === 0` agar tidak menghasilkan `NaN`",
      "Tidak memutasi array input `courses` maupun `progressList`",
      "Memiliki return type eksplisit tanpa menggunakan `any`",
    ],
    passingScore: 100,
    questions: [],
  },
  {
    courseSlug: "backend-php8-laravel-fullstack",
    title: "Latihan Kode: Optimasi Query Eloquent N+1 & FormRequest Validation",
    slug: "latihan-kode-laravel-n-plus-1-validation",
    description:
      "Latihan review arsitektur backend Laravel: refactor controller yang memiliki celah Mass Assignment dan N+1 Query Problem.",
    difficulty: "intermediate",
    quizType: "coding_exercise",
    starterCode: `<?php
// KODE BERMASALAH — Refactor agar bebas N+1 dan aman dari Mass Assignment:
class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::all();
        return $courses->map(fn ($c) => [
            'title' => $c->title,
            'category' => $c->category->name, // N+1!
            'lesson_count' => $c->lessons->count(), // memuat semua isi lesson!
        ]);
    }

    public function store(Request $request)
    {
        return Course::create($request->all()); // Mass assignment + tanpa validasi!
    }
}`,
    solutionCode: `<?php
class CourseController extends Controller
{
    public function index()
    {
        return Course::query()
            ->where('status', 'published')
            ->with('category:id,name,slug')
            ->withCount('lessons')
            ->paginate(12);
    }

    public function store(StoreCourseRequest $request)
    {
        $course = Course::create([
            ...$request->validated(),
            'created_by' => $request->user()->id,
        ]);

        return response()->json($course, 201);
    }
}`,
    evaluationRubric: [
      "Mengganti `Course::all()` dengan `with('category:id,name,slug')` + `withCount('lessons')` + `paginate()`",
      "Menghapus `$request->all()` dan memakai `StoreCourseRequest` + `$request->validated()`",
      "Menetapkan `created_by` dari `$request->user()->id` di server, bukan dari payload klien",
      "Mengembalikan status HTTP `201 Created` pada pembuatan resource baru",
    ],
    passingScore: 100,
    questions: [],
  },
];

export const SEED_PROJECTS: SeedProject[] = [
  {
    courseSlug: "html-semantik-modern-css-tailwind",
    title: "Responsive Developer Portfolio & Course Showcase",
    slug: "project-responsive-developer-portfolio",
    difficulty: "beginner",
    problemStatement:
      "Bangun situs portofolio developer responsif yang menonjolkan keahlian teknis, daftar proyek, dan halaman kontak aksesibel tanpa bergantung pada template berat.",
    requirements: [
      "HTML5 semantik lengkap dengan skip-to-content link dan urutan heading logis",
      "Layout CSS Grid + Flexbox responsif bersih di 375px, 768px, 1024px, dan 1440px",
      "Mode Terang & Gelap menggunakan semantic CSS tokens dengan kontras >= 4.5:1",
      "Filter kategori proyek interaktif dan zero horizontal overflow di layar mobile",
    ],
    architectureNotes:
      "Mulai dari struktur HTML statis bersih atau komponen Next.js/Tailwind; simpan daftar proyek pada array JSON terstruktur agar mudah diperbarui.",
    databaseDesignNotes:
      "Belum membutuhkan database server; gunakan data statis terketik (`projects.ts`) dan fokus pada arsitektur komponen & aksesibilitas.",
    milestones: [
      {
        id: "m1",
        title: "Kerangka Semantik & Design Tokens",
        tasks: [
          "Susun `<header>`, `<nav>`, `<main>`, `<section>`, dan `<footer>`",
          "Definisikan warna, font sans/mono, dan skala spasi di `:root`",
        ],
      },
      {
        id: "m2",
        title: "Grid Proyek & Responsif",
        tasks: [
          "Implementasikan grid proyek 1/2/3 kolom dengan filter teknologi",
          "Uji breakpoint 375px & 768px tanpa horizontal scroll",
        ],
      },
      {
        id: "m3",
        title: "Audit Aksesibilitas & Deploy",
        tasks: [
          "Verifikasi navigasi keyboard Tab dan rasio kontras",
          "Deploy publik ke Vercel atau GitHub Pages",
        ],
      },
    ],
    expectedOutput:
      "Situs portofolio cepat (Lighthouse Performance & Accessibility >= 95) yang dapat langsung dicantumkan di CV/LinkedIn.",
    testingGuide:
      "Jalankan Lighthouse audit di Chrome DevTools dan uji navigasi penuh tanpa mouse.",
    deploymentGuide:
      "Hubungkan repository GitHub ke Vercel atau Cloudflare Pages untuk auto-deploy setiap push ke `main`.",
    portfolioGuide:
      "Sertakan tangkapan layar mobile + desktop di README dan jelaskan keputusan desain tipografi & aksesibilitas yang kamu pilih.",
    stack: ["HTML5", "Tailwind CSS", "TypeScript", "Accessibility", "Vercel"],
  },
  {
    courseSlug: "backend-nodejs-express-rest-api",
    title: "Authentication, RBAC & Personal Notes REST API",
    slug: "project-auth-rbac-notes-api",
    difficulty: "intermediate",
    problemStatement:
      "Bangun backend REST API mandiri untuk manajemen catatan belajar dengan registrasi, login aman, session/token revocation, RBAC, dan proteksi anti-IDOR.",
    requirements: [
      "Endpoint `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, dan `POST /auth/reset-password`",
      "Password hashing memakai `scrypt`/`argon2` dengan salt unik + rate limiter di endpoint login",
      "CRUD `/api/notes` yang hanya mengizinkan pemilik catatan membaca/mengubah/menghapus datanya sendiri",
      "Endpoint admin `/api/admin/users` yang mengembalikan 403 Forbidden bagi role `student`",
    ],
    architectureNotes:
      "Gunakan pola berlapis: `routes/` → `middleware/` (auth, rbac, rateLimit, errorHandler) → `services/` → `repositories/` (SQL parameterized).",
    databaseDesignNotes:
      "Minimal 4 tabel: `roles`, `users`, `sessions`, dan `notes` dengan `FOREIGN KEY` dan index pada `notes(user_id, updated_at)`.",
    milestones: [
      {
        id: "m1",
        title: "Skema SQL & Modul Hashing",
        tasks: [
          "Tulis migrasi tabel `roles`, `users`, `sessions`, `notes`",
          "Implementasikan helper hash & verify password + unit test",
        ],
      },
      {
        id: "m2",
        title: "Auth Endpoints & Middleware RBAC",
        tasks: [
          "Bangun register, login cookie HttpOnly, logout, dan middleware `requireAuth`",
          "Tambahkan validasi payload dan centralized error handler",
        ],
      },
      {
        id: "m3",
        title: "CRUD Notes Anti-IDOR & Integration Tests",
        tasks: [
          "Implementasikan CRUD notes dengan filter `WHERE user_id = ?`",
          "Tulis integration test yang membuktikan User B mendapat 403/404 atas catatan User A",
        ],
      },
    ],
    expectedOutput:
      "REST API terdokumentasi rapi (OpenAPI/Markdown) dengan suite integration test otomatis yang seluruhnya lulus.",
    testingGuide:
      "Gunakan `node:test` / Vitest / Supertest untuk menguji status 201, 200, 400, 401, 403, dan 429 rate limit.",
    deploymentGuide:
      "Jalankan menggunakan Docker Compose atau Node service di VPS di balik NGINX Reverse Proxy HTTPS.",
    portfolioGuide:
      "Tampilkan diagram alur autentikasi dan daftar mitigasi OWASP yang kamu terapkan di README.",
    stack: ["Node.js", "Express", "TypeScript", "SQLite/PostgreSQL", "OWASP"],
  },
  {
    courseSlug: "backend-php8-laravel-fullstack",
    title: "Sistem Manajemen Kelas & Donasi dengan Laravel + Payment Webhook",
    slug: "project-laravel-class-payment-system",
    difficulty: "intermediate",
    problemStatement:
      "Rancang dan bangun aplikasi web fullstack menggunakan PHP 8 & Laravel 11/12 lengkap dengan manajemen peran (Admin/Instructor/Student), katalog kelas, dan simulasi alur transaksi + webhook idempoten.",
    requirements: [
      "Autentikasi & RBAC berbasis Laravel Policies",
      "CRUD Kursus & Modul oleh Admin/Instructor memakai FormRequest Validation",
      "Query katalog bebas N+1 (diverifikasi dengan `Model::preventLazyLoading()`)",
      "Alur checkout transaksi dengan verifikasi signature webhook dan status idempoten (`pending` → `paid`)",
    ],
    architectureNotes:
      "Pisahkan logika pembayaran ke `PaymentService` dengan interface adapter agar mudah diganti antara simulator lokal dan gateway nyata (Midtrans/Xendit).",
    databaseDesignNotes:
      "Tabel `users`, `courses`, `modules`, `enrollments`, `orders`, dan `payment_events` dengan unique constraint pada `external_transaction_id` untuk mencegah double-credit webhook.",
    milestones: [
      {
        id: "m1",
        title: "Migrasi, Seeder & Eloquent Models",
        tasks: [
          "Buat migrasi relasional + Factory & Seeder",
          "Aktifkan `preventLazyLoading()` di `AppServiceProvider`",
        ],
      },
      {
        id: "m2",
        title: "Catalog, Policy & Admin CRUD",
        tasks: [
          "Bangun halaman katalog dengan search/filter & pagination",
          "Terapkan `CoursePolicy` dan `StoreCourseRequest`",
        ],
      },
      {
        id: "m3",
        title: "Alur Order, Webhook Idempoten & Feature Tests",
        tasks: [
          "Implementasikan pembuatan order dan handler webhook dengan DB transaction",
          "Tulis Pest/PHPUnit Feature Tests untuk enrollment & duplicate webhook",
        ],
      },
    ],
    expectedOutput:
      "Aplikasi Laravel 11/12 bersih yang siap di-deploy ke VPS NGINX + MySQL/PostgreSQL.",
    testingGuide:
      "Jalankan `php artisan test` mencakup Feature Test untuk otorisasi, N+1 check, dan webhook idempotency.",
    deploymentGuide:
      "Deploy di VPS Ubuntu dengan PHP-FPM, NGINX, Supervisor queue worker, dan SSL Let's Encrypt.",
    portfolioGuide:
      "Jelaskan bagaimana kamu menangani idempotency webhook pembayaran agar saldo/akses tidak ganda saat webhook terkirim dua kali.",
    stack: ["PHP 8", "Laravel 11/12", "MySQL/PostgreSQL", "Tailwind CSS", "NGINX"],
  },
  {
    courseSlug: "frontend-react-nextjs-app-router",
    title: "Fullstack Blog CMS & Technical Knowledge Base",
    slug: "project-fullstack-blog-cms",
    difficulty: "intermediate",
    problemStatement:
      "Bangun platform publikasi artikel teknis (seperti dev.to / dokumentasi tim) lengkap dengan editor draft/publish, pencarian full-text, bookmark, dan atribusi sumber.",
    requirements: [
      "Halaman publik SSR (`/`, `/articles`, `/articles/[slug]`) dengan metadata SEO & sitemap",
      "Dashboard penulis dengan status workflow `draft` → `review` → `published`",
      "Fitur pencarian, filter tag, bookmark, dan reading time estimator",
      "Panel admin untuk mengelola kategori dan meninjau artikel sebelum tayang",
    ],
    architectureNotes:
      "Next.js App Router Server Components untuk seluruh halaman baca publik agar SEO dan LCP optimal, digabung Route Handlers untuk mutasi CMS.",
    databaseDesignNotes:
      "Tabel `articles`, `tags`, `article_tags`, `bookmarks`, `source_citations`, dan `users` dengan indeks pada `articles(status, published_at DESC)`.",
    milestones: [
      {
        id: "m1",
        title: "Public Reader & SEO Metadata",
        tasks: [
          "Implementasikan halaman daftar artikel dengan search + filter tag",
          "Bangun halaman detail artikel dengan tipografi 72ch dan blok kode copyable",
        ],
      },
      {
        id: "m2",
        title: "Author CMS & Status Workflow",
        tasks: [
          "Bangun editor CRUD artikel dengan transisi draft/review/publish",
          "Tambahkan bookmark tersimpan per user di database",
        ],
      },
    ],
    expectedOutput:
      "Knowledge base cepat dan bersih yang bisa langsung kamu pakai sebagai blog teknis pribadimu sendiri.",
    testingGuide:
      "Verifikasi SSR HTML response, status 404 untuk slug tak dikenal, serta alur publish dari admin.",
    deploymentGuide:
      "Deploy ke Vercel atau VPS dengan Docker + backup database terjadwal.",
    portfolioGuide:
      "Tulis 3 artikel teknis tentang perjalanan belajarmu langsung di CMS buatanmu sendiri!",
    stack: ["Next.js 15", "React 19", "TypeScript", "SQLite/PostgreSQL", "Tailwind CSS"],
  },
  {
    courseSlug: "data-engineering-analytics-python-sql",
    title: "Learning Analytics Pipeline & Executive Dashboard",
    slug: "project-learning-analytics-dashboard",
    difficulty: "intermediate",
    problemStatement:
      "Bangun pipeline ETL Python + SQL analitik yang mengekstrak aktivitas belajar, menghitung retensi mingguan & tingkat kelulusan kuis, lalu menampilkannya di dashboard bersih.",
    requirements: [
      "Skrip ETL Python yang membersihkan data mentah CSV/JSON dan melaporkan baris cacat",
      "Query SQL CTE & Window Functions untuk menghitung completion rate per track dan tren mingguan",
      "API analitik yang hanya mengembalikan metrik teragregasi tanpa mengekspos PII user",
      "Tampilan dashboard ringkas dengan filter rentang waktu dan export CSV",
    ],
    architectureNotes:
      "Pisahkan skrip ETL terjadwal (cron/GitHub Actions) yang mengisi tabel ringkasan analitik dari API dashboard agar loading halaman selalu di bawah 200ms.",
    databaseDesignNotes:
      "Buat tabel analitik `fact_daily_learning_metrics(metric_date, category_id, active_users, completed_lessons, avg_quiz_score)` dengan composite primary key `(metric_date, category_id)`.",
    milestones: [
      {
        id: "m1",
        title: "Skrip ETL Idempoten",
        tasks: [
          "Tulis skrip extract-transform-validate Python dengan unit test pytest",
          "Muat hasil agregasi ke tabel fact memakai UPSERT",
        ],
      },
      {
        id: "m2",
        title: "Query Window Functions & Dashboard UI",
        tasks: [
          "Buat query perbandingan minggu ini vs minggu lalu",
          "Tampilkan KPI strip dan tabel rincian per track dengan tombol Export CSV",
        ],
      },
    ],
    expectedOutput:
      "Pipeline data yang dapat dijalankan ulang secara aman beserta dashboard metrik yang akurat.",
    testingGuide:
      "Jalankan pipeline 2 kali berturut-turut pada dataset yang sama dan pastikan total angka tidak berlipat ganda.",
    deploymentGuide:
      "Jadwalkan skrip ETL lewat cron Linux atau GitHub Actions scheduled workflow.",
    portfolioGuide:
      "Sertakan contoh hasil validasi data kotor dan perbandingan query sebelum/sesudah optimasi index.",
    stack: ["Python 3", "SQL", "PostgreSQL/SQLite", "Next.js", "CSV/JSON"],
  },
  {
    courseSlug: "ai-assisted-development-rag-apps",
    title: "Grounded Documentation Assistant (RAG Fullstack App)",
    slug: "project-grounded-rag-assistant",
    difficulty: "advanced",
    problemStatement:
      "Bangun asisten tanya-jawab berbasis dokumentasi teknis yang menjawab pertanyaan developer berdasarkan kurikulum lokal lengkap dengan sitasi tautan sumber dan penolakan halusinasi.",
    requirements: [
      "Pipeline ingestion yang memecah dokumen Markdown menjadi chunk + metadata sumber",
      "Hybrid search (keyword FTS + similarity scoring) yang mengembalikan Top-K potongan terverifikasi",
      "Backend proxy API terproteksi auth + rate limiter + pembatasan panjang prompt",
      "UI chat bersih yang selalu menampilkan panel 'Sumber Referensi' yang dapat diklik pada setiap jawaban",
    ],
    architectureNotes:
      "Backend mengelola ingestion, pencarian konteks, dan pemanggilan LLM API; frontend hanya berkomunikasi dengan endpoint `/api/assistant` tanpa pernah menyentuh API key.",
    databaseDesignNotes:
      "Tabel `doc_sources`, `doc_chunks(id, source_id, heading, content, token_count)`, dan `assistant_logs(id, user_id, question, citations_json, latency_ms)`.",
    milestones: [
      {
        id: "m1",
        title: "Document Chunker & Hybrid Retrieval",
        tasks: [
          "Bangun parser chunking berbasis heading Markdown dengan overlap",
          "Implementasikan pencarian Top-5 potongan dan uji relevansinya pada 10 pertanyaan uji",
        ],
      },
      {
        id: "m2",
        title: "Grounded Prompt API & Citation UI",
        tasks: [
          "Implementasikan backend endpoint dengan guardrail panjang input & rate limit",
          "Render jawaban lengkap dengan kartu sitasi sumber yang dapat diklik",
        ],
      },
    ],
    expectedOutput:
      "Aplikasi RAG yang jujur mengatakan 'belum tersedia di sumber' untuk pertanyaan di luar konteks dan selalu memberi tautan referensi untuk jawaban valid.",
    testingGuide:
      "Buat Golden Eval Set berisi 10 pertanyaan dalam-cakupan dan 5 pertanyaan luar-cakupan untuk mengukur akurasi sitasi dan tingkat penolakan.",
    deploymentGuide:
      "Deploy backend dan frontend dengan API key disimpan eksklusif di environment secrets server.",
    portfolioGuide:
      "Dokumentasikan hasil Golden Evaluation Set (sebelum vs sesudah tuning ukuran chunk) di README.",
    stack: ["TypeScript", "Next.js", "Python/Node", "RAG", "SQLite/pgvector"],
  },
];
