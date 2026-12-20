import type { SeedCourseInput } from "@/db/seed-courses-a";

export const SEED_COURSES_PART_B: SeedCourseInput[] = [
  {
    categorySlug: "database-engineering",
    title: "Database Engineering: ERD, SQL Joins, Indexing & Redis",
    slug: "database-engineering-sql-postgresql",
    summary:
      "Rancang skema database relasional bersih (3NF), kuasai SQL Joins & agregasi, percepat query dengan Index, transaksi ACID, serta caching Redis.",
    description:
      "Aplikasi fullstack yang baik selalu berdiri di atas desain database yang solid. Kursus ini mengajarkan pemodelan ERD dari kebutuhan bisnis, normalisasi agar data tidak duplikat, penulisan query SQL yang aman dari SQL Injection, membaca `EXPLAIN` untuk optimasi index, transaksi ACID, serta peran Redis untuk caching.",
    thumbnailStyle: "cyan",
    difficulty: "intermediate",
    prerequisites: ["Fundamental Ilmu Komputer & Cara Kerja Web"],
    outcomes: [
      "Merancang ERD dan skema relasional (1:N, M:N dengan junction table) beserta foreign key constraints",
      "Menulis query SQL dengan `INNER/LEFT JOIN`, `GROUP BY`, `HAVING`, dan CTE tanpa bug duplikasi baris",
      "Menganalisis rencana eksekusi query (`EXPLAIN`) dan membuat B-Tree composite index secara tepat",
      "Menerapkan transaksi ACID (`BEGIN`/`COMMIT`/`ROLLBACK`) serta memahami pola cache-aside dengan Redis",
    ],
    stack: ["PostgreSQL", "SQLite", "MySQL", "SQL", "ERD", "Redis"],
    tags: ["SQL", "PostgreSQL", "Database", "ERD", "Indexing", "Redis"],
    finalProjectSummary:
      "Merancang skema database 15+ tabel untuk aplikasi LMS lengkap dengan migrasi SQL, composite indexes, dan query laporan progress siswa.",
    modules: [
      {
        title: "Pemodelan Relasional, ERD & SQL Joins",
        description: "Membangun struktur tabel normalisasi yang bebas anomali data.",
        lessons: [
          {
            title: "ERD, Normalisasi 1NF–3NF & Foreign Key Constraints",
            slug: "erd-normalisasi-foreign-key",
            summary:
              "Mengapa kita memecah entitas menjadi tabel relasional daripada menumpuk semuanya di satu tabel besar.",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["postgres", "sqlite"],
            content: {
              learningObjective:
                "Mampu mengubah kebutuhan fitur menjadi tabel ternormalisasi (1NF–3NF) lengkap dengan Primary Key, Foreign Key, dan Unique Constraint.",
              introduction:
                "Kesalahan klasik pemula adalah membuat satu tabel `courses` yang menyimpan kolom `lessons_text`, `category_name`, dan `instructor_email` sekaligus. Begitu 1 nama kategori berubah, ribuan baris harus diubah dan data langsung tidak konsisten.",
              mainExplanation:
                "Normalisasi memecah data berdasarkan entitas tunggalnya: `categories` menyimpan daftar kategori, `courses` merujuk ke `category_id` (relasi 1:N), dan hubungan banyak-ke-banyak seperti `courses` dengan `tags` dipisahkan ke junction table `course_tags(course_id, tag_id)`. Tambahkan `FOREIGN KEY` dan `UNIQUE` di level database agar integritas data terjaga bahkan jika ada bug di kode aplikasi.",
              conceptBreakdown: [
                {
                  title: "Relasi 1:N vs M:N",
                  detail:
                    "1:N cukup memakai satu kolom Foreign Key di sisi 'banyak' (`modules.course_id`); M:N wajib memakai tabel penghubung (`learning_path_courses`).",
                },
                {
                  title: "Constraint di Database",
                  detail:
                    "`UNIQUE (user_id, lesson_id)` pada `lesson_progress` menjamin mustahil terjadi baris progress ganda untuk lesson yang sama.",
                },
              ],
              practicalExample:
                "Skema StackCraft memisahkan `courses`, `modules`, `lessons`, `lesson_resources`, dan `source_references` sehingga satu referensi MDN bisa dikutip oleh puluhan lesson tanpa duplikasi lisensi.",
              codeExample: {
                language: "sql",
                filename: "lms-normalized-schema.sql",
                code: `CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE
);

CREATE TABLE courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('draft', 'review', 'published', 'archived'))
);`,
                explanation:
                  "`ON DELETE RESTRICT` mencegah kategori terhapus secara tak sengaja jika masih dipakai oleh kursus aktif, sementara `CHECK` mencegah status ilegal masuk ke database.",
              },
              stepByStep: [
                "Daftar seluruh kata benda utama dari PRD (User, Course, Module, Lesson, Note, Bookmark).",
                "Tentukan kardinalitas antar entitas (1:1, 1:N, atau M:N).",
                "Tambahkan `NOT NULL`, `UNIQUE`, `CHECK`, dan `FOREIGN KEY` pada DDL migrasi.",
              ],
              commonMistakes: [
                "Menyimpan daftar ID sebagai string dipisahkan koma seperti `'1,4,9'` di satu kolom teks sehingga tidak bisa di-JOIN atau di-index.",
                "Lupa mengaktifkan `PRAGMA foreign_keys = ON;` di SQLite.",
              ],
              bestPractices: [
                "Gunakan `ON DELETE CASCADE` untuk data turunan (misal `modules` saat `course` dihapus) dan `ON DELETE RESTRICT` untuk master reference (`categories`, `roles`).",
              ],
              exercise: {
                prompt:
                  "Desain 3 tabel SQL untuk fitur `quizzes`, `questions`, dan `answers` dengan relasi Foreign Key dan constraint yang tepat.",
                hint: "Setiap quiz punya banyak question, dan setiap question punya banyak pilihan answer dengan flag `is_correct`.",
                expectedOutcome:
                  "Skema 3 tabel bersih tanpa duplikasi dan otomatis bersih saat quiz dihapus.",
              },
              summary:
                "Database yang ternormalisasi dan memiliki constraint ketat membuat aplikasi jauh lebih mudah dikembangkan dan tahan bug data korup.",
              furtherReading: [
                {
                  title: "PostgreSQL Docs: Constraints",
                  url: "https://www.postgresql.org/docs/current/ddl-constraints.html",
                  note: "Panduan resmi Check, Unique, dan Foreign Key Constraints.",
                },
              ],
            },
          },
          {
            title: "SQL Joins, Agregasi & Parameterized Queries Anti-SQLi",
            slug: "sql-joins-agregasi-parameterized",
            summary:
              "Menggabungkan tabel dengan `LEFT JOIN`, menghitung statistik progress, dan menutup celah SQL Injection 100%.",
            estimatedMinutes: 25,
            sourceKeys: ["postgres", "owasp"],
            content: {
              learningObjective:
                "Mampu menulis query agregasi multi-tabel menggunakan `LEFT JOIN` + `COUNT(DISTINCT ...)` dan selalu memakai parameterized query.",
              introduction:
                "Menghitung jumlah modul, jumlah lesson, dan persentase selesai siswa dalam satu query SQL jauh lebih cepat dibandingkan menarik seluruh data ke JavaScript.",
              mainExplanation:
                "Gunakan `LEFT JOIN` ketika kamu tetap ingin menampilkan kursus meskipun belum memiliki lesson atau belum diikuti siswa. Hati-hati saat menggabungkan 2 tabel `1:N` sekaligus (`modules` dan `lessons`) karena baris bisa berlipat—gunakan `COUNT(DISTINCT m.id)` atau subquery terpisah. Dan aturan mutlak keamanan: **JANGAN PERNAH** menyambung input user ke string SQL dengan template literal; selalu pakai placeholder `?` atau `$1`.",
              conceptBreakdown: [
                {
                  title: "Prepared Statement (`?` / `$1`)",
                  detail:
                    "Driver database memisahkan struktur perintah SQL dari data parameter, sehingga input `' OR 1=1 --` diperlakukan murni sebagai teks biasa.",
                },
                {
                  title: "`COUNT(DISTINCT ...)`",
                  detail:
                    "Mencegah angka hitungan membengkak akibat Cartesian multiplication saat melakukan multi-join.",
                },
              ],
              practicalExample:
                "Query katalog StackCraft menghitung jumlah modul, jumlah lesson terpublikasi, dan jumlah lesson selesai milik user dalam satu perintah SQL terindeks.",
              codeExample: {
                language: "sql",
                filename: "course-progress-query.sql",
                code: `SELECT
  c.id,
  c.title,
  COUNT(DISTINCT m.id) AS module_count,
  COUNT(DISTINCT CASE WHEN l.status = 'published' THEN l.id END) AS lesson_count,
  COUNT(DISTINCT CASE WHEN lp.completed = 1 THEN lp.lesson_id END) AS completed_count
FROM courses c
LEFT JOIN modules m ON m.course_id = c.id
LEFT JOIN lessons l ON l.module_id = m.id
LEFT JOIN lesson_progress lp
  ON lp.lesson_id = l.id AND lp.user_id = ?
WHERE c.status = 'published'
GROUP BY c.id
ORDER BY c.id ASC;`,
                explanation:
                  "Filter `AND lp.user_id = ?` diletakkan di klausa `ON` (bukan `WHERE`) agar kursus yang belum pernah dibuka oleh siswa tetap muncul dengan `completed_count = 0`.",
              },
              stepByStep: [
                "Tulis query `SELECT` bertahap mulai dari tabel inti lalu tambah satu `JOIN` pada satu waktu.",
                "Letakkan filter tabel kanan `LEFT JOIN` di klausa `ON`, bukan di `WHERE`.",
                "Gunakan placeholder parameter untuk seluruh input dinamis (search, filter, userId).",
              ],
              commonMistakes: [
                "Menaruh `WHERE lp.user_id = ?` setelah `LEFT JOIN` yang diam-diam mengubah `LEFT JOIN` menjadi `INNER JOIN`.",
                "Menulis ``WHERE title LIKE '%${query}%'`` yang langsung membuka celah SQL Injection kritis.",
              ],
              bestPractices: [
                "Uji query agregasi dengan skenario kasus nol (kursus tanpa modul, siswa tanpa progress).",
              ],
              exercise: {
                prompt:
                  "Tulis query SQL untuk mencari 5 kursus dengan jumlah enrollment terbanyak menggunakan `LEFT JOIN course_enrollments` dan `ORDER BY enrollment_count DESC LIMIT 5`.",
                hint: "Gunakan `COUNT(ce.id) AS enrollment_count` dan `GROUP BY c.id`.",
                expectedOutcome:
                  "Query akurat dan tetap menampilkan kursus dengan 0 enrollment.",
              },
              summary:
                "Penguasaan `LEFT JOIN`, agregasi presisi, dan parameterized queries adalah tulang punggung setiap backend engineer.",
              furtherReading: [
                {
                  title: "OWASP SQL Injection Prevention Cheat Sheet",
                  url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
                  note: "Panduan resmi pencegahan SQL Injection oleh OWASP.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Indexing, Transaksi ACID & Caching Redis",
        description: "Menjaga database tetap responsif saat trafik dan volume data melonjak.",
        lessons: [
          {
            title: "B-Tree Indexing, EXPLAIN & Transaksi ACID",
            slug: "btree-indexing-explain-acid",
            summary:
              "Memahami cara kerja index mempercepat pencarian dari Full Table Scan ke milidetik serta menjaga konsistensi transaksi.",
            estimatedMinutes: 22,
            sourceKeys: ["postgres", "sqlite"],
            content: {
              learningObjective:
                "Mampu memutuskan kolom mana yang perlu di-index, membaca `EXPLAIN QUERY PLAN`, dan membungkus operasi multi-tabel dalam transaksi ACID.",
              introduction:
                "Tanpa index, mencari email user di antara 1 juta baris memaksa database membaca seluruh tabel satu per satu (Full Table Scan). Dengan B-Tree Index, database cukup melakukan ~20 langkah pencarian logaritmik.",
              mainExplanation:
                "Buat index pada kolom yang sering muncul di `WHERE`, `JOIN ON`, dan `ORDER BY` (seperti `courses(category_id)`, `lesson_progress(user_id, course_id)`, `sessions(token_hash)`). Jangan meng-index setiap kolom secara membabi buta karena setiap index memperlambat operasi `INSERT`/`UPDATE`. Untuk operasi multi-langkah seperti reset password (ubah password + tandai token terpakai + hapus seluruh sesi lama), bungkus dalam `BEGIN ... COMMIT` agar bersifat atomik (semua berhasil atau semua batal).",
              conceptBreakdown: [
                {
                  title: "Composite Index Order",
                  detail:
                    "Index `(user_id, course_id)` bisa dipakai untuk filter `user_id` saja maupun kombinasi `user_id + course_id`, tetapi kurang efektif untuk `course_id` saja.",
                },
                {
                  title: "ACID Atomicity",
                  detail:
                    "Jika langkah ke-2 gagal di tengah jalan, `ROLLBACK` membatalkan langkah ke-1 agar database tidak pernah berada di kondisi setengah jadi.",
                },
              ],
              practicalExample:
                "Fungsi `completePasswordReset()` di StackCraft memakai blok `BEGIN / COMMIT / ROLLBACK` untuk mengubah password, menandai token reset, dan mencabut seluruh sesi lama secara atomik.",
              codeExample: {
                language: "sql",
                filename: "index-and-transaction.sql",
                code: `-- Composite index untuk mempercepat dashboard progress siswa
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_course
  ON lesson_progress(user_id, course_id);

-- Cek apakah index benar-benar digunakan oleh query planner
EXPLAIN QUERY PLAN
SELECT lesson_id, completed
FROM lesson_progress
WHERE user_id = 1 AND course_id = 3;`,
                explanation:
                  "Jika output `EXPLAIN QUERY PLAN` menampilkan `SEARCH lesson_progress USING INDEX idx_lesson_progress_user_course`, berarti query sudah menghindari Full Table Scan.",
              },
              stepByStep: [
                "Identifikasi query paling sering dijalankan di halaman katalog, dashboard, dan auth.",
                "Jalankan `EXPLAIN` (PostgreSQL) atau `EXPLAIN QUERY PLAN` (SQLite) sebelum dan sesudah menambah index.",
                "Gunakan transaksi pada setiap endpoint yang memodifikasi lebih dari satu tabel.",
              ],
              commonMistakes: [
                "Membungkus kolom ber-index dengan fungsi seperti `WHERE LOWER(email) = ?` tanpa expression index sehingga index tidak terpakai (solusinya: simpan email dalam lowercase sejak awal!).",
              ],
              bestPractices: [
                "Normalisasi data seperti `email.toLowerCase()` saat insert agar lookup `WHERE email = ?` selalu memanfaatkan UNIQUE index.",
              ],
              exercise: {
                prompt:
                  "Mengapa operasi membuat Course baru beserta Module pertama dan Lesson pertamanya dalam JSON Importer sebaiknya dibungkus transaksi `BEGIN ... COMMIT`?",
                hint: "Pikirkan apa yang terjadi bila validasi Lesson ke-2 gagal setelah Course sudah terlanjur di-insert.",
                expectedOutcome:
                  "Tanpa transaksi, akan tersisa Course yatim/parsial; dengan transaksi, seluruh batch di-rollback bersih.",
              },
              summary:
                "Indexing tepat sasaran dan transaksi ACID menjaga kecepatan sekaligus integritas data aplikasi produksi.",
              furtherReading: [
                {
                  title: "SQLite Query Planning & Indexing",
                  url: "https://www.sqlite.org/queryplanner.html",
                  note: "Penjelasan kristal tentang B-Tree index (Public Domain).",
                },
              ],
            },
          },
          {
            title: "NoSQL vs Relational & Pola Caching Redis",
            slug: "nosql-relational-redis-caching",
            summary:
              "Kapan memilih SQL vs dokumen NoSQL dan bagaimana Redis dipakai untuk cache & rate limiting.",
            estimatedMinutes: 18,
            sourceKeys: ["postgres"],
            content: {
              learningObjective:
                "Memahami trade-off database relasional (PostgreSQL/MySQL) vs NoSQL (MongoDB/Redis) sehingga tidak memilih teknologi hanya karena tren.",
              introduction:
                "Pemula sering bertanya: 'Lebih bagus PostgreSQL atau MongoDB?'. Jawaban arsitek senior selalu berbasis struktur data dan pola akses aplikasimu.",
              mainExplanation:
                "Untuk 90% aplikasi bisnis dan LMS—di mana entitas saling berelasi kuat (User ↔ Enrollment ↔ Course ↔ Module ↔ Lesson ↔ Progress)—**database relasional (PostgreSQL/MySQL/SQLite)** adalah pilihan paling kokoh, apalagi PostgreSQL juga mendukung kolom `JSONB` untuk metadata fleksibel. Gunakan **Redis** (in-memory key-value store) sebagai lapisan pendamping untuk cache katalog, distributed rate limiting, dan job queue.",
              conceptBreakdown: [
                {
                  title: "Cache-Aside Pattern",
                  detail:
                    "Cek Redis dulu → jika *cache miss*, baca dari SQL → simpan di Redis dengan TTL (misal 60 detik) → kembalikan hasil.",
                },
                {
                  title: "Distributed Rate Limiting",
                  detail:
                    "Saat backend berjalan di lebih dari 1 server container, counter rate-limit di memori lokal tidak terbagi; Redis menyatukannya.",
                },
              ],
              practicalExample:
                "StackCraft memakai SQLite/SQL untuk kebenaran data transaksional dan rate limiter in-memory di single-node dev yang siap dipindah ke Redis saat multi-instance.",
              codeExample: {
                language: "typescript",
                filename: "cache-aside-pattern.ts",
                code: `async function getCachedCatalog(
  cache: { get: (k: string) => Promise<string | null>; setEx: (k: string, ttl: number, v: string) => Promise<void> },
  fetchFromSql: () => Promise<unknown>
) {
  const key = "catalog:published:v1";
  const hit = await cache.get(key);
  if (hit) return JSON.parse(hit);

  const fresh = await fetchFromSql();
  await cache.setEx(key, 60, JSON.stringify(fresh));
  return fresh;
}`,
                explanation:
                  "TTL 60 detik membatasi usia data basi, dan admin cukup memanggil `cache.del(key)` setiap kali kursus baru dipublikasikan.",
              },
              stepByStep: [
                "Default ke database relasional (SQL) untuk data inti berelasi.",
                "Tambahkan Redis hanya saat metrik latensi/beban baca atau kebutuhan multi-instance memerlukannya.",
              ],
              commonMistakes: [
                "Memakai NoSQL untuk data keuangan/transaksional yang butuh relasi ketat lalu kerepotan meniru JOIN secara manual di kode.",
              ],
              bestPractices: [
                "Selalu tetapkan TTL pada key cache agar memori Redis tidak penuh tak terkendali.",
              ],
              exercise: {
                prompt:
                  "Tentukan mana yang lebih cocok disimpan di PostgreSQL vs Redis: (a) riwayat pembayaran, (b) counter rate-limit per IP per menit, (c) nilai kuis siswa.",
                hint: "Pertimbangkan sifat permanen & relasional vs sementara & akses ultra-cepat.",
                expectedOutcome:
                  "(a) dan (c) di PostgreSQL; (b) di Redis.",
              },
              summary:
                "Pilih SQL sebagai sumber kebenaran utama dan Redis sebagai akselerator performa bila skalanya membutuhkan.",
              furtherReading: [
                {
                  title: "PostgreSQL Official Documentation",
                  url: "https://www.postgresql.org/docs/",
                  note: "Referensi resmi database relasional open-source.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "software-engineering",
    title: "Software Engineering: Git Flow, Clean Code, SOLID & Testing",
    slug: "software-engineering-git-clean-code-testing",
    summary:
      "Bekerja layaknya engineer profesional: kolaborasi Git/GitHub, kode bersih mudah dibaca, prinsip SOLID, serta unit, integration, dan E2E testing.",
    description:
      "Bisa membuat fitur berjalan di localhost hanyalah separuh perjalanan. Kursus ini mengajarkan disiplin rekayasa perangkat lunak yang membedakan junior dari engineer siap tim: branching Git rapi, refactor kode bersih, arsitektur modular, dan jaring pengaman tes otomatis agar perubahan fitur tidak merusak fitur lama.",
    thumbnailStyle: "violet",
    difficulty: "intermediate",
    prerequisites: ["JavaScript Modern: Fundamental, DOM & Asynchronous"],
    outcomes: [
      "Menggunakan Git branching, Pull Request, rebase/merge, dan commit message konvensional",
      "Menerapkan Clean Code dan prinsip SOLID secara pragmatis (tanpa over-engineering)",
      "Menulis Unit & Integration Test untuk logika bisnis dan endpoint API",
      "Merancang End-to-End Test lintas viewport dengan Playwright",
    ],
    stack: ["Git", "GitHub", "Clean Code", "SOLID", "Unit/Integration Tests", "Playwright"],
    tags: ["Git", "Testing", "Clean Code", "SOLID", "QA"],
    finalProjectSummary:
      "Menyusun suite integration test otomatis untuk seluruh alur kritis LMS (Auth, Enroll, Progress, Quiz, Admin RBAC) dan menjalankan CI check.",
    modules: [
      {
        title: "Git Workflow & Clean Code Pragmatis",
        description: "Kolaborasi aman dan keterbacaan kode jangka panjang.",
        lessons: [
          {
            title: "Git Branching, Conventional Commits & Code Review",
            slug: "git-branching-conventional-commits",
            summary:
              "Menjaga histori proyek bersih dan mudah di-rollback dengan feature branch dan Pull Request terfokus.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["progit", "github"],
            content: {
              learningObjective:
                "Mampu menjalankan alur kerja feature-branch Git, menulis commit message yang informatif, dan melakukan self-review sebelum merge.",
              introduction:
                "Saat proyek baru mulai membesar, mengedit langsung di branch `main` tanpa commit terstruktur membuat kamu kesulitan melacak perubahan mana yang memicu bug.",
              mainExplanation:
                "Buat branch baru untuk setiap fitur atau perbaikan (`feat/lesson-notes`, `fix/catalog-pagination`). Buat commit kecil yang atomik (1 commit = 1 tujuan jelas) memakai format Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`). Sebelum merge, baca ulang `git diff` sendiri untuk membuang `console.log` sisa dan memeriksa edge case.",
              conceptBreakdown: [
                {
                  title: "Atomic Commit",
                  detail:
                    "Commit terfokus memudahkan `git revert` bila suatu fitur bermasalah tanpa harus mengembalikan seluruh pekerjaan minggu itu.",
                },
                {
                  title: "`.gitignore` Disiplin",
                  detail:
                    "Jangan pernah memasukkan `node_modules/`, `.env`, `.next/`, atau file database lokal sementara ke dalam Git.",
                },
              ],
              practicalExample:
                "Setiap tahap pengembangan StackCraft dipisahkan menjadi perubahan terverifikasi sehingga build dan test selalu hijau.",
              codeExample: {
                language: "bash",
                filename: "git-feature-flow.sh",
                code: `# Buat branch fitur baru dari main terbaru
git checkout -b feat/quiz-grading

# Cek perubahan sebelum stage
git status
git diff --stat

# Commit terstruktur
git add src/lib/quiz-service.ts src/tests/quiz.test.ts
git commit -m "feat(practice): add deterministic MCQ & short-answer grading"`,
                explanation:
                  "Pesan commit menyebutkan scope `(practice)` dan maksud perubahan secara ringkas agar mudah dicari lewat `git log`.",
              },
              stepByStep: [
                "Periksa `.gitignore` sebelum commit pertama agar rahasia tidak ter-track.",
                "Biasakan membuat branch per fitur meski bekerja sendirian.",
                "Jalankan `npm run typecheck && npm test` sebelum melakukan commit.",
              ],
              commonMistakes: [
                "Menulis pesan commit `'update'`, `'fix'`, `'final2'` yang tidak memberi konteks apa pun seminggu kemudian.",
                "Menggabungkan refactor 40 file dengan perbaikan 1 bug kritis dalam satu commit raksasa.",
              ],
              bestPractices: [
                "Kecilkan ukuran Pull Request/commit agar mudah ditinjau dalam 10 menit.",
              ],
              exercise: {
                prompt:
                  "Ubah 3 pesan commit buruk ini menjadi Conventional Commits yang jelas: (1) 'nambah login', (2) 'benerin bug filter', (3) 'nulis test'.",
                hint: "Gunakan pola `<type>(<scope>): <ringkasan imperatif>`.",
                expectedOutcome:
                  "Contoh: `feat(auth): implement scrypt login and HttpOnly session cookie`.",
              },
              summary:
                "Git yang rapi adalah jaring pengaman dan rekam jejak profesionalisme yang langsung dilihat perekrut di GitHub-mu.",
              furtherReading: [
                {
                  title: "Pro Git Book: Branching Workflows",
                  url: "https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows",
                  note: "Buku referensi Git resmi (referensi tautan).",
                },
              ],
            },
          },
          {
            title: "Clean Code, Prinsip SOLID & Batas Abstraksi",
            slug: "clean-code-solid-pragmatis",
            summary:
              "Menulis fungsi yang mudah dipahami 6 bulan lagi tanpa terjebak over-engineering.",
            estimatedMinutes: 20,
            sourceKeys: ["mdn"],
            content: {
              learningObjective:
                "Mampu menerapkan penamaan deskriptif, early return, Single Responsibility, dan Dependency Inversion secara seimbang.",
              introduction:
                "Kode dibaca 10 kali lebih sering daripada ditulis. Clean Code bukan tentang membuat puluhan folder abstraksi rumit, melainkan membuat maksud kode langsung jelas saat dibaca sekali lewat.",
              mainExplanation:
                "Mulai dari tiga kebiasaan berdampak besar: (1) **Nama jujur** (`calculateCourseProgressPercent` bukan `calc`), (2) **Early Return** untuk menghindari `if` bersarang 5 tingkat, dan (3) **Single Responsibility**—pisahkan akses database (`lms-service.ts`), keamanan (`security.ts`), dan presentasi UI (`components/`).",
              conceptBreakdown: [
                {
                  title: "Early Return / Guard Clauses",
                  detail:
                    "Tangani kondisi error/kosong di bagian atas fungsi lalu `return`, sehingga alur sukses utama berada di indentasi paling datar.",
                },
                {
                  title: "Rule of Three",
                  detail:
                    "Jangan buru-buru membuat abstraksi rumit sebelum pola yang sama benar-benar berulang minimal 3 kali.",
                },
              ],
              practicalExample:
                "Route Handler StackCraft memisahkan guard auth, validasi input, dan eksekusi service sehingga tiap file pendek dan mudah diuji.",
              codeExample: {
                language: "typescript",
                filename: "early-return.ts",
                code: `// Bersih dengan Guard Clauses (Early Return)
export function canAccessLesson(
  isPreview: boolean,
  isAuthenticated: boolean,
  isEnrolled: boolean
): boolean {
  if (isPreview) return true;
  if (!isAuthenticated) return false;
  return isEnrolled;
}`,
                explanation:
                  "Tanpa `else` bertingkat, setiap aturan bisnis terbaca berurutan dari atas ke bawah dalam 3 detik.",
              },
              stepByStep: [
                "Periksa fungsi yang lebih dari 50 baris: apakah ia mencampur 2 tanggung jawab?",
                "Ganti nested `if/else` dalam dengan guard clauses.",
                "Hapus kode mati (commented-out code) karena histori sudah tersimpan aman di Git.",
              ],
              commonMistakes: [
                "Membuat 6 layer Factory/AbstractBaseService untuk aplikasi CRUD sederhana (over-engineering).",
              ],
              bestPractices: [
                "Tulis komentar hanya untuk menjelaskan *mengapa* (keputusan bisnis/edge case), bukan mengulang *apa* yang sudah jelas dari kodenya.",
              ],
              exercise: {
                prompt:
                  "Refactor fungsi dengan 3 tingkat `if/else` untuk validasi pendaftaran kursus menjadi fungsi datar memakai early returns.",
                hint: "Cek user null → cek kursus tidak ditemukan → cek status bukan published → jalankan insert.",
                expectedOutcome:
                  "Kode lebih pendek, datar, dan mudah dibaca.",
              },
              summary:
                "Kode bersih yang sederhana jauh lebih unggul dibandingkan abstraksi pintar yang sulit dipahami rekan tim.",
              furtherReading: [
                {
                  title: "MDN Web Docs: JavaScript Guide",
                  url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
                  note: "Referensi sintaks dan praktik bersih JavaScript.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Automated Testing: Unit, Integration & E2E",
        description: "Memastikan fitur benar-benar bekerja setelah setiap perubahan kode.",
        lessons: [
          {
            title: "Strategi Testing Trophy: Unit, Integration & Playwright E2E",
            slug: "testing-trophy-unit-integration-playwright",
            summary:
              "Menulis tes yang menguji perilaku nyata (bukan detail internal rapuh) untuk kepercayaan diri saat deploy.",
            estimatedMinutes: 25,
            sourceKeys: ["playwright", "nodejs"],
            content: {
              learningObjective:
                "Mampu memilih jenis tes yang tepat (Unit, Integration, E2E) dan menulis integration test dengan database terisolasi.",
              introduction:
                "Mengklik seluruh halaman secara manual setiap kali mengubah 1 baris kode tidak akan bertahan lama. Automated test memberi umpan balik dalam hitungan detik.",
              mainExplanation:
                "Gunakan **Unit Test** untuk fungsi murni (password hashing, grading kuis, parser CSV, sanitasi URL), **Integration Test** untuk memastikan alur DB + Auth + RBAC + Progress benar-benar tersimpan dan menolak akses ilegal, serta **Playwright E2E** untuk memverifikasi alur utama pengguna di browser nyata lintas ukuran layar (`375px` hingga `1440px`).",
              conceptBreakdown: [
                {
                  title: "Isolated Test Database",
                  detail:
                    "Setiap suite test menunjuk `DATABASE_PATH` ke file sementara atau `:memory:` agar tidak merusak data development lokal.",
                },
                {
                  title: "Playwright Semantic Locators",
                  detail:
                    "Gunakan `getByRole('button', { name: 'Daftar Kursus' })` alih-alih selector CSS rapuh seperti `.div > span:nth-child(3)`.",
                },
              ],
              practicalExample:
                "Suite `npm test` di StackCraft menjalankan tes otomatis terhadap hashing, RBAC, enrollment, progress tracking, notes, bookmarks, grading kuis, dan JSON/CSV import.",
              codeExample: {
                language: "typescript",
                filename: "auth-integration.test.ts",
                code: `import test from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword } from "../lib/security";

test("password hashing produces unique salted hashes and verifies accurately", () => {
  const hashA = hashPassword("BelajarFullstack2026!");
  const hashB = hashPassword("BelajarFullstack2026!");

  assert.notEqual(hashA, hashB);
  assert.equal(verifyPassword("BelajarFullstack2026!", hashA), true);
  assert.equal(verifyPassword("SalahPassword", hashA), false);
});`,
                explanation:
                  "Node.js sudah menyediakan `node:test` dan `node:assert/strict` secara bawaan sehingga kamu bisa mulai menulis tes cepat tanpa konfigurasi berat.",
              },
              stepByStep: [
                "Tulis minimal 1 test untuk setiap alur kritis (Auth, Enrollment, Progress, Quiz, Admin RBAC).",
                "Pastikan tes menguji kasus gagal (401, 403, input tidak valid), bukan hanya happy path.",
                "Jalankan `npm run typecheck && npm test` sebelum merilis perubahan.",
              ],
              commonMistakes: [
                "Hanya mengecek apakah halaman me-render tanpa error, sementara tombol submit dan penyimpanan DB tidak pernah diuji.",
              ],
              bestPractices: [
                "Setiap kali menemukan bug di produksi/manual QA, tulis 1 regression test sebelum memperbaikinya agar bug itu tidak pernah kembali.",
              ],
              exercise: {
                prompt:
                  "Buat daftar 5 test case wajib (termasuk minimal 2 negative test case) untuk fitur Quiz Submission.",
                hint: "Cakup skor benar, skor sebagian, status lulus/tidak lulus, akses tanpa login, dan ID quiz tidak ditemukan.",
                expectedOutcome:
                  "Checklist test case yang mencakup happy path maupun edge case keamanan.",
              },
              summary:
                "Testing bukan beban tambahan—ia adalah akselerator yang membuat kamu berani mengubah kode tanpa takut merusak fitur lama.",
              furtherReading: [
                {
                  title: "Playwright Official Documentation",
                  url: "https://playwright.dev/docs/intro",
                  note: "Panduan resmi E2E testing lintas browser oleh Microsoft (Apache 2.0).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "devops-deployment",
    title: "DevOps, Linux, Docker, NGINX, CI/CD & OWASP Security",
    slug: "devops-linux-docker-nginx-security",
    summary:
      "Bawa aplikasimu dari localhost ke server produksi yang aman: Linux CLI & SSH, Docker Compose, NGINX Reverse Proxy + SSL, GitHub Actions, dan checklist OWASP.",
    description:
      "Fullstack engineer tidak berhenti di `localhost:3000`. Kursus ini membekali kamu kemampuan merilis, mengamankan, dan mengotomatisasi aplikasi web di dunia nyata: manajemen server Linux & SSH key, kontainerisasi Docker, konfigurasi NGINX + HTTPS Let's Encrypt, pipeline CI/CD GitHub Actions, serta mitigasi kerentanan OWASP Top 10.",
    thumbnailStyle: "zinc",
    difficulty: "advanced",
    prerequisites: [
      "Backend REST API dengan Node.js, Express & Auth",
      "Software Engineering: Git Flow, Clean Code, SOLID & Testing",
    ],
    outcomes: [
      "Mengelola server VPS Linux secara aman menggunakan SSH key dan firewall UFW",
      "Membuat Dockerfile multi-stage yang ramping serta Docker Compose untuk app + database",
      "Mengonfigurasi NGINX sebagai Reverse Proxy dengan sertifikat SSL/TLS HTTPS",
      "Membangun workflow CI/CD GitHub Actions (typecheck, test, build) dan audit keamanan OWASP Top 10",
    ],
    stack: ["Linux", "SSH", "Docker", "NGINX", "GitHub Actions", "OWASP"],
    tags: ["DevOps", "Linux", "Docker", "NGINX", "CI/CD", "Security"],
    finalProjectSummary:
      "Menyiapkan Dockerfile, konfigurasi NGINX HTTPS, dan pipeline GitHub Actions CI untuk menjalankan automated tests setiap kali push ke repository.",
    modules: [
      {
        title: "Linux Server, Docker & NGINX Reverse Proxy",
        description: "Infrastruktur deployment modern yang konsisten dari lokal hingga VPS/Cloud.",
        lessons: [
          {
            title: "Linux CLI, SSH Key & Dasar Manajemen VPS",
            slug: "linux-cli-ssh-key-vps",
            summary:
              "Mengamankan akses server VPS dengan SSH key, non-root user, dan firewall tanpa ribet.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["nginx", "owasp"],
            content: {
              learningObjective:
                "Mampu menyiapkan autentikasi SSH berbasis key-pair, memahami izin file Linux (`chmod`), serta langkah hardening dasar VPS.",
              introduction:
                "Men-deploy proyek ke Vercel atau Netlify sangat cepat untuk frontend/Next.js, tetapi memahami VPS Linux + SSH memberi kamu kendali penuh saat mengelola backend API, worker, atau database sendiri.",
              mainExplanation:
                "Begitu menyewa VPS Ubuntu/Debian baru, jangan biarkan login `root` memakai password terbuka ke internet (bot brute-force memindai port 22 dalam hitungan menit). Buat user biasa dengan hak `sudo`, salin public key `ed25519` ke `~/.ssh/authorized_keys`, matikan `PasswordAuthentication`, dan aktifkan firewall `ufw` hanya untuk port 22 (SSH), 80 (HTTP), dan 443 (HTTPS).",
              conceptBreakdown: [
                {
                  title: "SSH Public/Private Key",
                  detail:
                    "Private key tetap aman di laptopmu (`~/.ssh/id_ed25519`), public key diletakkan di server—jauh lebih aman daripada password biasa.",
                },
                {
                  title: "Environment Secrets di Server",
                  detail:
                    "Simpan `.env` produksi langsung di server dengan izin terbatas `chmod 600 .env`.",
                },
              ],
              practicalExample:
                "Setup VPS Ubuntu siap produksi untuk menjalankan aplikasi Next.js atau Laravel di balik NGINX.",
              codeExample: {
                language: "bash",
                filename: "vps-hardening.sh",
                code: `# 1. Buat SSH key modern di mesin lokal
ssh-keygen -t ed25519 -C "deploy@stackcraft"

# 2. Di server VPS: aktifkan firewall hanya untuk SSH, HTTP, HTTPS
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status`,
                explanation:
                  "Tiga aturan `ufw` di atas menutup seluruh port internal (seperti port database 5432/3306 atau port Node 3005) dari akses internet langsung.",
              },
              stepByStep: [
                "Buat SSH key `ed25519` di lokal dan daftarkan public key saat provisioning VPS.",
                "Verifikasi login SSH key berhasil sebelum mematikan password login.",
                "Aktifkan firewall `ufw` dan pastikan port aplikasi internal hanya bind ke `127.0.0.1`.",
              ],
              commonMistakes: [
                "Membuka port PostgreSQL (5432) atau MySQL (3306) ke publik `0.0.0.0/0` tanpa firewall.",
              ],
              bestPractices: [
                "Bind proses Node.js/Laravel ke `127.0.0.1` dan serahkan koneksi publik HTTPS kepada NGINX Reverse Proxy.",
              ],
              exercise: {
                prompt:
                  "Sebutkan 3 port yang perlu dibuka pada firewall VPS untuk web app HTTPS dan jelaskan mengapa port database tidak termasuk di dalamnya.",
                hint: "Bandingkan port 22, 80, 443 dengan port 5432/3306.",
                expectedOutcome:
                  "Port 22/80/443 dibuka untuk SSH & web; database hanya diakses lokal lewat loopback/private network.",
              },
              summary:
                "Hardening dasar VPS hanya memakan 10 menit tetapi mencegah mayoritas serangan otomatis di server publik.",
              furtherReading: [
                {
                  title: "NGINX Official Beginner's Guide",
                  url: "https://nginx.org/en/docs/beginners_guide.html",
                  note: "Panduan resmi server NGINX (2-clause BSD).",
                },
              ],
            },
          },
          {
            title: "Docker Multi-Stage Build & NGINX Reverse Proxy + SSL",
            slug: "docker-multistage-nginx-ssl",
            summary:
              "Menghilangkan masalah 'di laptopku jalan' dengan Docker dan memasang HTTPS otomatis lewat NGINX.",
            estimatedMinutes: 25,
            sourceKeys: ["docker", "nginx"],
            content: {
              learningObjective:
                "Mampu menulis Dockerfile multi-stage untuk Next.js/Node.js dan konfigurasi NGINX reverse proxy dengan header keamanan.",
              introduction:
                "Perbedaan versi Node.js, PHP, atau ekstensi OS antara laptop Windows dan server Ubuntu sering membuat deployment gagal. Docker mengemas aplikasi beserta runtime-nya secara identik.",
              mainExplanation:
                "Multi-stage Dockerfile memisahkan tahap `builder` (install devDependencies & kompilasi TypeScript/Next.js) dari tahap `runner` (hanya menyimpan hasil build produksi dengan ukuran image jauh lebih kecil dan user non-root). Di depan container, NGINX menerima trafik HTTPS (port 443), mengakhiri TLS (Certbot/Let's Encrypt), dan meneruskan request ke container (`proxy_pass http://127.0.0.1:3005`).",
              conceptBreakdown: [
                {
                  title: "Multi-Stage Build",
                  detail:
                    "Mengurangi ukuran image Docker dari ~1GB menjadi ~150MB serta mengurangi attack surface karena compiler tidak ikut ke production.",
                },
                {
                  title: "Reverse Proxy Headers",
                  detail:
                    "Teruskan `X-Forwarded-For` dan `X-Forwarded-Proto` agar backend tahu IP asli client dan bahwa koneksi sudah HTTPS.",
                },
              ],
              practicalExample:
                "Konfigurasi NGINX meneruskan domain `learn.example.com` ke aplikasi Node.js lokal port 3005.",
              codeExample: {
                language: "nginx",
                filename: "stackcraft.nginx.conf",
                code: `server {
    listen 80;
    server_name learn.example.com;

    location / {
        proxy_pass http://127.0.0.1:3005;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
                explanation:
                  "Setelah file ini aktif, jalankan `sudo certbot --nginx -d learn.example.com` untuk mengaktifkan sertifikat SSL HTTPS gratis dan auto-redirect dari HTTP.",
              },
              stepByStep: [
                "Buat `.dockerignore` agar `node_modules` dan `.git` tidak ikut ter-copy ke build context.",
                "Tulis Dockerfile 2-stage (`builder` dan `runner`) dengan user non-root.",
                "Konfigurasi NGINX reverse proxy lalu uji sintaks dengan `sudo nginx -t` sebelum reload.",
              ],
              commonMistakes: [
                "Menjalankan proses di dalam Docker container sebagai `root` dan menaruh file `.env` permanen di dalam image layer.",
              ],
              bestPractices: [
                "Inject environment variables saat container dijalankan (`docker run --env-file`), bukan saat `docker build`.",
              ],
              exercise: {
                prompt:
                  "Tulis daftar file/folder yang wajib masuk `.dockerignore` untuk proyek Next.js + SQLite.",
                hint: "Sertakan `node_modules`, `.next`, `.git`, `.env`, dan file `.db` lokal.",
                expectedOutcome:
                  "Build context ramping dan aman dari kebocoran file rahasia.",
              },
              summary:
                "Kombinasi Docker + NGINX + Let's Encrypt adalah standar deployment profesional yang portabel di VPS maupun cloud mana pun.",
              furtherReading: [
                {
                  title: "Docker Docs: Multi-stage builds",
                  url: "https://docs.docker.com/build/building/multi-stage/",
                  note: "Referensi resmi multi-stage Docker build.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "CI/CD GitHub Actions & Keamanan OWASP Top 10",
        description: "Otomasi gerbang kualitas dan audit keamanan sebelum rilis.",
        lessons: [
          {
            title: "Pipeline CI GitHub Actions untuk Typecheck, Test & Build",
            slug: "cicd-github-actions-pipeline",
            summary:
              "Memastikan setiap push/PR otomatis melewati `typecheck`, `test`, dan `build` sebelum di-merge.",
            estimatedMinutes: 18,
            sourceKeys: ["github"],
            content: {
              learningObjective:
                "Mampu menulis workflow YAML GitHub Actions yang menjalankan validasi otomatis pada setiap Pull Request.",
              introduction:
                "Continuous Integration (CI) bertindak sebagai penjaga gerbang otomatis: kode yang gagal kompilasi TypeScript atau gagal unit test tidak akan pernah lolos ke branch `main`.",
              mainExplanation:
                "Cukup tambahkan satu file YAML di `.github/workflows/ci.yml`. Setiap kali kamu `git push`, GitHub menyiapkan runner Linux bersih, menjalankan `npm ci` (bukan `npm install`, agar versi lockfile persis sama), lalu mengeksekusi `npm run typecheck`, `npm test`, dan `npm run build`.",
              conceptBreakdown: [
                {
                  title: "`npm ci` vs `npm install`",
                  detail:
                    "`npm ci` menginstal persis sesuai `package-lock.json` dan gagal cepat jika lockfile tidak sinkron—ideal untuk CI.",
                },
                {
                  title: "GitHub Secrets",
                  detail:
                    "Simpan token deployment di Settings → Secrets and Variables, jangan pernah di file YAML.",
                },
              ],
              practicalExample:
                "Workflow CI StackCraft memvalidasi TypeScript, suite test database/auth, dan production build Next.js secara otomatis.",
              codeExample: {
                language: "yaml",
                filename: ".github/workflows/ci.yml",
                code: `name: CI Verification
on: [push, pull_request]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run typecheck
      - run: npm test
      - run: npm run build`,
                explanation:
                  "Workflow 18 baris ini langsung memberi badge status hijau/merah di setiap Pull Request GitHub.",
              },
              stepByStep: [
                "Buat folder `.github/workflows/` di root proyek.",
                "Tambahkan `ci.yml` dengan langkah checkout, setup runtime, install, typecheck, test, dan build.",
                "Aktifkan Branch Protection di GitHub agar merge ke `main` mewajibkan job `verify` lulus.",
              ],
              commonMistakes: [
                "Menonaktifkan test di CI hanya agar pipeline terlihat hijau.",
              ],
              bestPractices: [
                "Jaga durasi CI di bawah 3–5 menit dengan memanfaatkan dependency caching.",
              ],
              exercise: {
                prompt:
                  "Tambahkan langkah Playwright E2E test sebagai job kedua (`e2e`) yang baru berjalan jika job `verify` sukses (`needs: verify`).",
                hint: "Gunakan keyword `needs: verify` di definisi job kedua.",
                expectedOutcome:
                  "Pipeline dua tahap yang hemat menit runner jika typecheck sudah gagal.",
              },
              summary:
                "CI/CD sederhana sejak hari pertama membentuk kebiasaan engineering kelas produksi bahkan pada proyek pribadi.",
              furtherReading: [
                {
                  title: "GitHub Docs: Understanding GitHub Actions",
                  url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions",
                  note: "Dokumentasi resmi GitHub Actions (CC BY 4.0).",
                },
              ],
            },
          },
          {
            title: "Checklist Keamanan Aplikasi Web (OWASP Top 10)",
            slug: "keamanan-aplikasi-web-owasp",
            summary:
              "Mitigasi praktis Broken Access Control, Injection, XSS, CSRF, dan Misconfiguration pada aplikasi Fullstack.",
            estimatedMinutes: 22,
            sourceKeys: ["owasp"],
            content: {
              learningObjective:
                "Mampu mengaudit aplikasi fullstack terhadap 5 kerentanan OWASP paling sering terjadi di proyek nyata.",
              introduction:
                "Keamanan bukan fitur tambahan di akhir proyek—ia adalah bagian dari setiap query SQL, header HTTP, dan endpoint API yang kamu tulis.",
              mainExplanation:
                "Lima celah OWASP yang wajib selalu diperiksa: (1) **Broken Access Control** (pastikan cek role & ownership `user_id` di server), (2) **Injection** (100% parameterized queries), (3) **XSS** (auto-escaping, sanitasi URL `javascript:`, jangan pakai `dangerouslySetInnerHTML` pada input user), (4) **CSRF** (`SameSite=Lax` + verifikasi Origin pada mutasi), dan (5) **Security Misconfiguration** (security headers `X-Content-Type-Options`, `X-Frame-Options`, tanpa secrets di source code).",
              conceptBreakdown: [
                {
                  title: "Defense in Depth",
                  detail:
                    "Gabungkan beberapa lapis pertahanan: validasi input + parameterized SQL + cookie `HttpOnly` + Origin check + security headers.",
                },
                {
                  title: "Safe URL Sanitization",
                  detail:
                    "Saat user mengirim URL portofolio/GitHub, tolak protokol selain `http://` dan `https://` agar link tidak bisa mengeksekusi JavaScript.",
                },
              ],
              practicalExample:
                "StackCraft menerapkan `next.config.ts` security headers, `verifySameOrigin()`, `checkRateLimit()`, `sanitizeUrl()`, dan prepared statements di seluruh API.",
              codeExample: {
                language: "typescript",
                filename: "security-headers.ts",
                code: `export const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];`,
                explanation:
                  "Header ini melindungi browser pengguna dari MIME-sniffing, clickjacking iframe, dan kebocoran URL sensitif pada header Referer.",
              },
              stepByStep: [
                "Audit seluruh query DB untuk memastikan nol interpolasi string.",
                "Audit seluruh endpoint mutasi untuk cek `getCurrentUser()`, RBAC, dan Origin check.",
                "Pasang security headers global dan pastikan `.env` ada di `.gitignore`.",
              ],
              commonMistakes: [
                "Menganggap aplikasi internal atau proyek portofolio tidak perlu proteksi keamanan.",
              ],
              bestPractices: [
                "Jalankan checklist OWASP singkat sebelum setiap rilis fitur baru.",
              ],
              exercise: {
                prompt:
                  "Lakukan mini-audit pada endpoint `/api/projects/submit`: identifikasi 3 potensi serangan (XSS URL, akses tanpa login, spam submit) dan sebutkan mitigasinya.",
                hint: "Cocokkan dengan `sanitizeUrl`, `getCurrentUser`, dan `checkRateLimit`.",
                expectedOutcome:
                  "Daftar 3 ancaman beserta kontrol mitigasi yang sudah konkret.",
              },
              summary:
                "Memahami OWASP Top 10 sejak tahap belajar membuat kamu langsung unggul dibandingkan mayoritas kandidat junior.",
              furtherReading: [
                {
                  title: "OWASP Top Ten Project",
                  url: "https://owasp.org/www-project-top-ten/",
                  note: "Daftar resmi 10 risiko keamanan web teratas (CC BY 3.0).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "ui-ux-product",
    title: "UI/UX Engineering, Design System & Figma Handoff",
    slug: "ui-ux-design-system-figma-handoff",
    summary:
      "Jembatani desain dan kode: information architecture, hierarki visual, WCAG accessibility, token design system, dan slicing Figma presisi.",
    description:
      "Fullstack developer tidak harus menjadi ilustrator, tetapi mampu membangun antarmuka yang bersih, terstruktur, dan nyaman dipakai membuat produkmu naik kelas. Kursus ini membahas cara berpikir produk (user flow & IA), prinsip Swiss/minimalist SaaS UI, aksesibilitas WCAG 2.2 AA, serta menerjemahkan Figma ke komponen kode secara akurat.",
    thumbnailStyle: "teal",
    difficulty: "beginner",
    prerequisites: ["HTML Semantik, Modern CSS & Tailwind CSS"],
    outcomes: [
      "Merancang User Flow dan Information Architecture sebelum membuat mockup atau kode",
      "Menerapkan hierarki visual, spacing scale 4/8px, dan rasio kontras WCAG AA minimal 4.5:1",
      "Membangun design system berbasis semantic tokens dan komponen reusable (Button, Card, Input, Empty/Loading/Error states)",
      "Melakukan Figma-to-Code handoff secara sistematis tanpa hardcode ukuran piksel kaku",
    ],
    stack: ["UI/UX", "Information Architecture", "Design Systems", "WCAG AA", "Figma"],
    tags: ["UI/UX", "Design System", "Figma", "Accessibility"],
    finalProjectSummary:
      "Menyusun dokumentasi Design System lengkap (tokens, tipografi, komponen, states, dan aturan responsif) lalu mengimplementasikannya pada halaman katalog & dashboard.",
    modules: [
      {
        title: "Information Architecture, Hierarki & Aksesibilitas",
        description: "Merancang antarmuka fungsional yang mengutamakan kejelasan konten.",
        lessons: [
          {
            title: "Information Architecture, User Flow & Hierarki Visual",
            slug: "ia-user-flow-hierarki-visual",
            summary:
              "Menentukan apa yang paling penting dilihat pengguna dalam 3 detik pertama di setiap halaman.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["webdev"],
            content: {
              learningObjective:
                "Mampu menyusun peta informasi (IA) dan hierarki visual satu-fokus pada halaman SaaS/LMS tanpa elemen dekoratif mengganggu.",
              introduction:
                "UI yang terlihat 'berantakan' atau terasa seperti template AI generik hampir selalu disebabkan oleh tidak adanya hierarki visual: semua elemen berteriak minta perhatian dengan gradien, bayangan tebal, dan warna neon sekaligus.",
              mainExplanation:
                "Gunakan aturan 3 tingkat hierarki di setiap layar: (1) **Aksi/Konten Primer** (1 CTA utama atau isi pelajaran), (2) **Konteks Sekunder** (metadata, progress, filter), dan (3) **Latar & Pembatas Halus** (border 1px, whitespace lega). Selalu desain empat kondisi wajib setiap layar: *Ideal*, *Loading*, *Empty*, dan *Error*.",
              conceptBreakdown: [
                {
                  title: "Spacing Scale Konsisten",
                  detail:
                    "Gunakan kelipatan `4px/8px` (`4, 8, 12, 16, 24, 32, 48, 64px`) agar jarak antar komponen terasa ritmis dan rapi.",
                },
                {
                  title: "Empty & Error State",
                  detail:
                    "Saat pencarian katalog menghasilkan 0 hasil, tampilkan pesan jelas + tombol 'Reset Filter' (jangan layar putih kosong!).",
                },
              ],
              practicalExample:
                "Halaman `/courses` menempatkan search & filter rapi di atas grid, membatasi setiap kartu pada informasi esensial, dan menyediakan tombol reset saat hasil kosong.",
              codeExample: {
                language: "tsx",
                filename: "EmptyState.tsx",
                code: `import { SearchX } from "lucide-react";

export function EmptyState({
  title,
  description,
  onReset,
}: {
  title: string;
  description: string;
  onReset?: () => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-[var(--color-border)] p-10 text-center">
      <SearchX className="mx-auto mb-3 h-8 w-8 text-[var(--color-muted-foreground)]" aria-hidden="true" />
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">{description}</p>
      {onReset && (
        <button type="button" onClick={onReset} className="mt-4 btn-secondary">
          Reset Filter
        </button>
      )}
    </div>
  );
}`,
                explanation:
                  "Ikon SVG Lucide dengan `aria-hidden='true'`, tipografi ringkas, dan tombol pemulihan langsung memperbaiki pengalaman saat data kosong.",
              },
              stepByStep: [
                "Tentukan 1 tujuan utama halaman sebelum menggambar wireframe.",
                "Gunakan maksimum 1 warna aksen utama (`#2563EB`) untuk elemen interaktif.",
                "Rancang komponen Loading Skeleton, Empty State, dan Error Alert sejak awal.",
              ],
              commonMistakes: [
                "Menggunakan emoji OS (🚀🔥✨) sebagai ikon antarmuka profesional—selalu pakai SVG konsisten seperti Lucide Icons.",
              ],
              bestPractices: [
                "Beri label teks yang jelas pada aksi penting dan tambahkan `aria-label` untuk tombol ikon-only.",
              ],
              exercise: {
                prompt:
                  "Tinjau halaman Student Dashboard: sebutkan 3 informasi paling krusial yang harus terlihat di atas lipatan layar (above the fold) tanpa scroll.",
                hint: "Pikirkan apa yang ingin langsung dilakukan pelajar yang cuma punya waktu 1 jam hari ini.",
                expectedOutcome:
                  "Tombol 'Lanjutkan Belajar', progress kursus aktif, dan target belajar harian.",
              },
              summary:
                "Desain hebat mengurangi beban kognitif pengguna agar energi mereka 100% terserap pada tujuan utamanya.",
              furtherReading: [
                {
                  title: "web.dev: Learn Design",
                  url: "https://web.dev/learn/design",
                  note: "Panduan resmi desain web responsif & aksesibel.",
                },
              ],
            },
          },
          {
            title: "WCAG 2.2 AA: Kontras, Keyboard Nav & Reduced Motion",
            slug: "wcag-kontras-keyboard-reduced-motion",
            summary:
              "Memastikan seluruh pengguna dapat menavigasi, membaca, dan mengoperasikan aplikasi tanpa hambatan.",
            estimatedMinutes: 18,
            sourceKeys: ["webdev", "mdn"],
            content: {
              learningObjective:
                "Mampu memeriksa kontras warna >= 4.5:1, fokus keyboard terlihat, target sentuh >= 44px, dan dukungan `prefers-reduced-motion`.",
              introduction:
                "Aksesibilitas bukan hanya untuk pengguna screen reader—ia juga membantu power-user yang menavigasi dengan keyboard, pengguna layar HP di luar ruangan, dan pengguna yang sensitif terhadap animasi gerak.",
              mainExplanation:
                "Empat standar wajib di setiap proyek modern: (1) rasio kontras teks normal minimal **4.5:1**, (2) jangan pernah menghapus focus outline tanpa menggantinya dengan `focus-visible:ring-2`, (3) berikan `scroll-padding-top` setinggi sticky navbar agar elemen terfokus tidak tertutup header (WCAG 2.2 Focus Not Obscured), dan (4) hormati `prefers-reduced-motion`.",
              conceptBreakdown: [
                {
                  title: "Focus Not Obscured",
                  detail:
                    "Saat user menekan Tab di halaman panjang, `scroll-padding-top: 80px` mencegah elemen fokus sembunyi di balik navbar sticky.",
                },
                {
                  title: "Touch Target Minimum",
                  detail:
                    "Tombol dan tab di mobile minimal tinggi/lebar `40–44px` agar mudah ditekan ibu jari tanpa salah pencet.",
                },
              ],
              practicalExample:
                "StackCraft menerapkan skip-to-content link, visible focus ring, `scroll-padding-top`, dan media query reduced motion di `globals.css`.",
              codeExample: {
                language: "css",
                filename: "accessibility-core.css",
                code: `html {
  scroll-padding-top: 5rem;
}

:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
                explanation:
                  "Tiga blok CSS kecil ini langsung mengangkat kualitas aksesibilitas seluruh aplikasi secara global.",
              },
              stepByStep: [
                "Pasang aturan `:focus-visible`, `scroll-padding-top`, dan `prefers-reduced-motion` di CSS global.",
                "Uji navigasi halaman utama sampai form login hanya dengan tombol Tab dan Enter.",
              ],
              commonMistakes: [
                "Menulis `outline: none` global yang membuat pengguna keyboard buta terhadap posisi kursornya.",
              ],
              bestPractices: [
                "Gunakan warna DAN teks/ikon bersama-sama untuk status (misal ikon centang + teks 'Lulus', bukan sekadar titik hijau).",
              ],
              exercise: {
                prompt:
                  "Coba buka halaman `/courses`, tekan tombol `Tab` 10 kali berturut-turut, dan verifikasi apakah posisi fokus selalu terlihat jelas tanpa tertutup navbar.",
                hint: "Periksa tautan skip-link di tekanan Tab pertama.",
                expectedOutcome:
                  "Setiap elemen interaktif memiliki ring fokus kontras dan urutan tab yang logis.",
              },
              summary:
                "Aksesibilitas yang dibangun sejak awal jauh lebih mudah dan murah dibandingkan menambalnya di akhir.",
              furtherReading: [
                {
                  title: "web.dev: Learn Accessibility",
                  url: "https://web.dev/learn/accessibility",
                  note: "Kurikulum aksesibilitas web resmi oleh Google.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Design System & Figma-to-Code Handoff",
        description: "Menerjemahkan token desain menjadi komponen produksi yang konsisten.",
        lessons: [
          {
            title: "Menerjemahkan Figma Auto-Layout & Token ke Komponen Kode",
            slug: "figma-autolayout-token-ke-kode",
            summary:
              "Cara membaca frame Figma seperti engineer: petakan Auto-Layout ke Flexbox/Grid dan style ke CSS tokens.",
            estimatedMinutes: 18,
            sourceKeys: ["tailwind", "webdev"],
            content: {
              learningObjective:
                "Mampu membaca spesifikasi Figma (Auto-Layout, padding, gap, color styles, typography) dan memetakannya langsung ke token Tailwind/CSS.",
              introduction:
                "Slicing Figma yang buruk meniru koordinat `position: absolute; top: 312px; left: 48px`. Slicing yang benar menerjemahkan maksud tata letak (Auto-Layout = Flexbox/Grid) agar halaman tetap lentur di semua ukuran layar.",
              mainExplanation:
                "Saat membuka file Figma, periksa tiga hal secara berurutan: (1) **Variables / Styles** → sinkronkan dengan `:root` CSS tokens, (2) **Auto-Layout direction, padding, gap, dan hug/fill behavior** → petakan ke `flex-row`/`flex-col`, `p-*`, `gap-*`, `w-full`/`flex-1`, dan (3) **Component Variants** → petakan ke props TypeScript (`variant`, `size`, `disabled`).",
              conceptBreakdown: [
                {
                  title: "Hug vs Fill Container",
                  detail:
                    "Hug contents ≈ `w-fit`; Fill container ≈ `flex-1` atau `w-full`.",
                },
                {
                  title: "Component API Alignment",
                  detail:
                    "Samakan nama varian di Figma (`primary`, `secondary`, `ghost`) dengan prop komponen React agar komunikasi desainer-developer mulus.",
                },
              ],
              practicalExample:
                "Design system StackCraft menyimpan sumber token di `design-system/stackcraft/tokens.json` & `tokens.css` lalu menerapkannya di seluruh komponen Next.js.",
              codeExample: {
                language: "json",
                filename: "design-tokens-excerpt.json",
                code: `{
  "color": {
    "background": { "$value": "#F8FAFC", "$type": "color" },
    "foreground": { "$value": "#1E293B", "$type": "color" },
    "accent": { "$value": "#2563EB", "$type": "color" },
    "border": { "$value": "#E2E8F0", "$type": "color" }
  }
}`,
                explanation:
                  "Format W3C Design Tokens (`$value`, `$type`) bisa dibaca baik oleh plugin Figma maupun pipeline CSS/Tailwind.",
              },
              stepByStep: [
                "Audit warna dan ukuran font unik di desain sebelum menulis CSS.",
                "Petakan frame utama ke CSS Grid dan komponen dalam ke Flexbox.",
                "Uji tampilan hasil slicing di 375px, 768px, 1024px, dan 1440px.",
              ],
              commonMistakes: [
                "Menyalin tinggi tetap (`height: 420px`) pada kartu teks sehingga teks panjang terpotong atau meluber keluar kartu.",
              ],
              bestPractices: [
                "Biarkan tinggi kartu mengalir secara alami (`min-h-*`) mengikuti konten dinamis dari database.",
              ],
              exercise: {
                prompt:
                  "Petakan sebuah Figma Auto-Layout frame horizontal (padding 16px, gap 12px, align center, width Fill) menjadi class Tailwind CSS.",
                hint: "Gabungkan `flex items-center gap-3 p-4 w-full`.",
                expectedOutcome:
                  "Mapping presisi tanpa satu pun nilai piksel absolut yang kaku.",
              },
              summary:
                "Figma-to-Code yang sistematis mempercepat pengerjaan frontend sekaligus menjaga kualitas visual setara tim produk profesional.",
              furtherReading: [
                {
                  title: "Tailwind CSS: Theme Variables",
                  url: "https://tailwindcss.com/docs/theme",
                  note: "Panduan token tema resmi Tailwind CSS v4.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "data-engineering-analytics",
    title: "Data Engineering & Analytics: Python, SQL & Pipeline ETL",
    slug: "data-engineering-analytics-python-sql",
    summary:
      "Perluas skill fullstack ke dunia data: pengolahan Python modern, SQL Window Functions, data modeling analitik, dan pipeline ETL/ELT.",
    description:
      "Aplikasi modern menghasilkan data bernilai tinggi—mulai dari metrik retensi siswa hingga analitik transaksi. Kursus ini menjembatani software engineer ke fondasi Data Engineering: Python untuk transformasi data, SQL analitik (`CTE`, `WINDOW FUNCTIONS`), desain Star Schema, serta prinsip membangun pipeline ETL/ELT yang idempoten.",
    thumbnailStyle: "orange",
    difficulty: "intermediate",
    prerequisites: ["Database Engineering: ERD, SQL Joins, Indexing & Redis"],
    outcomes: [
      "Menulis skrip Python bersih untuk ekstraksi, pembersihan, dan validasi dataset CSV/JSON",
      "Menguasai SQL Analitik: CTE (`WITH`), Window Functions (`ROW_NUMBER`, `RANK`, `SUM OVER`), dan agregasi kohort",
      "Memahami perbedaan OLTP (aplikasi) vs OLAP (analitik) dan pemodelan Fact/Dimension table",
      "Merancang pipeline ETL/ELT yang idempoten dengan validasi kualitas data",
    ],
    stack: ["Python 3", "SQL Analytics", "ETL/ELT", "Data Modeling", "CSV/JSON"],
    tags: ["Python", "Data Engineering", "SQL", "Analytics", "ETL"],
    finalProjectSummary:
      "Membangun skrip ETL Python + query analitik SQL yang mengolah log belajar menjadi ringkasan retensi mingguan dan tingkat penyelesaian per track.",
    modules: [
      {
        title: "SQL Analitik Lanjutan & Pemodelan Data",
        description: "Mengubah data transaksional menjadi wawasan metrik yang akurat.",
        lessons: [
          {
            title: "CTE & SQL Window Functions untuk Analitik Produk",
            slug: "cte-sql-window-functions",
            summary:
              "Menghitung peringkat kursus, running total, dan perbandingan antar periode langsung di SQL.",
            estimatedMinutes: 22,
            isPreview: true,
            sourceKeys: ["postgres", "sqlite"],
            content: {
              learningObjective:
                "Mampu menulis Common Table Expressions (`WITH`) dan Window Functions (`ROW_NUMBER`, `SUM() OVER`) untuk laporan analitik.",
              introduction:
                "`GROUP BY` menggabungkan banyak baris menjadi satu baris ringkasan. Bagaimana jika kamu ingin tetap melihat detail setiap kursus sekaligus peringkatnya di dalam masing-masing kategori? Di situlah Window Functions bersinar.",
              mainExplanation:
                "CTE (`WITH ... AS (...)`) memecah query analitik kompleks menjadi langkah-langkah bernama yang mudah dibaca. Window Function memakai klausa `OVER (PARTITION BY ... ORDER BY ...)` untuk melakukan kalkulasi lintas baris tanpa menghilangkan detail tiap baris.",
              conceptBreakdown: [
                {
                  title: "PARTITION BY",
                  detail:
                    "Membagi hasil menjadi kelompok terpisah (misal per `category_id`) sebelum memberi peringkat `ROW_NUMBER()`.",
                },
                {
                  title: "OLTP vs OLAP",
                  detail:
                    "OLTP optimal untuk transaksi cepat per baris (insert progress); OLAP optimal untuk pemindaian agregasi jutaan baris historis.",
                },
              ],
              practicalExample:
                "Query leaderboard internal untuk mengurutkan kursus dengan durasi terpadat di setiap track kurikulum.",
              codeExample: {
                language: "sql",
                filename: "window-analytics.sql",
                code: `WITH course_stats AS (
  SELECT
    c.id,
    c.title,
    cat.name AS track_name,
    c.estimated_minutes
  FROM courses c
  JOIN categories cat ON cat.id = c.category_id
  WHERE c.status = 'published'
)
SELECT
  track_name,
  title,
  estimated_minutes,
  ROW_NUMBER() OVER (
    PARTITION BY track_name
    ORDER BY estimated_minutes DESC
  ) AS rank_in_track
FROM course_stats;`,
                explanation:
                  "CTE membuat langkah persiapan data jelas terbaca, lalu `ROW_NUMBER() OVER (...)` memberi peringkat independen per track.",
              },
              stepByStep: [
                "Tulis subquery/CTE pertama dan verifikasi baris hasilnya.",
                "Tambahkan Window Function dengan `PARTITION BY` dan `ORDER BY` eksplisit.",
                "Pastikan definisi metrik (misal aktif vs selesai) disepakati dengan jelas.",
              ],
              commonMistakes: [
                "Mencoba memfilter hasil Window Function langsung di `WHERE`—bungkus dalam CTE dulu lalu filter di query luar.",
              ],
              bestPractices: [
                "Beri nama CTE secara deskriptif (`daily_active_learners`, bukan `t1`, `t2`).",
              ],
              exercise: {
                prompt:
                  "Gunakan `SUM(estimated_minutes) OVER (ORDER BY sort_order)` untuk menghitung kumulatif jam belajar sepanjang sebuah Learning Path.",
                hint: "Urutkan berdasarkan urutan kursus di `learning_path_courses`.",
                expectedOutcome:
                  "Setiap baris menampilkan durasi kursus sekaligus total kumulatif dari awal jalur.",
              },
              summary:
                "CTE dan Window Functions adalah superpower SQL yang memisahkan developer biasa dari engineer yang melek data.",
              furtherReading: [
                {
                  title: "PostgreSQL Docs: Window Functions",
                  url: "https://www.postgresql.org/docs/current/tutorial-window.html",
                  note: "Tutorial resmi Window Functions PostgreSQL.",
                },
              ],
            },
          },
          {
            title: "Python untuk Pembersihan Data & Pipeline ETL Idempoten",
            slug: "python-pembersihan-data-etl",
            summary:
              "Membangun skrip Extract-Transform-Load yang aman dijalankan ulang tanpa menciptakan data duplikat.",
            estimatedMinutes: 20,
            sourceKeys: ["python"],
            content: {
              learningObjective:
                "Mampu menulis skrip ETL Python modular dengan validasi skema dan prinsip idempotency (`UPSERT`).",
              introduction:
                "Di dunia nyata, data dari spreadsheet atau API pihak ketiga selalu kotor: spasi berlebih, format tanggal campur-aduk, kolom kosong, atau baris duplikat.",
              mainExplanation:
                "Pipeline **ETL (Extract, Transform, Load)** mengekstrak data mentah, membersihkan/memvalidasi tipenya di tahap Transform, lalu memuatnya ke database target dengan operasi **idempoten** (`INSERT ... ON CONFLICT DO UPDATE`). Artinya, jika pipeline dijalankan ulang 2 kali karena gangguan jaringan, hasil akhirnya tetap persis sama tanpa baris ganda.",
              conceptBreakdown: [
                {
                  title: "Idempotency",
                  detail:
                    "Menjalankan job yang sama berulang kali menghasilkan state akhir yang identik—syarat wajib pipeline produksi.",
                },
                {
                  title: "Dead-Letter / Quarantine Row",
                  detail:
                    "Pisahkan baris tidak valid ke log error dengan nomor baris agar 1 baris rusak tidak menghentikan seluruh proses secara diam-diam.",
                },
              ],
              practicalExample:
                "Pola validasi impor CSV/JSON di Admin CMS StackCraft menerapkan prinsip ETL yang sama: parse → validasi schema & license → upsert aman.",
              codeExample: {
                language: "python",
                filename: "clean_courses_etl.py",
                code: `import csv
from pathlib import Path

VALID_LEVELS = {"beginner", "intermediate", "advanced"}

def transform_rows(csv_path: Path) -> tuple[list[dict], list[str]]:
    clean, errors = [], []
    with csv_path.open(encoding="utf-8", newline="") as f:
        for line_no, row in enumerate(csv.DictReader(f), start=2):
            title = (row.get("title") or "").strip()
            level = (row.get("difficulty") or "").strip().lower()
            if not title or level not in VALID_LEVELS:
                errors.append(f"Baris {line_no}: judul/level tidak valid")
                continue
            clean.append({"title": title, "difficulty": level})
    return clean, errors`,
                explanation:
                  "Fungsi ini memisahkan baris valid dan baris bermasalah lengkap dengan nomor baris untuk pelaporan transparan.",
              },
              stepByStep: [
                "Pisahkan fungsi `extract`, `transform`, dan `load` agar tahap transformasi bisa diuji tanpa database.",
                "Gunakan `ON CONFLICT DO UPDATE` (upsert) di tahap Load.",
                "Catat metrik ringkas: `total_read`, `inserted`, `updated`, dan `rejected`.",
              ],
              commonMistakes: [
                "Mengabaikan encoding UTF-8 pada file CSV sehingga karakter khusus rusak.",
              ],
              bestPractices: [
                "Validasi data di gerbang masuk sebelum menyentuh tabel analitik inti.",
              ],
              exercise: {
                prompt:
                  "Modifikasi fungsi Python di atas agar juga menolak durasi `estimated_minutes` yang bukan bilangan bulat positif.",
                hint: "Bungkus `int(row.get('estimated_minutes', 0))` dalam `try/except ValueError`.",
                expectedOutcome:
                  "Input `'abc'` atau `-10` masuk ke daftar `errors` tanpa membuat skrip crash.",
              },
              summary:
                "Pipeline ETL yang bersih dan idempoten memastikan metrik dashboard selalu bisa dipercaya.",
              furtherReading: [
                {
                  title: "Python Official Docs: csv module",
                  url: "https://docs.python.org/3/library/csv.html",
                  note: "Dokumentasi standar pustaka Python 3 (PSF License).",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Metrik Produk & Visualisasi Dashboard Bermakna",
        description: "Menampilkan angka yang mendorong tindakan, bukan grafik hiasan.",
        lessons: [
          {
            title: "Merancang Dashboard Metrik yang Fungsional (Anti Vanity Metrics)",
            slug: "dashboard-metrik-fungsional",
            summary:
              "Memilih indikator yang benar-benar membantu pelajar dan admin mengambil keputusan nyata.",
            estimatedMinutes: 15,
            sourceKeys: ["webdev"],
            content: {
              learningObjective:
                "Mampu membedakan actionable metrics vs vanity metrics dan menyajikannya secara ringkas di dashboard.",
              introduction:
                "Banyak dashboard dipenuhi 8 grafik warna-warni yang terlihat ramai tetapi tidak membantu pengguna memutuskan langkah berikutnya.",
              mainExplanation:
                "Pada LMS, metrik yang actionable bagi siswa adalah: (1) lesson mana yang harus dilanjutkan sekarang, (2) berapa persen progress kursus aktif, dan (3) apakah target harian (misal 60–90 menit/hari) tercapai. Bagi admin: jumlah konten berstatus `review` yang perlu diverifikasi dan tingkat kelulusan kuis.",
              conceptBreakdown: [
                {
                  title: "Actionable Metric",
                  detail:
                    "Setiap angka pada kartu KPI idealnya terhubung ke tindakan nyata (misal '3 Lesson di Bookmark → Buka').",
                },
                {
                  title: "Data Density Balance",
                  detail:
                    "Gunakan 3–4 KPI ringkas di strip atas diikuti tabel/daftar kerja yang dapat difilter.",
                },
              ],
              practicalExample:
                "Student Dashboard StackCraft menghindari grafik hiasan palsu dan menampilkan progress nyata langsung dari tabel `lesson_progress`, `notes`, dan `bookmarks`.",
              codeExample: {
                language: "typescript",
                filename: "progress-metrics.ts",
                code: `export function computeCompletionPercent(completed: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((completed / total) * 100));
}`,
                explanation:
                  "Guard `total <= 0` dan `Math.min(100, ...)` mencegah tampilan `NaN%` atau `105%` pada UI dashboard.",
              },
              stepByStep: [
                "Tanyakan untuk setiap angka di dashboard: 'Keputusan apa yang berubah jika angka ini naik atau turun?'",
                "Hapus grafik yang tidak menjawab pertanyaan nyata pengguna.",
              ],
              commonMistakes: [
                "Menampilkan grafik dengan data dummy hardcoded di aplikasi produksi.",
              ],
              bestPractices: [
                "Gunakan `tabular-nums` dan label satuan eksplisit (`menit`, `lesson`, `%`).",
              ],
              exercise: {
                prompt:
                  "Pilih 4 KPI paling berguna untuk halaman Admin Overview di LMS yang memiliki fitur kurasi materi dan source attribution.",
                hint: "Sertakan total kursus published, item menunggu review, total siswa aktif, dan sumber terverifikasi.",
                expectedOutcome:
                  "Empat KPI langsung mencerminkan kesehatan operasional platform.",
              },
              summary:
                "Dashboard yang baik fokus pada kejelasan angka riil dari database dan aksi langsung berikutnya.",
              furtherReading: [
                {
                  title: "web.dev: Measure What Matters",
                  url: "https://web.dev/articles/vitals",
                  note: "Contoh filosofi pemilihan metrik inti yang berdampak.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "ai-assisted-development",
    title: "AI-Assisted Engineering, Prompting & Aplikasi RAG",
    slug: "ai-assisted-development-rag-apps",
    summary:
      "Gunakan AI coding tools secara disiplin tanpa kehilangan kemampuan engineering, lalu bangun aplikasi berbasis LLM API & Retrieval-Augmented Generation (RAG).",
    description:
      "Developer modern bekerja berdampingan dengan AI coding agent, sekaligus sering diminta mengintegrasikan fitur AI ke produk web. Kursus ini membahas dua sisi: workflow AI-assisted coding & debugging yang terverifikasi (anti copy-paste buta), serta arsitektur membangun aplikasi AI nyata memakai LLM API, chunking dokumen, embeddings, dan RAG.",
    thumbnailStyle: "fuchsia",
    difficulty: "advanced",
    prerequisites: [
      "Backend REST API dengan Node.js, Express & Auth",
      "Database Engineering: ERD, SQL Joins, Indexing & Redis",
    ],
    outcomes: [
      "Menerapkan AI coding workflow yang disiplin: spesifikasi → review diff → automated test → audit keamanan",
      "Memahami cara kerja token, context window, temperature, dan structured JSON outputs pada LLM API",
      "Merancang arsitektur RAG (Chunking → Embeddings → Vector Search → Grounded Prompt + Citations)",
      "Mencegah prompt injection, kebocoran API key, dan halusinasi data pada aplikasi AI produksi",
    ],
    stack: ["LLM APIs", "Prompt Engineering", "RAG", "Vector Search", "FastAPI/Node"],
    tags: ["AI", "LLM", "RAG", "Prompt Engineering", "Fullstack"],
    finalProjectSummary:
      "Merancang layanan tanya-jawab dokumentasi teknis berbasis RAG yang wajib menyertakan sitasi sumber dan menolak mengarang jawaban di luar konteks.",
    modules: [
      {
        title: "Disiplin AI-Assisted Coding & Debugging",
        description: "Mempercepat produktivitas tanpa terjebak kode rapuh atau halusinasi library.",
        lessons: [
          {
            title: "Workflow AI Coding Agent yang Disiplin & Verifikasi Kode",
            slug: "workflow-ai-coding-verifikasi",
            summary:
              "Bagaimana memakai AI sebagai akselerator belajar & engineering sambil tetap menguasai arsitektur sendiri.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["owasp", "github"],
            content: {
              learningObjective:
                "Mampu menyusun spesifikasi prompt teknis yang terukur dan mengaudit output kode AI terhadap bug, versi library, dan keamanan.",
              introduction:
                "AI coding assistant bisa mempercepat pengerjaan fitur 3–5x, tetapi bagi pemula yang menyalin kode tanpa paham alurnya, AI justru bisa mempercepat terciptanya *technical debt* dan celah keamanan.",
              mainExplanation:
                "Terapkan siklus 4 langkah: (1) **Specify** — berikan konteks arsitektur, batasan stack, dan kriteria selesai yang jelas, (2) **Constrain** — larang penggunaan dependency tak perlu atau data palsu, (3) **Inspect** — baca diff baris demi baris dan pastikan API yang dipakai benar-benar ada di versi library proyek, dan (4) **Verify** — buktikan dengan `tsc --noEmit`, unit/integration test, dan uji manual.",
              conceptBreakdown: [
                {
                  title: "Context Quality > Prompt Length",
                  detail:
                    "Menyertakan skema database, tipe TypeScript, dan pesan error lengkap jauh lebih efektif daripada menulis instruksi abstrak panjang.",
                },
                {
                  title: "Anti-Hallucination Check",
                  detail:
                    "Selalu verifikasi nama paket npm/Composer dan opsi API sebelum menginstal untuk mencegah serangan *slopsquatting*.",
                },
              ],
              practicalExample:
                "Saat belajar materi baru 1 jam/hari, minta AI menjelaskan *mengapa* suatu pendekatan dipilih dan membuat soal latihan untuk kamu kerjakan sendiri, bukan sekadar minta jawaban jadi.",
              codeExample: {
                language: "markdown",
                filename: "engineering-prompt-template.md",
                code: `Konteks:
- Stack: Next.js 15 App Router, TypeScript strict, SQLite (node:sqlite)
- File terkait: src/lib/lms-service.ts

Tugas:
- Tambahkan fungsi toggleBookmark(userId, lessonId) dengan prepared statements.

Batasan:
- Jangan tambah package eksternal.
- Tangani kasus lessonId tidak ditemukan dengan return null.
- Sertakan 2 unit test (tambah & hapus bookmark).`,
                explanation:
                  "Prompt terstruktur dengan Konteks + Tugas + Batasan + Kriteria Tes menghasilkan kode yang rapi dan siap langsung diverifikasi.",
              },
              stepByStep: [
                "Pahami masalah dan tuliskan kriteria selesai sebelum meminta bantuan AI.",
                "Minta penjelasan trade-off saat menemui kode yang belum kamu pahami.",
                "Selalu jalankan typecheck dan automated test setelah menerapkan perubahan.",
              ],
              commonMistakes: [
                "Menempelkan API key produksi atau kredensial database ke dalam prompt chat eksternal.",
                "Menerima kode AI yang mematikan validasi keamanan (`dangerouslySetInnerHTML`, `verify=False`) tanpa mengecek.",
              ],
              bestPractices: [
                "Perlakukan kode dari AI sama seperti Pull Request dari rekan baru: wajib di-review dan dites.",
              ],
              exercise: {
                prompt:
                  "Tulis sebuah prompt engineering terstruktur untuk membantu kamu me-refactor query SQL lambat sambil memastikan keamanan dan backward compatibility.",
                hint: "Sertakan skema tabel, hasil `EXPLAIN`, dan larangan mengubah format output JSON API.",
                expectedOutcome:
                  "Prompt ringkas dengan konteks teknis lengkap dan kriteria verifikasi objektif.",
              },
              summary:
                "Engineer terkuat di era AI adalah mereka yang menguasai fundamental sehingga mampu mengarahkan, mengaudit, dan memverifikasi hasil kerja AI.",
              furtherReading: [
                {
                  title: "OWASP Top 10 for LLM Applications",
                  url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
                  note: "Panduan risiko keamanan aplikasi AI/LLM oleh OWASP.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Membangun Aplikasi LLM & Arsitektur RAG",
        description: "Mengintegrasikan AI ke aplikasi fullstack secara aman dan tergrounding.",
        lessons: [
          {
            title: "Arsitektur RAG: Chunking, Embeddings & Grounded Citations",
            slug: "arsitektur-rag-chunking-embeddings",
            summary:
              "Membuat asisten AI menjawab berdasarkan dokumen kurikulum sendiri lengkap dengan rujukan sumber.",
            estimatedMinutes: 25,
            sourceKeys: ["fastapi", "postgres"],
            content: {
              learningObjective:
                "Memahami 4 tahap pipeline RAG (Ingestion/Chunking, Embedding, Retrieval, Grounded Generation) serta cara mencegah halusinasi.",
              introduction:
                "LLM standar tidak tahu dokumen internal perusahaan atau materi kurikulum lokalmu, dan cenderung menebak jika tidak tahu. **Retrieval-Augmented Generation (RAG)** memecahkan masalah ini dengan menyuntikkan potongan dokumen relevan tepat saat pertanyaan diajukan.",
              mainExplanation:
                "Pipeline RAG terdiri dari fase **Offline Indexing** (pecah dokumen menjadi potongan ~300–500 token dengan overlap, ubah tiap chunk menjadi vektor angka via embedding model, simpan ke vector database seperti PostgreSQL `pgvector`) dan fase **Online Query** (ubah pertanyaan user jadi vektor, cari Top-K chunk paling mirip dengan cosine similarity, lalu perintahkan LLM menjawab **hanya** berdasarkan potongan tersebut disertai sitasi sumber).",
              conceptBreakdown: [
                {
                  title: "Chunking + Overlap",
                  detail:
                    "Memotong dokumen berdasarkan batas heading/paragraf dengan overlap 10–15% agar konteks kalimat di perbatasan tidak terputus.",
                },
                {
                  title: "Hybrid Search (Keyword + Vector)",
                  detail:
                    "Menggabungkan pencarian vektor semantik dengan pencarian teks penuh (BM25/FTS) agar istilah teknis eksak seperti `ERR_CONN_REFUSED` tetap ditemukan akurat.",
                },
              ],
              practicalExample:
                "Asisten belajar LMS mencari potongan relevan dari tabel `lessons` dan `source_references`, lalu menjawab pertanyaan siswa sambil menampilkan link lesson sumbernya.",
              codeExample: {
                language: "typescript",
                filename: "rag-prompt-builder.ts",
                code: `interface RetrievedChunk {
  sourceTitle: string;
  sourceUrl: string;
  excerpt: string;
}

export function buildGroundedPrompt(question: string, chunks: RetrievedChunk[]): string {
  const context = chunks
    .map((c, i) => \`[\${i + 1}] \${c.sourceTitle} (\${c.sourceUrl})\\n\${c.excerpt}\`)
    .join("\\n\\n");

  return [
    "Jawab pertanyaan HANYA berdasarkan konteks berikut.",
    "Jika jawabannya tidak ada di konteks, katakan secara jujur bahwa informasi belum tersedia.",
    "Sertakan nomor sitasi [1], [2] pada setiap klaim.",
    "",
    "KONTEKS:",
    context,
    "",
    \`PERTANYAAN: \${question}\`,
  ].join("\\n");
}`,
                explanation:
                  "Instruksi penolakan eksplisit + penomoran sitasi menekan tingkat halusinasi dan memudahkan pengguna memverifikasi sumber asli.",
              },
              stepByStep: [
                "Simpan metadata sumber (`title`, `url`, `license`) bersama setiap potongan teks.",
                "Uji kualitas retrieval (apakah chunk yang tepat muncul di Top-5?) sebelum menyalahkan model LLM.",
                "Simpan API key LLM hanya di backend server, jangan pernah dikirim ke browser client.",
              ],
              commonMistakes: [
                "Memanggil API LLM langsung dari komponen React browser sehingga API key terekspos di tab Network.",
                "Mengabaikan serangan Indirect Prompt Injection di dalam dokumen yang di-index.",
              ],
              bestPractices: [
                "Tambahkan rate limit dan batas panjang input user pada endpoint AI untuk mengontrol biaya token.",
              ],
              exercise: {
                prompt:
                  "Jelaskan mengapa Hybrid Search (Keyword + Vector) sering lebih baik dibanding Vector Search murni untuk dokumentasi pemrograman.",
                hint: "Coba bayangkan user mencari kode error eksak seperti `SQLITE_CONSTRAINT_UNIQUE`.",
                expectedOutcome:
                  "Keyword/FTS unggul untuk kode error & nama fungsi eksak, sementara Vector unggul untuk pertanyaan konseptual sinonim.",
              },
              summary:
                "RAG yang baik ditentukan 80% oleh kualitas data, chunking, retrieval, dan guardrail—bukan sekadar mengganti nama model.",
              furtherReading: [
                {
                  title: "FastAPI Official Documentation",
                  url: "https://fastapi.tiangolo.com/",
                  note: "Framework Python populer untuk layanan AI/RAG backend (MIT).",
                },
              ],
            },
          },
          {
            title: "Integrasi LLM API Aman, Streaming & Evaluasi Jawaban",
            slug: "integrasi-llm-api-streaming-eval",
            summary:
              "Pola backend proxy, Server-Sent Events streaming, structured output, dan evaluasi kualitas respons AI.",
            estimatedMinutes: 18,
            sourceKeys: ["nodejs", "owasp"],
            content: {
              learningObjective:
                "Mampu merancang endpoint backend aman untuk memanggil LLM API dengan timeout, cost guardrail, dan evaluasi otomatis dasar.",
              introduction:
                "Respons LLM jauh lebih lambat dari query SQL biasa (2–15 detik). Desain UX dan arsitektur backend harus siap menghadapi latensi, error rate-limit upstream, dan validasi output.",
              mainExplanation:
                "Selalu letakkan pemanggilan LLM di server backend (`/api/ai/...`) yang dilindungi autentikasi dan rate limiting. Gunakan streaming (SSE) untuk respon teks panjang agar pengguna melihat jawaban muncul segera, atau minta Structured JSON Output dengan validasi skema saat hasil AI akan disimpan ke database.",
              conceptBreakdown: [
                {
                  title: "Output Validation",
                  detail:
                    "Jangan langsung mempercayai JSON dari LLM—validasi semua field dan sanitasi teks sebelum ditampilkan atau disimpan.",
                },
                {
                  title: "Golden Evaluation Set",
                  detail:
                    "Siapkan 10–20 pasangan pertanyaan uji + ekspektasi jawaban untuk mengukur apakah perubahan prompt benar-benar meningkatkan kualitas.",
                },
              ],
              practicalExample:
                "Layanan generator latihan soal memvalidasi bahwa setiap soal pilihan ganda memiliki tepat 4 opsi dan 1 jawaban benar sebelum disimpan sebagai `draft` untuk review manusia.",
              codeExample: {
                language: "typescript",
                filename: "llm-guardrail.ts",
                code: `export function assertSafePromptLength(prompt: string, maxChars = 4000): string {
  const cleaned = prompt.trim();
  if (!cleaned) throw new Error("Prompt tidak boleh kosong.");
  if (cleaned.length > maxChars) {
    throw new Error(\`Prompt melebihi batas \${maxChars} karakter.\`);
  }
  return cleaned;
}`,
                explanation:
                  "Pembatasan panjang input dan `max_tokens` output melindungi kuota dan stabilitas server dari payload berlebih.",
              },
              stepByStep: [
                "Buat proxy endpoint backend untuk memanggil provider AI.",
                "Pasang rate limiter per user dan batas karakter input.",
                "Tandailah setiap konten yang dihasilkan AI agar pengguna tahu status verifikasinya.",
              ],
              commonMistakes: [
                "Mempublikasikan konten generated AI langsung ke publik tanpa label status review.",
              ],
              bestPractices: [
                "Gunakan alur `draft` → `review` → `published` untuk konten edukasi berbantuan AI.",
              ],
              exercise: {
                prompt:
                  "Sebutkan 3 metrik operasional yang perlu dicatat di server log setiap kali endpoint AI dipanggil.",
                hint: "Pikirkan kecepatan, biaya, dan keandalan.",
                expectedOutcome:
                  "Latensi (ms), jumlah input/output token, dan status sukses/error (tanpa mencatat data pribadi sensitif).",
              },
              summary:
                "Rekayasa aplikasi AI pada dasarnya tetap rekayasa perangkat lunak yang baik: keamanan boundary, validasi output, observability, dan evaluasi terukur.",
              furtherReading: [
                {
                  title: "OWASP LLM Security Guidance",
                  url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
                  note: "Standar keamanan integrasi LLM (CC BY-SA 4.0).",
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    categorySlug: "project-based-learning",
    title: "Capstone Fullstack Production & Portfolio Engineering",
    slug: "capstone-fullstack-production",
    summary:
      "Satukan seluruh track menjadi satu aplikasi produksi nyata lengkap dengan spesifikasi PRD, arsitektur, database, testing, deployment, dan presentasi portofolio.",
    description:
      "Perekrut dan klien tidak menilai seberapa banyak video yang sudah kamu tonton—mereka menilai aplikasi nyata yang kamu bangun, arsitektur yang bisa kamu jelaskan, dan kode yang rapi di GitHub. Kursus penutup ini memandu cara mengeksekusi proyek capstone end-to-end dengan ritme belajar 1–4 jam/hari.",
    thumbnailStyle: "slate",
    difficulty: "advanced",
    prerequisites: [
      "Frontend Modern dengan React 19 & Next.js App Router",
      "Backend REST API dengan Node.js, Express & Auth",
      "Database Engineering: ERD, SQL Joins, Indexing & Redis",
    ],
    outcomes: [
      "Merancang PRD mini, ERD, dan kontrak API sebelum menulis baris kode pertama",
      "Memecah proyek besar menjadi milestone harian 1–4 jam agar selesai tuntas tanpa burnout",
      "Menyusun README teknis, diagram arsitektur, dan studi kasus portofolio yang meyakinkan reviewer/interviewer",
    ],
    stack: ["Fullstack", "System Design", "Testing", "Deployment", "Portfolio"],
    tags: ["Capstone", "Portfolio", "Architecture", "Fullstack"],
    finalProjectSummary:
      "Membangun, menguji, men-deploy, dan mempresentasikan 1 aplikasi Fullstack Production (seperti LMS, SaaS Tracker, atau E-Commerce) di Project Lab.",
    modules: [
      {
        title: "Eksekusi Proyek Fullstack End-to-End",
        description: "Dari ide mentah hingga rilis produksi yang teruji.",
        lessons: [
          {
            title: "Strategi Vertical Slice untuk Ritme Belajar 1–4 Jam/Hari",
            slug: "strategi-vertical-slice-1-4-jam",
            summary:
              "Cara membangun aplikasi besar tanpa macet di tengah jalan dengan menuntaskan satu irisan fitur penuh pada satu waktu.",
            estimatedMinutes: 20,
            isPreview: true,
            sourceKeys: ["odin", "roadmapsh"],
            content: {
              learningObjective:
                "Mampu memecah proyek fullstack menjadi Vertical Slices (DB + API + UI + Test) yang bisa diselesaikan dalam sesi belajar 1–4 jam.",
              introduction:
                "Alasan utama proyek pribadi mangkrak di minggu ke-2 adalah pendekatan horizontal: seminggu penuh hanya membuat 30 tabel database atau 15 halaman mockup tanpa ada 1 fitur pun yang benar-benar bekerja end-to-end.",
              mainExplanation:
                "Gunakan **Vertical Slice Architecture**: di hari ke-1 sampai ke-2, bangun satu irisan tipis penuh (misal Login + Register sampai benar-benar menyimpan sesi ke database). Di sesi berikutnya, bangun Katalog + Search. Setiap kali selesai 1 sesi 1–2 jam, aplikasi sudah punya fitur nyata yang bisa diklik dan didemokan—ini menjaga motivasi belajar tetap tinggi.",
              conceptBreakdown: [
                {
                  title: "Sesi 1 Jam (Hari Sibuk)",
                  detail:
                    "Fokus pada 1 tugas mikro: baca 1 lesson + kerjakan 1 quiz, atau selesaikan 1 endpoint + unit test-nya.",
                },
                {
                  title: "Sesi 3–4 Jam (Hari Fokus)",
                  detail:
                    "Eksekusi 1 Vertical Slice penuh di Project Lab (skema tabel → API → UI responsif → verifikasi QA).",
                },
              ],
              practicalExample:
                "Halaman `/projects` di StackCraft memecah setiap proyek menjadi milestone terukur sehingga kamu bisa mencentang kemajuan bertahap setiap hari.",
              codeExample: {
                language: "markdown",
                filename: "vertical-slice-plan.md",
                code: `Slice 1 (2 jam): Auth (Register, Login, HttpOnly Session, Guard /dashboard)
Slice 2 (3 jam): Course Catalog (SQL query, Search, Filter, Pagination)
Slice 3 (3 jam): Learning Player (Lesson reader, Mark Complete, Progress %)
Slice 4 (2 jam): Personal Tools (Notes & Bookmarks persistence)
Slice 5 (3 jam): Admin CMS (CRUD Course/Lesson + Status Publish)
Slice 6 (2 jam): QA Suite (Integration tests + Responsive 375/768/1440px)`,
                explanation:
                  "Setiap slice bernilai fungsional utuh dan dapat di-commit dalam kondisi build hijau.",
              },
              stepByStep: [
                "Tentukan 5–6 Vertical Slices utama untuk proyek capstone-mu.",
                "Tulis Definition of Done sederhana per slice.",
                "Jangan pindah ke slice berikutnya sebelum slice aktif teruji end-to-end.",
              ],
              commonMistakes: [
                "Terlalu lama mendesain logo, animasi, atau dark-mode glow sebelum fitur CRUD inti berjalan.",
              ],
              bestPractices: [
                "Tutup setiap sesi belajar dengan mencatat 1 kalimat 'Langkah berikutnya besok' di personal notes agar keesokan harinya langsung lanjut dalam 30 detik.",
              ],
              exercise: {
                prompt:
                  "Pecah ide proyek 'Aplikasi Manajemen Keuangan / Split Bill Fullstack' menjadi 4 Vertical Slices berdurasi masing-masing 2–3 jam.",
                hint: "Mulai dari Auth → Catat Transaksi → Pembagian Tagihan → Ringkasan & Export.",
                expectedOutcome:
                  "Rencana eksekusi realistis yang tidak membebani jadwal 1–4 jam/hari.",
              },
              summary:
                "Konsistensi 1 jam setiap hari + Vertical Slice mengalahkan maraton 12 jam yang hanya bertahan dua hari.",
              furtherReading: [
                {
                  title: "The Odin Project: Fullstack Pathways",
                  url: "https://www.theodinproject.com/paths",
                  note: "Inspirasi proyek berbasis milestone (referensi tautan).",
                },
              ],
            },
          },
          {
            title: "Dokumentasi Portofolio, Demo & Persiapan Technical Interview",
            slug: "dokumentasi-portofolio-technical-interview",
            summary:
              "Menyajikan proyek fullstack di GitHub agar langsung menonjol di mata hiring manager dan klien.",
            estimatedMinutes: 20,
            sourceKeys: ["github", "roadmapsh"],
            content: {
              learningObjective:
                "Mampu menulis README proyek berstandar engineering (arsitektur, keputusan teknis, cara setup, hasil test, keterbatasan) dan menjelaskannya saat wawancara.",
              introduction:
                "Dua kandidat membangun proyek yang sama persis, tetapi kandidat pertama hanya menaruh judul di README sementara kandidat kedua menyertakan diagram arsitektur, ERD, trade-off stack, akun demo, dan hasil uji otomatis. Kandidat kedua hampir selalu lolos ke tahap wawancara teknis.",
              mainExplanation:
                "README portofolio yang kuat menjawab 5 pertanyaan pewawancara sebelum mereka bertanya: (1) Masalah apa yang diselesaikan?, (2) Bagaimana arsitektur sistem & skema database-nya?, (3) Mengapa memilih stack X dibanding Y?, (4) Bagaimana cara menjalankan lokal & menjalankan tesnya dalam 3 perintah?, dan (5) Apa keterbatasan saat ini & rencana iterasi berikutnya?",
              conceptBreakdown: [
                {
                  title: "Trade-off Storytelling",
                  detail:
                    "Mampu menjelaskan alasan memilih SQLite/PostgreSQL atau Next.js/Laravel menunjukkan kematangan berpikir arsitektur.",
                },
                {
                  title: "Honest Limitations",
                  detail:
                    "Menuliskan *known limitations* secara transparan justru meningkatkan kredibilitas teknis dibanding mengklaim proyek sempurna.",
                },
              ],
              practicalExample:
                "Struktur folder `docs/` di StackCraft (`research/`, `product/`, `curriculum/`, `architecture/`, `design/`, `implementation/`, `project/`) adalah contoh template dokumentasi tingkat industri.",
              codeExample: {
                language: "markdown",
                filename: "README-structure.md",
                code: `# Nama Proyek — Ringkasan 1 Kalimat

## Masalah & Solusi
## Arsitektur Sistem & ERD (Mermaid)
## Keputusan Teknis & Trade-offs
## Cara Menjalankan Lokal (< 3 langkah)
## Hasil Pengujian (Typecheck, Unit/Integration, Responsive QA)
## Keterbatasan & Roadmap Pengembangan`,
                explanation:
                  "Struktur 6 bagian ini membuat reviewer langsung memahami kedalaman rekayasa proyekmu dalam waktu baca 2 menit.",
              },
              stepByStep: [
                "Lengkapi README dengan langkah setup yang sudah kamu uji sendiri dari awal.",
                "Sertakan tangkapan layar tampilan desktop & mobile yang bersih.",
                "Latih menjelaskan 1 keputusan arsitektur dan 1 bug tersulit yang pernah kamu pecahkan dalam 2 menit.",
              ],
              commonMistakes: [
                "Meninggalkan README bawaan `create-next-app` tanpa penjelasan proyek.",
              ],
              bestPractices: [
                "Pastikan link live demo atau langkah `npm install && npm run dev` berjalan mulus tanpa error.",
              ],
              exercise: {
                prompt:
                  "Tulis draf 1 paragraf jawaban wawancara untuk pertanyaan: 'Mengapa kamu memisahkan tabel `modules`, `lessons`, dan `lesson_progress` alih-alih menyimpannya sebagai JSON di tabel `users`?'",
                hint: "Hubungkan dengan normalisasi, query agregasi progress, dan kemudahan CMS update materi.",
                expectedOutcome:
                  "Penjelasan tajam, terstruktur, dan berdasar prinsip rekayasa database.",
              },
              summary:
                "Proyek nyata yang terdokumentasi rapi, teruji, dan bisa kamu jelaskan trade-off-nya adalah tiket terbaik memasuki karier Fullstack Engineer.",
              furtherReading: [
                {
                  title: "GitHub Docs: About READMEs",
                  url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
                  note: "Panduan resmi dokumentasi repository GitHub (CC BY 4.0).",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Review Kualitas & Readiness Audit",
        description: "Checklist rilis terakhir sebelum mempublikasikan aplikasi.",
        lessons: [
          {
            title: "Pre-Launch Quality Gate: Fungsional, Responsif & Keamanan",
            slug: "pre-launch-quality-gate",
            summary:
              "Daftar pemeriksaan menyeluruh sebelum menyatakan aplikasi fullstack siap dipakai pengguna nyata.",
            estimatedMinutes: 15,
            sourceKeys: ["webdev", "owasp"],
            content: {
              learningObjective:
                "Mampu menjalankan audit menyeluruh (fungsional, aksesibilitas, responsif 375–1440px, dan keamanan) sebelum deklarasi selesai.",
              introduction:
                "Sebuah fitur belum selesai hanya karena halamannya tampil di layar laptop 1440px. Pre-launch gate memastikan tidak ada tombol mati, error console, layout rusak di HP, atau kebocoran akses.",
              mainExplanation:
                "Jalankan 4 gerbang verifikasi: (1) **Technical Gate** (`tsc --noEmit`, `npm test`, `npm run build`), (2) **Functional Gate** (uji alur daftar, login, search, filter, enroll, progress, notes, bookmark, quiz, admin CRUD), (3) **Responsive & A11y Gate** (uji 375px, 768px, 1024px, 1440px, navigasi keyboard, kontras), dan (4) **Security Gate** (cek 401/403, validasi input, header keamanan).",
              conceptBreakdown: [
                {
                  title: "No Decorative Dead Buttons",
                  detail:
                    "Setiap tombol dan tautan yang terlihat oleh pengguna harus menjalankan aksi nyata atau mengarah ke rute valid.",
                },
                {
                  title: "Persistence Verification",
                  detail:
                    "Reload halaman (F5) setelah mengubah progress, catatan, atau bookmark untuk memastikan data benar-benar tersimpan di database, bukan hanya state memori React.",
                },
              ],
              practicalExample:
                "Checklist Definition of Done StackCraft digunakan sebagai acuan audit akhir pada Tahap QA.",
              codeExample: {
                language: "bash",
                filename: "release-check.sh",
                code: `# Gerbang verifikasi teknis sebelum rilis
npm run typecheck
npm test
npm run build`,
                explanation:
                  "Tiga perintah berurutan ini memverifikasi tipe TypeScript, logika & integrasi database, serta kelengkapan bundle produksi.",
              },
              stepByStep: [
                "Jalankan seluruh automated check di terminal.",
                "Uji aplikasi di browser pada lebar 375px, 768px, 1024px, dan 1440px.",
                "Periksa console browser agar bebas dari React hydration error atau 404 aset.",
              ],
              commonMistakes: [
                "Menganggap data tersimpan padahal saat halaman di-refresh seluruh progress kembali ke nol.",
              ],
              bestPractices: [
                "Catat semua keterbatasan yang diketahui secara jujur di `docs/project/known-limitations.md`.",
              ],
              exercise: {
                prompt:
                  "Jalankan uji reload (F5) pada satu aksi penyimpanan (misal simpan catatan lesson di StackCraft) dan pastikan catatan tetap muncul persis sama setelah reload.",
                hint: "Cek juga tab Network untuk melihat response `200 OK` dari `/api/notes`.",
                expectedOutcome:
                  "Persistensi end-to-end terverifikasi secara empiris.",
              },
              summary:
                "Disiplin Quality Gate menjadikan hasil karyamu layak dipercaya oleh pengguna nyata maupun tim engineering profesional.",
              furtherReading: [
                {
                  title: "web.dev: Core Web Vitals & Launch Checklist",
                  url: "https://web.dev/articles/vitals",
                  note: "Acuan kualitas performa dan stabilitas halaman web.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
];
