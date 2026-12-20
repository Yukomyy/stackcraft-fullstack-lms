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
      "backend-realtime-storage-oauth-graphql",
      "database-engineering-sql-postgresql",
      "software-engineering-git-clean-code-testing",
      "system-design-scalability-architecture",
      "devops-linux-docker-nginx-security",
      "cloud-aws-terraform-ansible-monitoring",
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
      "backend-realtime-storage-oauth-graphql",
      "database-engineering-sql-postgresql",
      "software-engineering-git-clean-code-testing",
      "system-design-scalability-architecture",
      "devops-linux-docker-nginx-security",
      "cloud-aws-terraform-ansible-monitoring",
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
      "backend-realtime-storage-oauth-graphql",
      "database-engineering-sql-postgresql",
      "system-design-scalability-architecture",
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
  {
    courseSlug: "backend-realtime-storage-oauth-graphql",
    title: "Kuis Real-Time (SSE/WebSockets), Object Storage S3, OAuth 2.0 & Webhooks",
    slug: "kuis-realtime-object-storage-oauth-webhooks",
    description:
      "Evaluasi desain fitur produksi: memilih protokol real-time, upload Presigned URL, Refresh Token Rotation, dan verifikasi Webhook HMAC.",
    difficulty: "advanced",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Protokol mana yang paling ringan dan ideal untuk streaming jawaban AI token-per-token dari server ke browser (1 arah)?",
        explanation:
          "Server-Sent Events (SSE) berjalan di atas HTTP biasa dengan auto-reconnect bawaan dan sangat ringan untuk aliran satu arah dari server ke browser.",
        answers: [
          { answerText: "Server-Sent Events (SSE)", isCorrect: true },
          { answerText: "FTP Binary Transfer", isCorrect: false },
          { answerText: "UDP Multicast di browser", isCorrect: false },
          { answerText: "Menyimpan file sementara lalu polling tiap 10ms", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Apa alasan utama menggunakan Presigned PUT URL untuk upload file 15 MB ke AWS S3/R2?",
        explanation:
          "Browser mengunggah langsung ke Object Storage dengan izin berbatas waktu tanpa menyumbat RAM/bandwidth server aplikasi dan tanpa membocorkan AWS Secret Key.",
        answers: [
          { answerText: "Agar file tersimpan di kolom BLOB database SQL", isCorrect: false },
          { answerText: "Agar browser bisa upload langsung ke S3/R2 secara aman tanpa membebani server aplikasi", isCorrect: true },
          { answerText: "Agar bucket S3 bisa dibuka public-write untuk semua orang", isCorrect: false },
          { answerText: "Agar ekstensi file tidak perlu divalidasi", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Fungsi kriptografi Node.js apa yang wajib dipakai saat membandingkan signature HMAC webhook agar aman dari timing attack? (1 kata)",
        explanation:
          "`crypto.timingSafeEqual` membandingkan buffer dalam waktu konstan sehingga penyerang tidak bisa menebak byte signature dari selisih waktu respons.",
        answers: [{ answerText: "timingSafeEqual", isCorrect: true }],
      },
    ],
  },
  {
    courseSlug: "system-design-scalability-architecture",
    title: "Kuis System Design, Skalabilitas & Software Maintenance ISO 14764",
    slug: "kuis-system-design-scalability-iso14764",
    description:
      "Uji keputusan arsitektur produksi: Modular Monolith, Cache-Aside, Message Queue + DLQ, dan 4 pilar Maintenance ISO/IEC 14764.",
    difficulty: "advanced",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Agar Load Balancer bisa mengarahkan request ke instance aplikasi mana pun tanpa membuat user ter-logout, di mana state sesi login wajib disimpan?",
        explanation:
          "Aplikasi di belakang Load Balancer harus stateless; simpan sesi pada store terpusat seperti Redis atau PostgreSQL.",
        answers: [
          { answerText: "Di variabel global RAM masing-masing instance Node.js", isCorrect: false },
          { answerText: "Di store terpusat bersama seperti Redis atau Database SQL", isCorrect: true },
          { answerText: "Di file lokal /tmp server", isCorrect: false },
          { answerText: "Di URL query string setiap request", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Dalam ISO/IEC 14764, aktivitas meng-upgrade versi Node.js & React sebelum End-of-Life (EOL) termasuk kategori maintenance apa?",
        explanation:
          "Adaptive Maintenance memastikan aplikasi tetap kompatibel dengan perubahan lingkungan, OS, runtime, dan API pihak ketiga.",
        answers: [
          { answerText: "Corrective", isCorrect: false },
          { answerText: "Adaptive", isCorrect: true },
          { answerText: "Perfective", isCorrect: false },
          { answerText: "Destructive", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Apa singkatan antrean khusus untuk menampung background job yang tetap gagal setelah batas retry maksimum tercapai? (3 huruf)",
        explanation:
          "DLQ (Dead-Letter Queue) menyimpan job gagal untuk diinvestigasi dan di-replay tanpa menyumbat antrean utama.",
        answers: [{ answerText: "DLQ", isCorrect: true }],
      },
    ],
  },
  {
    courseSlug: "cloud-aws-terraform-ansible-monitoring",
    title: "Kuis Cloud AWS, Backup 3-2-1, Terraform & Ansible",
    slug: "kuis-cloud-aws-backup321-iac",
    description:
      "Evaluasi keamanan jaringan VPC AWS, pengiriman email SES, aturan Backup 3-2-1, dan pemisahan peran Terraform vs Ansible.",
    difficulty: "advanced",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Di dalam arsitektur VPC AWS, di mana database produksi (PostgreSQL/RDS) seharusnya ditempatkan?",
        explanation:
          "Database produksi wajib berada di Private Subnet tanpa IP publik dan hanya menerima koneksi dari Security Group server aplikasi.",
        answers: [
          { answerText: "Di Public Subnet dengan port 5432 terbuka ke 0.0.0.0/0", isCorrect: false },
          { answerText: "Di Private Subnet yang hanya bisa diakses dari Security Group aplikasi", isCorrect: true },
          { answerText: "Di dalam bucket S3 public-read", isCorrect: false },
          { answerText: "Di DNS Route53 TXT record", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Apa makna angka '1' pada strategi Backup 3-2-1?",
        explanation:
          "Backup 3-2-1 berarti 3 salinan data, 2 media berbeda, dan minimal 1 salinan tersimpan off-site (di lokasi/vendor cloud berbeda).",
        answers: [
          { answerText: "Minimal 1 salinan tersimpan off-site di lokasi/vendor berbeda", isCorrect: true },
          { answerText: "Hanya perlu backup 1 kali dalam setahun", isCorrect: false },
          { answerText: "Cukup 1 folder backup di disk VPS yang sama", isCorrect: false },
          { answerText: "Hanya 1 tabel terpenting yang di-backup", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Tool IaC mana yang bertugas melakukan provisioning resource cloud (VPC, EC2, S3) lewat file `.tf` dan perintah `plan`/`apply`? (1 kata)",
        explanation:
          "Terraform mengelola provisioning infrastruktur secara deklaratif, sedangkan Ansible mengelola konfigurasi di dalam OS server.",
        answers: [{ answerText: "Terraform", isCorrect: true }],
      },
    ],
  },
  {
    courseSlug: "ui-ux-design-system-figma-handoff",
    title: "Kuis Aksesibilitas WCAG 2.2 AA & Design System Tokens",
    slug: "kuis-uiux-wcag-design-tokens",
    description:
      "Uji ketajamanmu dalam kontras warna, navigasi keyboard, semantic CSS tokens, dan Figma handoff.",
    difficulty: "beginner",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Berapa rasio kontras minimum standar WCAG 2.2 AA untuk teks paragraf ukuran normal?",
        explanation:
          "WCAG 2.2 AA mensyaratkan rasio kontras minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar.",
        answers: [
          { answerText: "2.0 : 1", isCorrect: false },
          { answerText: "3.0 : 1", isCorrect: false },
          { answerText: "4.5 : 1", isCorrect: true },
          { answerText: "10.0 : 1", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Mengapa elemen tombol interaktif wajib memakai tag `<button>` daripada `<div onClick>`?",
        explanation:
          "`<button>` sudah membawa fokus keyboard Tab, aktivasi Enter/Space, dan peran semantik screen reader secara native.",
        answers: [
          { answerText: "Karena `<div>` tidak bisa diberi warna background", isCorrect: false },
          { answerText: "Karena `<button>` otomatis mendukung keyboard Tab/Enter/Space dan screen reader", isCorrect: true },
          { answerText: "Karena `<button>` menonaktifkan CSS Flexbox", isCorrect: false },
          { answerText: "Tidak ada perbedaan sama sekali", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Media query CSS apa yang dipakai untuk menonaktifkan animasi berlebih bagi pengguna yang sensitif terhadap gerakan? (ketik propertinya)",
        explanation:
          "`prefers-reduced-motion` menghormati preferensi aksesibilitas OS pengguna.",
        answers: [{ answerText: "prefers-reduced-motion", isCorrect: true }],
      },
    ],
  },
  {
    courseSlug: "data-engineering-analytics-python-sql",
    title: "Kuis SQL Window Functions, ETL Idempoten & Analitik Produk",
    slug: "kuis-data-engineering-window-etl",
    description:
      "Evaluasi pemahaman CTE, Window Functions (`ROW_NUMBER`/`LAG`), pipeline ETL idempoten, dan metrik produk anti-vanity.",
    difficulty: "intermediate",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Apa perbedaan utama antara `GROUP BY` dan SQL Window Function (`OVER (PARTITION BY ...)`)?",
        explanation:
          "Window Function menghitung nilai agregasi/peringkat lintas baris tanpa menciutkan baris detail menjadi satu baris per grup.",
        answers: [
          { answerText: "Window Function mempertahankan setiap baris detail sambil menambahkan kolom hasil agregasi/peringkat", isCorrect: true },
          { answerText: "Window Function hanya berjalan di MySQL 5", isCorrect: false },
          { answerText: "GROUP BY tidak bisa digunakan bersama SUM()", isCorrect: false },
          { answerText: "Window Function menghapus data duplikat secara permanen", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Apa ciri utama sebuah pipeline ETL yang bersifat idempoten?",
        explanation:
          "Pipeline idempoten menghasilkan angka akhir yang persis sama tanpa duplikasi walau dijalankan ulang berkali-kali pada data tanggal yang sama.",
        answers: [
          { answerText: "Selalu menambah baris duplikat setiap kali dijalankan ulang", isCorrect: false },
          { answerText: "Aman dijalankan ulang berkali-kali pada periode yang sama tanpa menggandakan data (mis. pakai UPSERT)", isCorrect: true },
          { answerText: "Menghapus seluruh tabel database sebelum insert", isCorrect: false },
          { answerText: "Tidak memerlukan validasi skema", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Fungsi Window SQL apa yang mengambil nilai dari baris periode sebelumnya untuk menghitung pertumbuhan MoM/WoW? (1 kata)",
        explanation:
          "`LAG()` membaca nilai kolom dari baris sebelumnya sesuai urutan `ORDER BY` di dalam window.",
        answers: [{ answerText: "LAG", isCorrect: true }],
      },
    ],
  },
  {
    courseSlug: "ai-assisted-development-rag-apps",
    title: "Kuis AI Coding Workflow, RAG Architecture & Security Guardrails",
    slug: "kuis-ai-rag-guardrails",
    description:
      "Uji pemahaman arsitektur RAG, mencegah halusinasi lewat grounded citations, dan mengamankan API key LLM di backend.",
    difficulty: "intermediate",
    quizType: "quiz",
    passingScore: 70,
    questions: [
      {
        questionType: "mcq",
        prompt:
          "Di mana API Key penyedia LLM (Gemini/OpenAI/Anthropic) wajib disimpan pada aplikasi web fullstack?",
        explanation:
          "API Key tidak boleh masuk ke bundle frontend (`NEXT_PUBLIC_*`) — simpan eksklusif di environment server dan panggil melalui backend proxy endpoint.",
        answers: [
          { answerText: "Di variabel `NEXT_PUBLIC_API_KEY` agar mudah dipanggil dari browser", isCorrect: false },
          { answerText: "Eksklusif di environment server dan dipanggil lewat backend proxy API yang terproteksi rate limiter", isCorrect: true },
          { answerText: "Di file README.md agar rekan tim mudah menyalin", isCorrect: false },
          { answerText: "Di localStorage browser", isCorrect: false },
        ],
      },
      {
        questionType: "mcq",
        prompt:
          "Mengapa sistem RAG sebaiknya menggunakan Hybrid Retrieval (keyword/BM25 + vector similarity)?",
        explanation:
          "Vector search unggul pada makna semantik, sementara keyword/BM25 unggul pada istilah eksak seperti kode error, SKU, dan nama fungsi.",
        answers: [
          { answerText: "Untuk menggabungkan keunggulan pencarian makna semantik dan pencocokan istilah/kode eksak", isCorrect: true },
          { answerText: "Agar tidak perlu melakukan chunking dokumen", isCorrect: false },
          { answerText: "Agar LLM bebas mengarang jawaban di luar konteks", isCorrect: false },
          { answerText: "Untuk mematikan sitasi sumber", isCorrect: false },
        ],
      },
      {
        questionType: "short_answer",
        prompt:
          "Istilah teknik memecah dokumen panjang menjadi potongan kecil ber-overlap sebelum dibuat embedding di pipeline RAG? (1 kata)",
        explanation:
          "Chunking memecah dokumen menjadi potongan terukur agar relevan saat diambil retrieval dan muat dalam context window.",
        answers: [{ answerText: "Chunking", isCorrect: true }],
      },
    ],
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
  {
    courseSlug: "database-engineering-sql-postgresql",
    title: "High-Performance SQL Schema & Query Tuning Lab (100k+ Rows)",
    slug: "project-sql-schema-tuning-100k",
    difficulty: "intermediate",
    problemStatement:
      "Rancang skema PostgreSQL/SQLite 3NF untuk sistem inventaris & transaksi multi-cabang berisi 100.000+ baris data dummy, lalu optimalkan 5 query laporan berat dari >500ms menjadi <15ms dengan bukti `EXPLAIN ANALYZE`.",
    requirements: [
      "ERD ternormalisasi 3NF dengan Foreign Key, CHECK constraint, dan transaksi ACID pengurangan stok",
      "Skrip seed idempoten menghasilkan 100.000+ baris transaksi realistis",
      "Perbandingan tertulis `EXPLAIN ANALYZE` sebelum & sesudah penambahan composite B-Tree index",
      "Migrasi non-destruktif (Expand-and-Contract) tercatat rapi di folder `migrations/`",
    ],
    architectureNotes:
      "Fokus pada layer database dan benchmark skrip SQL/Node; ukur p50/p95 latency query sebelum dan sesudah optimasi.",
    databaseDesignNotes:
      "Tabel `branches`, `products`, `inventory_stocks(branch_id, product_id, qty)`, `orders`, `order_items`, dan index `(branch_id, created_at DESC)`.",
    milestones: [
      {
        id: "m1",
        title: "ERD 3NF & Seeder 100k Baris",
        tasks: [
          "Tulis DDL lengkap dengan Foreign Key dan CHECK (qty >= 0)",
          "Jalankan seeder 100.000 transaksi realistis lintas 12 bulan",
        ],
      },
      {
        id: "m2",
        title: "Benchmark EXPLAIN ANALYZE & Indexing",
        tasks: [
          "Catat waktu eksekusi 5 query sebelum indexing (Full Table Scan)",
          "Tambahkan composite index dan dokumentasikan penurunan latency & scan rows",
        ],
      },
    ],
    expectedOutput:
      "Repositori migrasi SQL + laporan benchmark performa yang menunjukkan pemahaman mendalam database engineering.",
    testingGuide:
      "Uji transaksi konkuren pengurangan stok terakhir agar tidak pernah menghasilkan stok negatif (`CHECK (qty >= 0)`).",
    deploymentGuide:
      "Jalankan PostgreSQL via Docker Compose lengkap dengan cron `pg_dump` backup terkompresi.",
    portfolioGuide:
      "Tampilkan tabel perbandingan `Before vs After` (ms & plan type) di README sebagai bukti konkret.",
    stack: ["PostgreSQL", "SQL", "Prisma/Drizzle", "Indexing", "Docker"],
  },
  {
    courseSlug: "backend-realtime-storage-oauth-graphql",
    title: "Real-Time Team Helpdesk + S3 File Attachment & Payment Webhook",
    slug: "project-realtime-helpdesk-s3-webhook",
    difficulty: "advanced",
    problemStatement:
      "Bangun aplikasi helpdesk/ticketing real-time (terinspirasi pola mobile UX internal tools) dengan live notifikasi SSE/WebSocket, upload lampiran gambar aman lewat Presigned URL Object Storage, pemisahan balasan publik vs catatan internal, dan simulasi webhook billing terverifikasi HMAC.",
    requirements: [
      "Live notifikasi tiket baru memakai SSE atau WebSocket + auto-reconnect",
      "Upload lampiran bukti gambar/PDF memakai Presigned URL (validasi whitelist MIME & batas 5 MB, nama file UUID)",
      "Pemisahan ketat tab Balasan User vs Catatan Internal khusus role teknisi/admin",
      "Endpoint webhook billing dengan verifikasi HMAC-SHA256 `timingSafeEqual` + tabel `processed_webhooks` idempoten",
    ],
    architectureNotes:
      "Pisahkan API REST + SSE stream + Presigned Upload service; gunakan Redis Pub/Sub jika menjalankan >1 worker.",
    databaseDesignNotes:
      "Tabel `tickets`, `ticket_messages(is_internal)`, `attachments(object_key, mime_type, size_bytes)`, dan `processed_webhooks(event_id UNIQUE)`.",
    milestones: [
      {
        id: "m1",
        title: "Ticketing CRUD + Live Stream SSE",
        tasks: [
          "Implementasikan status tiket (`open`, `in_progress`, `pending`, `resolved`) dan pemisahan pesan internal",
          "Tambahkan stream SSE notifikasi real-time ke dashboard teknisi",
        ],
      },
      {
        id: "m2",
        title: "Presigned Upload S3/MinIO & HMAC Webhook",
        tasks: [
          "Integrasikan upload file langsung ke MinIO/R2/S3 via Presigned URL",
          "Implementasikan verifikasi signature HMAC + tes pengiriman webhook duplikat 2x",
        ],
      },
    ],
    expectedOutput:
      "Aplikasi helpdesk real-time siap produksi dengan keamanan upload & webhook tingkat enterprise.",
    testingGuide:
      "Tulis integration test yang memastikan user biasa tidak pernah menerima `ticket_messages` dengan `is_internal = 1`, dan webhook duplikat tidak menggandakan mutasi.",
    deploymentGuide:
      "Deploy bersama MinIO/Cloudflare R2 dan pasang NGINX dengan `X-Accel-Buffering: no` untuk SSE.",
    portfolioGuide:
      "Rekam demo split-screen 2 browser yang menampilkan notifikasi real-time instan tanpa refresh.",
    stack: ["TypeScript", "Next.js/Express", "SSE/WebSockets", "S3/R2", "HMAC Webhooks"],
  },
  {
    courseSlug: "cloud-aws-terraform-ansible-monitoring",
    title: "Production Cloud Infrastructure Blueprint (Docker, CI/CD, Terraform & Backup 3-2-1)",
    slug: "project-cloud-iac-monitoring-blueprint",
    difficulty: "advanced",
    problemStatement:
      "Bangun repositori infrastruktur produksi yang dapat mereplikasi environment server fullstack secara otomatis: Dockerfile multi-stage, GitHub Actions CI, definisi Terraform (VPC/EC2/S3 private), Ansible Playbook hardening, konfigurasi Monit, dan skrip Backup 3-2-1.",
    requirements: [
      "Dockerfile multi-stage non-root user + `docker-compose.yml` produksi lengkap healthcheck",
      "Workflow GitHub Actions CI (lint, typecheck, test, build, dan `terraform validate`)",
      "Kode Terraform modular (bucket S3 private + Security Group ketat tanpa port DB publik)",
      "Ansible Playbook idempoten (UFW firewall, Docker, NGINX) + skrip cron Backup 3-2-1 + uji restore",
    ],
    architectureNotes:
      "Simpan semua konfigurasi infrastruktur dalam kode (IaC) tanpa satu pun secret hardcoded; pisahkan variabel dev vs prod.",
    databaseDesignNotes:
      "Database PostgreSQL terisolasi di jaringan internal/private subnet dengan volume persisten dan jadwal `pg_dump` terkompresi ke off-site storage.",
    milestones: [
      {
        id: "m1",
        title: "Container Hardening & CI Pipeline",
        tasks: [
          "Tulis Dockerfile multi-stage berukuran ramping dengan user non-root",
          "Pastikan GitHub Actions CI berjalan hijau pada setiap Pull Request",
        ],
      },
      {
        id: "m2",
        title: "Terraform, Ansible, Monit & Backup 3-2-1",
        tasks: [
          "Tulis definisi Terraform + validasi dengan `terraform fmt` & `terraform validate`",
          "Tambahkan Ansible Playbook, rule Monit `/api/health`, dan skrip backup + restore",
        ],
      },
    ],
    expectedOutput:
      "Template DevOps & IaC siap pakai yang membuktikan kompetensi Cloud & Deployment standar industri.",
    testingGuide:
      "Jalankan `docker compose up --build`, uji endpoint `/api/health`, dan verifikasi skrip restore database pada container kosong.",
    deploymentGuide:
      "Jalankan `terraform plan` sebelum apply dan pastikan AWS Billing Alarm aktif.",
    portfolioGuide:
      "Sertakan diagram arsitektur jaringan VPC + alur CI/CD di README proyek.",
    stack: ["Docker", "GitHub Actions", "NGINX", "AWS", "Terraform", "Ansible", "Monit"],
  },
  {
    courseSlug: "capstone-fullstack-production",
    title: "Fullstack Production SaaS Capstone (End-to-End Vertical Slice)",
    slug: "project-fullstack-production-saas-capstone",
    difficulty: "advanced",
    problemStatement:
      "Gabungkan seluruh 13 track menjadi satu produk SaaS Fullstack nyata (misal LMS, Booking/POS, atau Manajemen Inventaris) lengkap dari ERD, Auth & RBAC, UI responsif 375px–1440px, API teruji, observability, hingga deployment publik dan studi kasus wawancara.",
    requirements: [
      "Spec tertulis (Mini-PRD + ERD + Daftar Endpoint) sebelum implementasi kode",
      "Auth aman + RBAC + minimal 3 fitur inti end-to-end persisten di database relasional",
      "Uji otomatis (Unit + Integration + E2E Playwright) hijau di GitHub Actions CI",
      "Pre-launch quality gate: 0 error console, responsif 375px–1440px, `APP_DEBUG=false`, health check & backup",
    ],
    architectureNotes:
      "Bangun sebagai Modular Monolith stateless (Next.js App Router atau React + Laravel/Express) dengan pemisahan layer service/repository yang bersih.",
    databaseDesignNotes:
      "Minimal 6–10 tabel ternormalisasi lengkap foreign keys, index pada kolom filter utama, dan file migrasi + seeder idempoten.",
    milestones: [
      {
        id: "m1",
        title: "Mini-PRD, ERD & Vertical Slice #1 (Auth + Core Entity)",
        tasks: [
          "Tulis spesifikasi singkat, ERD, dan skema migrasi awal",
          "Selesaikan alur login/RBAC + 1 fitur CRUD utama sampai lulus reload F5",
        ],
      },
      {
        id: "m2",
        title: "Core Features, Testing & Performance Gate",
        tasks: [
          "Lengkapi fitur inti ke-2 & ke-3 serta tombol export/analytics",
          "Tambahkan automated test suite + audit Core Web Vitals & WCAG AA",
        ],
      },
      {
        id: "m3",
        title: "Production Deploy & Technical Interview Case Study",
        tasks: [
          "Deploy ke server/cloud dengan HTTPS, monitoring `/api/health`, dan Backup 3-2-1",
          "Tulis README studi kasus lengkap arsitektur, trade-off, dan hasil benchmark",
        ],
      },
    ],
    expectedOutput:
      "Produk Fullstack Production utuh yang siap dipresentasikan dalam technical interview maupun magang/kerja.",
    testingGuide:
      "Jalankan full test suite (`typecheck`, unit/integration, E2E) serta smoke test manual di HP 375px sebelum publikasi.",
    deploymentGuide:
      "Deploy via Docker + NGINX atau Vercel/VPS dengan pipeline CI/CD GitHub Actions otomatis.",
    portfolioGuide:
      "Siapkan penjelasan 5 menit: masalah bisnis -> desain database/arsitektur -> bug tersulit yang pernah kamu pecahkan -> rencana scaling.",
    stack: ["TypeScript", "Next.js/Laravel", "PostgreSQL/SQLite", "Docker", "Playwright", "CI/CD"],
  },
];
