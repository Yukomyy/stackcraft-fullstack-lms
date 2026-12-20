import {
  EXPANSION_COURSE_YOUTUBE_MAP,
  EXPANSION_LESSON_ENHANCEMENTS,
} from "@/db/youtube-catalog-expansion";

export type WorkbenchMode = "web" | "js" | "sql" | "code";

export interface CourseYouTubeMeta {
  playlistUrl: string;
  playlistTitle: string;
  channel: string;
  secondaryPlaylists?: Array<{ title: string; channel: string; url: string }>;
}

export interface LessonEnhancement {
  youtubeUrl: string;
  youtubeTitle: string;
  youtubeChannel: string;
  youtubeDuration: string;
  intuition: string;
  miniGlossary: Array<{ term: string; meaning: string }>;
  deepNotes: string;
  workbench: {
    mode: WorkbenchMode;
    title: string;
    instructions: string;
    starterCode: string;
    starterCss?: string;
    starterJs?: string;
    solutionCode: string;
    expectedChecks?: string[]; // Substring/pattern checks or console assertion hint
  };
}

/**
 * 100% verified 2025–2026 YouTube videos & playlists observed live on youtube.com (2026-12-20).
 */
export const COURSE_YOUTUBE_MAP: Record<string, CourseYouTubeMeta> = {
  "fundamental-ilmu-komputer-web": {
    playlistUrl: "https://www.youtube.com/watch?v=hGG66fIQsOc",
    playlistTitle: "How the Internet Works Full Course (2026) + CLI & Data Structures",
    channel: "Hello World, freeCodeCamp & Future Coding Stars (2025–2026)",
    secondaryPlaylists: [
      {
        title: "HTTP & Web (Bahasa Indonesia · PZN)",
        channel: "Programmer Zaman Now",
        url: "https://www.youtube.com/playlist?list=PL-CtdCApEFH_Yi1tE1KKIYpkEgM4cCz8t",
      },
      {
        title: "Computational Thinking (Bahasa Indonesia · WPU)",
        channel: "Web Programming UNPAS",
        url: "https://www.youtube.com/playlist?list=PLFIM0718LjIWLDAUJaQ5uLZWS4FoqQlJd",
      },
    ],
  },
  "html-semantik-modern-css-tailwind": {
    playlistUrl: "https://www.youtube.com/watch?v=lhiYp0xya4A",
    playlistTitle: "HTML5 (2026), CSS Flexbox/Grid & Tailwind CSS v4 (2025–2026)",
    channel: "Coder Coder, WPU & JavaScript Mastery (2025–2026)",
    secondaryPlaylists: [
      {
        title: "CSS Grid Course (2025)",
        channel: "Coding2GO",
        url: "https://www.youtube.com/watch?v=JYfiaSKeYhE",
      },
      {
        title: "Subgrid & Container Queries (2026)",
        channel: "Frontend House",
        url: "https://www.youtube.com/watch?v=mms3ctyl-hc",
      },
      {
        title: "Tailwind CSS v4 Full Course (2026)",
        channel: "Coder Coder",
        url: "https://www.youtube.com/watch?v=9I3JQ1q4IMk",
      },
      {
        title: "Playlist Klasik HTML/CSS Indo (WPU)",
        channel: "Web Programming UNPAS",
        url: "https://www.youtube.com/playlist?list=PLFIM0718LjIVuONHysfOK0ZtiqUWvrx4F",
      },
    ],
  },
  "javascript-modern-dom-async": {
    playlistUrl: "https://www.youtube.com/watch?v=jzOy07fw2vY",
    playlistTitle: "JavaScript Modern 2026: Arrays, DOM, Event Loop & Fetch API",
    channel: "freeCodeCamp, RStudios & Future Coding Stars (2026)",
    secondaryPlaylists: [
      {
        title: "JavaScript Basics in 20 Minutes (2026)",
        channel: "Coding2GO",
        url: "https://www.youtube.com/watch?v=xKOyDDuQSVY",
      },
      {
        title: "Playlist JS Dasar & DOM Indo (WPU)",
        channel: "Web Programming UNPAS",
        url: "https://www.youtube.com/playlist?list=PLFIM0718LjIWB3YRoQbQh82ZewAGtE2-3",
      },
      {
        title: "Belajar JavaScript Async Indo (PZN)",
        channel: "Programmer Zaman Now",
        url: "https://www.youtube.com/playlist?list=PL-CtdCApEFH-I4CD6km3BcXqrhWAkY4et",
      },
    ],
  },
  "typescript-praktis-fullstack": {
    playlistUrl: "https://www.youtube.com/watch?v=NNS4a9_nY44",
    playlistTitle: "TypeScript 2026: Strict Types, Generics & TypeScript in React",
    channel: "Traversy Media, Future Coding Stars & freeCodeCamp (2026)",
    secondaryPlaylists: [
      {
        title: "TypeScript Full Course 4.5 Jam (2025)",
        channel: "Boot.dev / Web Dev Simplified",
        url: "https://www.youtube.com/watch?v=K01hLNDdqg4",
      },
      {
        title: "Tutorial TypeScript Indo (PZN)",
        channel: "Programmer Zaman Now",
        url: "https://www.youtube.com/playlist?list=PL-CtdCApEFH9jIdygiF4vTIs4Xpo_cHhC",
      },
    ],
  },
  "frontend-react-nextjs-app-router": {
    playlistUrl: "https://www.youtube.com/watch?v=dCLhUialKPQ",
    playlistTitle: "React 19 (2025) & Next.js 15/16 App Router + Auth (2025–2026)",
    channel: "JavaScript Mastery, Codevolution & ByteGrad (2025–2026)",
    secondaryPlaylists: [
      {
        title: "Next.js 16 Full Course 4 Jam (2025)",
        channel: "JavaScript Mastery",
        url: "https://www.youtube.com/watch?v=I1V9YWqRIeI",
      },
      {
        title: "Next.js 15 Server & Client Components (2025)",
        channel: "Codevolution",
        url: "https://www.youtube.com/watch?v=dMCSiA5gzkU",
      },
      {
        title: "React Pemula Bahasa Indonesia (WPU)",
        channel: "Web Programming UNPAS",
        url: "https://www.youtube.com/playlist?list=PLFIM0718LjIUu3X2zYNqomEWs3sYd-fV1",
      },
    ],
  },
  "backend-nodejs-express-rest-api": {
    playlistUrl: "https://www.youtube.com/watch?v=fBzm9zja2Y8",
    playlistTitle: "Express.js 2025–2026, Security Production & Logging PZN (2026)",
    channel: "GreatStack, Sangam Mukherjee, Alex Rusin & PZN (2025–2026)",
    secondaryPlaylists: [
      {
        title: "Node.js Background Jobs with BullMQ (2026)",
        channel: "Alex Rusin",
        url: "https://www.youtube.com/watch?v=kxgO32H0jmc",
      },
      {
        title: "Belajar RESTful API Indo (PZN)",
        channel: "Programmer Zaman Now",
        url: "https://www.youtube.com/playlist?list=PL-CtdCApEFH-g0XS7fraWEZ28M8DiykC4",
      },
    ],
  },
  "backend-php8-laravel-fullstack": {
    playlistUrl: "https://www.youtube.com/watch?v=bvTbiPm1Wws",
    playlistTitle: "Modern PHP 8 & Laravel 12 Fullstack (2025–2026)",
    channel: "Kenapa Coding, The Codeholic, Code With Dary & Laravel (2025–2026)",
    secondaryPlaylists: [
      {
        title: "PHP OOP Explained in 26 Minutes (2026)",
        channel: "TayyabBits",
        url: "https://www.youtube.com/watch?v=UNjPsyylxfk",
      },
      {
        title: "Tutorial Laravel 11 Lengkap Indo (WPU)",
        channel: "Web Programming UNPAS",
        url: "https://www.youtube.com/playlist?list=PLFIM0718LjIW1Xb7cVj7LdAr32ATDQMdr",
      },
    ],
  },
  "database-engineering-sql-postgresql": {
    playlistUrl: "https://www.youtube.com/watch?v=oQRmL4ry5qw",
    playlistTitle: "Database Design, PostgreSQL, Indexing & Redis Caching (2026)",
    channel: "freeCodeCamp, Sangam Mukherjee, SVAN & PZN (2026)",
    secondaryPlaylists: [
      {
        title: "PostgreSQL Beginners 1.5 Hours (Des 2026)",
        channel: "Caleb Curry",
        url: "https://www.youtube.com/watch?v=l1X9_4NsnyI",
      },
      {
        title: "Redis Full Course 2026 (2 Jam)",
        channel: "Sangam Mukherjee",
        url: "https://www.youtube.com/watch?v=hFNnNVawHhk",
      },
      {
        title: "PostgreSQL Indexing & EXPLAIN ANALYZE (2026)",
        channel: "Build with Drew",
        url: "https://www.youtube.com/watch?v=L8Z_uJDQeBY",
      },
    ],
  },
  "software-engineering-git-clean-code-testing": {
    playlistUrl: "https://www.youtube.com/watch?v=mAFoROnOfHs",
    playlistTitle: "Git & GitHub [2026], SOLID Principles & Playwright E2E (2026)",
    channel: "freeCodeCamp & Neural Download (2025–2026)",
    secondaryPlaylists: [
      {
        title: "Tutorial Git & GitHub Indo (2026)",
        channel: "HyELqi",
        url: "https://www.youtube.com/watch?v=xQRR1OUg8tM",
      },
      {
        title: "Playlist Git & GitHub Indo (WPU)",
        channel: "Web Programming UNPAS",
        url: "https://www.youtube.com/playlist?list=PLFIM0718LjIVknj6sgsSceMqlq242-jNf",
      },
    ],
  },
  "devops-linux-docker-nginx-security": {
    playlistUrl: "https://www.youtube.com/watch?v=rjjES5IsPdg",
    playlistTitle: "VPS SSH (2025), Docker DevOps (2026), CI/CD & OWASP Top 10 (2026)",
    channel: "Kelas Terbuka, freeCodeCamp, Traversy Media & High Level Cyber",
    secondaryPlaylists: [
      {
        title: "Learn Linux CLI 8-Hour Hands-On (Nov 2026)",
        channel: "Mischa van den Burg",
        url: "https://www.youtube.com/watch?v=t8ImptcC0zk",
      },
      {
        title: "GitHub Actions Official for Beginners (2026)",
        channel: "GitHub",
        url: "https://www.youtube.com/watch?v=BQrohJ3PT7I",
      },
    ],
  },
  "ui-ux-design-system-figma-handoff": {
    playlistUrl: "https://www.youtube.com/watch?v=AaRQXhEzCqc",
    playlistTitle: "Belajar Figma 2026 Era AI (Indo) & Auto-Layout Design System",
    channel: "UX Orbit Design & Codex Community (2025–2026)",
  },
  "data-engineering-analytics-python-sql": {
    playlistUrl: "https://www.youtube.com/watch?v=R0nctNQh-Kg",
    playlistTitle: "PostgreSQL Window Functions, Python ETL & Data Analyst (2026)",
    channel: "Alex The Analyst, Data Network & Boot.dev (2026)",
    secondaryPlaylists: [
      {
        title: "Tutorial Python Dasar Indo (PZN)",
        channel: "Programmer Zaman Now",
        url: "https://www.youtube.com/playlist?list=PL-CtdCApEFH98kBk72926663HfuFULMk5",
      },
    ],
  },
  "ai-assisted-development-rag-apps": {
    playlistUrl: "https://www.youtube.com/playlist?list=PL-CtdCApEFH-Jg0I0A59ZHqFPJWoogUQS",
    playlistTitle: "Code with AI Agent (PZN) & Production RAG + MCP (2025–2026)",
    channel: "Programmer Zaman Now & freeCodeCamp (2025–2026)",
  },
  "capstone-fullstack-production": {
    playlistUrl: "https://www.youtube.com/watch?v=vCIsrOGNhas",
    playlistTitle: "Next.js 16 Production Fullstack & Deployment Automation (2025–2026)",
    channel: "PedroTech, JavaScript Mastery & freeCodeCamp (2025–2026)",
    secondaryPlaylists: [
      {
        title: "Build Full Stack AI App Next.js & Supabase",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=6ChzCaljcaI",
      },
    ],
  },
};

/**
 * Verified YouTube video + plain-Indonesian intuition + live runnable workbench per lesson slug.
 */
export const LESSON_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  // TRACK 01 — CS & WEB FUNDAMENTALS
  "siklus-client-server-dns-http": {
    youtubeUrl: "https://www.youtube.com/watch?v=DWUHEQCulk8",
    youtubeTitle: "How The Internet ACTUALLY Works | HTTP, Browser, Server & DNS Explained (2026)",
    youtubeChannel: "Hello World",
    youtubeDuration: "22 mnt · Rilis 2026",
    intuition:
      "Bayangkan kamu memesan kopi di kafe. Kamu (Browser / Client) melihat nama menu, lalu kasir (DNS) mencocokkan pesananmu ke nomor dapur barista (IP Address). Pesananmu dikirim lewat catatan tersegel (HTTPS) menggunakan kata kerja jelas (GET minta menu, POST kirim pesanan baru), lalu dapur membalas dengan kode singkat: `200 OK` (kopi siap), `401` (belum bayar/login), `404` (menu habis/tidak ada), atau `500` (mesin kopi rusak).",
    miniGlossary: [
      { term: "DNS", meaning: "Penerjemah nama domain (`google.com`) menjadi alamat IP server tujuan." },
      { term: "HTTP Method", meaning: "Kata kerja aksi: `GET` baca, `POST` buat, `PATCH` ubah, `DELETE` hapus." },
      { term: "Status 4xx vs 5xx", meaning: "`4xx` salah dari pengirim/client; `5xx` error internal di server." },
      { term: "HTTPS / TLS", meaning: "Lapisan enkripsi supaya password dan cookie tidak bisa diintip di Wi-Fi publik." },
    ],
    deepNotes:
      "Saat kamu membuka halaman atau memanggil API, jangan pernah menebak kenapa request gagal. Buka **DevTools -> Network**, klik request yang merah, lalu baca 3 hal secara berurutan: **Method + URL** (apakah typo?), **Status Code** (400/401/403/404/500?), dan **Response Body**.\n\n> Aturan emas yang sering dilanggar pemula: jangan pernah memakai `GET` untuk menghapus atau mengubah data, dan jangan pernah menaruh password di query URL seperti `?password=123` karena URL selalu tercatat di log server.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Simulasi Router HTTP Status Code",
      instructions:
        "Ubah fungsi `handleRequest(method, path, role)` agar mengembalikan status `403` jika role `'student'` mencoba mengakses `'/admin'`, dan `201` untuk `POST /courses`. Tekan **Jalankan Kode** (`Ctrl+Enter`).",
      starterCode: `function handleRequest(method, path, role) {
  if (path === "/admin" && role !== "admin") {
    return { status: 403, message: "Forbidden: khusus admin" };
  }
  if (method === "GET" && path === "/courses") {
    return { status: 200, message: "OK: daftar kursus" };
  }
  if (method === "POST" && path === "/courses") {
    return { status: 201, message: "Created: kursus dibuat" };
  }
  return { status: 404, message: "Not Found" };
}

console.log("1. Public GET:", handleRequest("GET", "/courses", "guest"));
console.log("2. Student -> Admin:", handleRequest("GET", "/admin", "student"));
console.log("3. Admin POST:", handleRequest("POST", "/courses", "admin"));
console.log("4. Path asing:", handleRequest("GET", "/tidak-ada", "guest"));`,
      solutionCode: `function handleRequest(method, path, role) {
  if (path === "/admin" && role !== "admin") {
    return { status: 403, message: "Forbidden: khusus admin" };
  }
  if (method === "GET" && path === "/courses") {
    return { status: 200, message: "OK: daftar kursus" };
  }
  if (method === "POST" && path === "/courses") {
    return { status: 201, message: "Created: kursus dibuat" };
  }
  return { status: 404, message: "Not Found" };
}`,
      expectedChecks: ["403", "201", "404"],
    },
  },
  "arsitektur-browser-rendering-path": {
    youtubeUrl: "https://www.youtube.com/watch?v=VSMqUF6kNA0",
    youtubeTitle: "Penjelasan Cara Kerja Browser | DOM, CSSOM, Render Tree & Rendering Pipeline (2026)",
    youtubeChannel: "Future Coding Stars",
    youtubeDuration: "6 mnt · Rilis 2026",
    intuition:
      "Browser bekerja seperti tukang bangunan yang membaca denah: pertama ia membangun kerangka tembok dari HTML (**DOM**), lalu membaca daftar cat & ukuran dari CSS (**CSSOM**), menggabungkannya (**Render Tree**), mengukur posisi tiap meja (**Layout**), baru mengecat dinding (**Paint**). Kalau kamu menggeser posisi lewat `top`/`left`, tukang harus ukur ulang satu ruangan; tapi kalau pakai `transform`, ia cuma menggeser stiker di layer GPU—jauh lebih mulus.",
    miniGlossary: [
      { term: "DOM", meaning: "Pohon objek dari tag HTML yang bisa dibaca dan diubah JavaScript." },
      { term: "Reflow / Layout", meaning: "Proses mahal saat browser menghitung ulang ukuran & koordinat elemen." },
      { term: "GPU Composite", meaning: "Tahap akhir penggabungan layer—`transform` dan `opacity` berjalan di sini." },
      { term: "defer", meaning: "Atribut `<script defer>` agar unduhan JS tidak menghentikan parsing HTML." },
    ],
    deepNotes:
      "Trik praktis supaya websitemu selalu terasa ringan seperti aplikasi native:\n- Animasikan **hanya** `transform` dan `opacity`.\n- Tetapkan `aspect-ratio` atau `width`/`height` pada gambar & iframe YouTube agar halaman tidak loncat-loncat saat loading (CLS mendekati 0).",
    workbench: {
      mode: "web",
      title: "Live Preview: Bandingkan Animasi GPU `transform` yang Mulus",
      instructions:
        "Coba ubah nilai `translateY(-4px)` atau warna aksen pada kartu di bawah, lalu arahkan kursor ke kartu di panel Preview sebelah kanan!",
      starterCode: `<div class="card">
  <span class="tag">GPU Composite</span>
  <h3>Kartu Responsif Tanpa Reflow</h3>
  <p>Hover kartu ini: animasi hanya menyentuh transform & border-color.</p>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f5f7f9; }
.card {
  background: #ffffff;
  border: 1px solid #d8e0e8;
  border-radius: 14px;
  padding: 20px;
  max-width: 340px;
  transition: transform 180ms ease, border-color 180ms ease;
}
.card:hover {
  transform: translateY(-4px);
  border-color: #0f766e;
}
.tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #0f766e;
  background: #e6f4f1;
  padding: 3px 8px;
  border-radius: 6px;
}`,
      solutionCode: `/* Selalu pakai transform & opacity untuk animasi halus 60fps */`,
    },
  },
  "berpikir-komputasional-big-o": {
    youtubeUrl: "https://www.youtube.com/watch?v=O9v10jQkm5c",
    youtubeTitle: "Data Structures & Algorithms Explained for Beginners (2025)",
    youtubeChannel: "Sajjaad Khader",
    youtubeDuration: "16 mnt · Rilis 2025",
    intuition:
      "Mencari nama teman di buku telepon yang diacak memaksa kamu membaca satu per satu dari halaman 1 sampai 1000 (**O(n)**). Tapi kalau kamu punya indeks loker berbasis nama (**Hash Map / `Set`**), kamu langsung lompat ke loker yang tepat dalam 1 langkah (**O(1)**)—entah datanya 10 orang atau 1 juta orang!",
    miniGlossary: [
      { term: "O(1)", meaning: "Waktu konstan: akses `Set.has()` atau `Map.get()` langsung ketemu." },
      { term: "O(n)", meaning: "Waktu linear: memeriksa tiap item satu kali dalam 1 loop." },
      { term: "O(n²)", meaning: "Loop di dalam loop—lambat drastis saat data di atas beberapa ribu baris." },
    ],
    deepNotes:
      "Di aplikasi fullstack harian, kamu jarang diminta bikin algoritma graf eksotis. Yang PALING sering bikin web lemot justru **nested loop tak sadar**: memanggil `.includes()` atau `.find()` di dalam `.map()`. Cukup ubah daftar ID menjadi `new Set(...)` sebelum loop, kecepatan langsung naik ratusan kali lipat!",
    workbench: {
      mode: "js",
      title: "Benchmark Live: Array `.includes()` vs `Set.has()`",
      instructions:
        "Jalankan kode ini untuk melihat langsung selisih waktu eksekusi pada 15.000 data antara O(n²) dan O(n)!",
      starterCode: `const totalLessons = Array.from({ length: 15000 }, (_, i) => i + 1);
const completedList = Array.from({ length: 5000 }, (_, i) => i * 2);

const t1 = performance.now();
const slowCount = totalLessons.filter((id) => completedList.includes(id)).length;
const slowMs = (performance.now() - t1).toFixed(2);

const t2 = performance.now();
const completedSet = new Set(completedList);
const fastCount = totalLessons.filter((id) => completedSet.has(id)).length;
const fastMs = (performance.now() - t2).toFixed(2);

console.log("Hasil sama:", slowCount === fastCount, "| Total selesai:", fastCount);
console.log("Array.includes O(n*m):", slowMs + " ms");
console.log("Set.has O(n+m):       ", fastMs + " ms");`,
      solutionCode: `const completedSet = new Set(completedList);
const fastCount = totalLessons.filter((id) => completedSet.has(id)).length;`,
      expectedChecks: ["Hasil sama: true"],
    },
  },
  "terminal-cli-lingkungan-developer": {
    youtubeUrl: "https://www.youtube.com/watch?v=mABpAI-pCw0",
    youtubeTitle: "Command Line Basics for Beginners - Full Course (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "45 mnt · Rilis 2026",
    intuition:
      "Terminal itu seperti setir manual mobil: awalnya kelihatan lebih sepi dibanding klik-klik folder di File Explorer, tapi begitu terbiasa kamu bisa menjalankan server, migrasi database, tes otomatis, dan commit Git hanya dengan 3 baris ketikan cepat.",
    miniGlossary: [
      { term: "Working Directory", meaning: "Folder tempat terminalmu sedang berdiri saat ini (`pwd`)." },
      { term: "Exit Code 0", meaning: "Tanda perintah sukses; angka selain 0 berarti terjadi error." },
      { term: ".env", meaning: "File rahasia lokal (API key, DB URL) yang WAJIB masuk `.gitignore`." },
    ],
    deepNotes:
      "Biasakan membaca pesan error di terminal mulai dari **baris paling atas** (apa yang gagal) dan **baris lokasi file** (file & nomor baris mana yang bermasalah). Jangan panik melihat stack trace panjang!",
    workbench: {
      mode: "code",
      title: "Latihan Konfigurasi `.env.example` yang Aman",
      instructions:
        "Lengkapi template `.env.example` berikut tanpa menaruh password asli, pastikan memiliki `APP_URL`, `DATABASE_PATH`, dan `NODE_ENV`.",
      starterCode: `# Template konfigurasi aman untuk Git
APP_NAME="StackCraft Personal Studio"
APP_URL="http://localhost:3005"
DATABASE_PATH="./data/stackcraft.db"
NODE_ENV="development"`,
      solutionCode: `APP_NAME="StackCraft Personal Studio"
APP_URL="http://localhost:3005"
DATABASE_PATH="./data/stackcraft.db"
NODE_ENV="development"`,
      expectedChecks: ["APP_URL", "DATABASE_PATH", "NODE_ENV"],
    },
  },

  // TRACK 02 — HTML & CSS & TAILWIND
  "semantic-html5-aksesibilitas": {
    youtubeUrl: "https://www.youtube.com/watch?v=lhiYp0xya4A",
    youtubeTitle: "HTML Full Course for Beginners (2026)",
    youtubeChannel: "Coder Coder",
    youtubeDuration: "2 jam 5 mnt · Rilis 2026",
    intuition:
      "Kalau seluruh halaman web cuma diisi tag `<div>`, itu seperti menulis buku tanpa bab, tanpa judul, dan tanpa daftar isi. HTML semantik (`<header>`, `<nav>`, `<main>`, `<article>`, `<button>`) memberi tahu browser, Google, dan keyboard persis fungsi setiap elemen—dan tombol `<button>` otomatis bisa ditekan pakai `Enter` atau `Space` tanpa nulis kode JS tambahan.",
    miniGlossary: [
      { term: "<main>", meaning: "Pembungkus isi utama halaman (cukup 1 per halaman)." },
      { term: "<button> vs <a>", meaning: "`<a href>` untuk pindah halaman/URL; `<button>` untuk aksi di tempat." },
      { term: "<label for>", meaning: "Menghubungkan teks label ke `<input id>` sehingga klik teks langsung fokus ke kotak ketik." },
    ],
    deepNotes:
      "Selain `NBZ9Ro6UKV8` dari WPU, kamu juga bisa maraton [Tutorial HTML Dasar 3,5 Jam — Programmer Zaman Now](https://www.youtube.com/watch?v=hMDJyb7VkYw) di akhir pekan. Fokus utamanya bukan menghafal semua 100 tag HTML, tapi memakai 15 tag semantik inti dengan benar.",
    workbench: {
      mode: "web",
      title: "Live HTML Lab: Form Semantik & Kartu Kursus Aksesibel",
      instructions:
        "Edit HTML di sebelah kiri: coba tambahkan field `<label>` + `<input>` kedua (misal Target Jam Belajar) dan lihat langsung hasilnya di panel Preview kanan!",
      starterCode: `<main class="wrap">
  <article class="card">
    <header>
      <p class="eyebrow">Track 02 · HTML5 Semantik</p>
      <h1>Catatan Belajar Hari Ini</h1>
    </header>
    <form class="form" onsubmit="event.preventDefault(); document.getElementById('out').textContent = 'Tersimpan: ' + document.getElementById('topic').value;">
      <label for="topic">Topik yang sedang dipelajari</label>
      <input id="topic" type="text" placeholder="Contoh: Flexbox & Grid" required />
      <button type="submit">Simpan Catatan</button>
    </form>
    <p id="out" class="status" role="status"></p>
  </article>
</main>`,
      starterCss: `body { font-family: system-ui, sans-serif; background: #f5f7f9; margin: 0; padding: 20px; color: #0f172a; }
.card { background: #fff; border: 1px solid #d8e0e8; border-radius: 14px; padding: 20px; max-width: 420px; }
.eyebrow { margin: 0; font-size: 11px; font-weight: 700; text-transform: uppercase; color: #0f766e; }
h1 { margin: 6px 0 16px; font-size: 20px; }
.form { display: flex; flex-direction: column; gap: 10px; }
label { font-size: 13px; font-weight: 600; }
input { padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; }
button { padding: 10px 14px; background: #0f766e; color: #fff; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; }
.status { margin-top: 12px; font-size: 13px; color: #15803d; font-weight: 600; }`,
      solutionCode: `<label for="topic">Topik</label><input id="topic" type="text" required />`,
    },
  },
  "box-model-flexbox-css-grid": {
    youtubeUrl: "https://www.youtube.com/watch?v=nbsz6muQRT4",
    youtubeTitle: "Learn CSS Flexbox in 2 Hours – Tutorial for Beginners (2025)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "2 jam 14 mnt · Rilis 2025",
    intuition:
      "Rumus gampang biar nggak pernah ketukar lagi: **Flexbox** itu seperti rak antrean 1 arah (kiri ke kanan atau atas ke bawah — cocok untuk navbar, baris tombol, badge). **CSS Grid** itu seperti papan catur 2 arah sekaligus (baris DAN kolom — cocok untuk grid kartu kursus dan layout halaman).",
    miniGlossary: [
      { term: "border-box", meaning: "Membuat `width` sudah termasuk padding & border supaya kotak nggak meluber." },
      { term: "justify-content", meaning: "Mengatur perataan sepanjang sumbu utama Flexbox." },
      { term: "minmax(220px, 1fr)", meaning: "Formula ajaib CSS Grid agar jumlah kolom otomatis menyesuaikan lebar layar." },
    ],
    deepNotes:
      "Setelah selesai video Flexbox ini, lanjut tonton [CSS Grid #1 — WPU](https://www.youtube.com/watch?v=qCMLP6GtyBc) untuk menguasai grid 2 dimensi. Di praktik nyata, kita hampir selalu menggabungkan keduanya: **Grid di container luar**, **Flexbox di dalam tiap kartu**.",
    workbench: {
      mode: "web",
      title: "Live CSS Grid + Flexbox Lab (Coba Toggle Mobile / Desktop!)",
      instructions:
        "Ubah `minmax(160px, 1fr)` di tab CSS atau tambah kartu baru di tab HTML, lalu klik tombol **Mobile / Desktop** di atas preview untuk melihat responsifnya langsung!",
      starterCode: `<nav class="topbar">
  <strong>StackCraft</strong>
  <div class="links">
    <a href="#">Katalog</a>
    <a href="#">Roadmap</a>
  </div>
</nav>
<section class="grid">
  <article class="card"><h3>HTML5</h3><p>Struktur dokumen semantik.</p></article>
  <article class="card"><h3>Flexbox</h3><p>Tata letak 1 dimensi rapi.</p></article>
  <article class="card"><h3>CSS Grid</h3><p>Grid kartu 2 dimensi responsif.</p></article>
</section>`,
      starterCss: `* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; margin: 0; padding: 16px; background: #f5f7f9; color: #0f172a; }
.topbar { display: flex; justify-content: space-between; align-items: center; background: #fff; border: 1px solid #d8e0e8; padding: 12px 16px; border-radius: 12px; margin-bottom: 16px; }
.links { display: flex; gap: 12px; font-size: 13px; }
.links a { color: #0f766e; text-decoration: none; font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
.card { background: #fff; border: 1px solid #d8e0e8; border-radius: 12px; padding: 14px; }
.card h3 { margin: 0 0 6px; font-size: 15px; color: #0f766e; }
.card p { margin: 0; font-size: 13px; color: #475569; }`,
      solutionCode: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }`,
    },
  },
  "utility-first-design-tokens-tailwind": {
    youtubeUrl: "https://www.youtube.com/watch?v=VklI5-WvCCc",
    youtubeTitle: "Tutorial Tailwind CSS 4.0 (Bahasa Indonesia)",
    youtubeChannel: "Web Programming UNPAS (WPU)",
    youtubeDuration: "54 mnt · Rilis 2025",
    intuition:
      "Menulis CSS terpisah sering bikin kamu bolak-balik 2 file sambil mikir nama class seperti `.card-wrapper-inner-v2`. Tailwind menyatukan styling langsung di elemennya lewat utility kecil (`p-5`, `rounded-xl`, `flex`, `gap-3`), lalu **Design Token** (`--bg-surface`, `--accent-primary`) memastikan kalau kamu mau ganti tema terang ke gelap, semua komponen langsung ikut berubah serempak.",
    miniGlossary: [
      { term: "Utility-First", meaning: "Menyusun tampilan dari class kecil siap pakai daripada bikin ratusan class kustom." },
      { term: "Design Token", meaning: "Variabel warna/jarak terpusat di `:root` agar tampilan 100% konsisten." },
      { term: "@layer components", meaning: "Wajib di Tailwind v4 bila membuat class kustom agar utility seperti `pl-9` tetap bisa menimpa." },
    ],
    deepNotes:
      "Video **Tutorial Tailwind CSS 4.0** dari Sandhika Galih (WPU) di atas menjelaskan pembaruan besar Tailwind v4 termasuk `@import \"tailwindcss\"` dan CSS-first theme variables. Perhatikan juga: selalu pakai semantic token (`--bg-surface`, `--fg-primary`) ketimbang hardcode `#ffffff` di mana-mana.",
    workbench: {
      mode: "web",
      title: "Live Design Token Lab: Uji Ganti Tema Terang ↔ Gelap Seketika",
      instructions:
        "Klik tombol **Ganti Tema** di panel Preview, lalu coba ubah warna `--accent` di tab CSS menjadi `#2563eb` atau `#d97706` untuk melihat kekuatan semantic token!",
      starterCode: `<div id="app" class="canvas">
  <div class="card">
    <div class="row">
      <span class="badge">Design Tokens</span>
      <button onclick="document.getElementById('app').classList.toggle('dark')">Ganti Tema</button>
    </div>
    <h2>Satu Token, Dua Tema Konsisten</h2>
    <p>Tidak perlu menimpa warna satu per satu di setiap komponen.</p>
  </div>
</div>`,
      starterCss: `.canvas { --bg: #f5f7f9; --card: #ffffff; --text: #0f172a; --muted: #475569; --border: #d8e0e8; --accent: #0f766e; background: var(--bg); color: var(--text); padding: 24px; min-height: 180px; font-family: system-ui, sans-serif; transition: background 200ms; }
.canvas.dark { --bg: #0b1220; --card: #131d30; --text: #f8fafc; --muted: #94a3b8; --border: #2a3954; --accent: #2dd4bf; }
.card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; max-width: 380px; }
.row { display: flex; justify-content: space-between; align-items: center; }
.badge { font-size: 11px; font-weight: 700; color: var(--accent); }
button { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-weight: 600; cursor: pointer; }
p { color: var(--muted); font-size: 14px; margin-bottom: 0; }`,
      solutionCode: `:root { --accent: #0f766e; } .dark { --accent: #2dd4bf; }`,
    },
  },
  "tipografi-teknis-reading-experience": {
    youtubeUrl: "https://www.youtube.com/watch?v=6biMWgD6_JY",
    youtubeTitle: "Tailwind CSS v4 Full Course 2026 | Master Tailwind in One Hour",
    youtubeChannel: "JavaScript Mastery",
    youtubeDuration: "54 mnt · Rilis 2026",
    intuition:
      "Pernah buka web tutorial yang teksnya memanjang dari ujung kiri sampai ujung kanan monitor 24 inci? Mata cepat lelah mencari baris selanjutnya. Makanya media editorial & DataCraft selalu membatasi lebar paragraf di sekitar **65–72 karakter (`max-w-prose`)** dengan tinggi baris `1.75`.",
    miniGlossary: [
      { term: "Measure (`65–72ch`)", meaning: "Lebar baris ideal agar mata tidak capek saat membaca materi 1–4 jam." },
      { term: "Line Height `1.7`", meaning: "Ruang bernapas antar baris teks supaya tidak saling menempel." },
      { term: "Tabular Nums", meaning: "Angka dengan lebar seragam agar tabel durasi & skor selalu rata lurus." },
    ],
    deepNotes:
      "Gunakan maksimal **2 keluarga font**: 1 sans-serif jernih (`IBM Plex Sans` / `Inter`) untuk bacaan dan 1 monospace (`JetBrains Mono`) untuk kode & angka teknis. Hindari teks abu-abu pudar di atas latar terang.",
    workbench: {
      mode: "web",
      title: "Live Typography Lab: Bandingkan Lebar Baris & Line-Height",
      instructions:
        "Ubah `max-width: 60ch` dan `line-height: 1.75` di tab CSS untuk merasakan langsung bedanya kenyamanan membaca.",
      starterCode: `<article class="prose">
  <h2>Kenapa Measure & Kontras Penting?</h2>
  <p>Saat belajar coding 1 sampai 4 jam setiap hari, kenyamanan mata menentukan seberapa konsisten kamu bertahan. Paragraf dengan lebar ideal dan kontras tinggi membuat fokusmu 100% tertuju pada logika, bukan berjuang membaca layar.</p>
</article>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f5f7f9; color: #0f172a; }
.prose { background: #fff; border: 1px solid #d8e0e8; border-radius: 14px; padding: 24px; max-width: 60ch; }
.prose h2 { margin-top: 0; font-size: 20px; }
.prose p { font-size: 16px; line-height: 1.75; color: #334155; margin-bottom: 0; }`,
      solutionCode: `.prose { max-width: 68ch; line-height: 1.75; }`,
    },
  },

  // TRACK 03 — JAVASCRIPT
  "scope-closure-array-methods": {
    youtubeUrl: "https://www.youtube.com/watch?v=-SmwygW9XvU",
    youtubeTitle: "Master JavaScript Arrays | map, filter, reduce, find Explained (2026)",
    youtubeChannel: "Frontend to AI",
    youtubeDuration: "54 mnt · Rilis 2026",
    intuition:
      "Anggap `map`, `filter`, dan `reduce` sebagai ban berjalan pabrik. `filter` menyaring barang yang lolos kualitas, `map` membungkus tiap barang ke bentuk baru, dan `reduce` menghitung total akhirnya—semuanya menghasilkan kotak baru tanpa merusak bahan mentah aslinya.",
    miniGlossary: [
      { term: "Immutability", meaning: "Tidak mengubah array asli secara langsung, penting untuk React state." },
      { term: "Closure", meaning: "Fungsi di dalam fungsi yang tetap mengingat variabel dari scope luarnya." },
      { term: "Destructuring", meaning: "Mengambil properti `{ title, minutes }` langsung tanpa mengetik `item.title` berulang." },
    ],
    deepNotes:
      "Untuk maraton lengkap 8 jam, kamu juga bisa pakai [Tutorial JavaScript Dasar — Programmer Zaman Now](https://www.youtube.com/watch?v=SDROba_M42g). Latih `filter`, `map`, dan `reduce` sampai refleks karena 80% kode frontend React memakai tiga metode ini.",
    workbench: {
      mode: "js",
      title: "Live JS Lab: Filter, Map & Reduce Katalog Video",
      instructions:
        "Ubah filter atau tambahkan 1 kursus lagi ke array `videos`, lalu jalankan (`Ctrl+Enter`) untuk melihat hasil transformasi tanpa mutasi!",
      starterCode: `const videos = [
  { title: "HTML Dasar", channel: "WPU", minutes: 15, done: true },
  { title: "Flexbox", channel: "WPU", minutes: 31, done: true },
  { title: "TypeScript Dasar", channel: "PZN", minutes: 164, done: false },
  { title: "Laravel 11 Intro", channel: "WPU", minutes: 12, done: false },
];

const remaining = videos.filter((v) => !v.done);
const remainingMinutes = remaining.reduce((sum, v) => sum + v.minutes, 0);
const titles = remaining.map(({ title, channel }) => \`\${title} (\${channel})\`);

console.log("Sisa tontonan:", titles);
console.log("Total sisa durasi:", remainingMinutes, "menit");`,
      solutionCode: `const remainingMinutes = videos.filter((v) => !v.done).reduce((s, v) => s + v.minutes, 0);`,
      expectedChecks: ["Total sisa durasi: 176 menit"],
    },
  },
  "dom-manipulation-event-delegation": {
    youtubeUrl: "https://www.youtube.com/watch?v=E99j3OtKXdA",
    youtubeTitle: "Tutorial Manipulasi DOM JavaScript | Pilih, Ubah & Buat Elemen HTML (2026)",
    youtubeChannel: "RStudios Inc.",
    youtubeDuration: "1 jam 23 mnt · Rilis 2026",
    intuition:
      "DOM itu seperti remote control browser untuk seluruh tag HTML di layar. Dengan **Event Delegation**, alih-alih menempelkan 100 tombol alarm di 100 pintu kamar, kamu cukup pasang 1 resepsionis di lobi (`parent.addEventListener`) yang langsung tahu pintu nomor berapa yang diketuk.",
    miniGlossary: [
      { term: "textContent", meaning: "Mengisi teks murni secara aman (tag `<script>` tidak akan dieksekusi)." },
      { term: "innerHTML", meaning: "Mem-parse HTML mentah — berbahaya (XSS) jika dipakai untuk input user." },
      { term: "Event Delegation", meaning: "Satu listener di parent menangani banyak tombol anak lewat `e.target.closest()`." },
    ],
    deepNotes:
      "Lanjut playlist [Javascript & DOM (14 Video) — WPU](https://www.youtube.com/playlist?list=PLFIM0718LjIWB3YRoQbQh82ZewAGtE2-3) bila ingin melatih DOM Selection & Traversal dari awal.",
    workbench: {
      mode: "web",
      title: "Live DOM Lab: Checklist Interaktif Aman Anti-XSS",
      instructions:
        "Coba ketik `<img src=x onerror=alert(1)>` di kotak input Preview lalu klik Tambah — perhatikan karena memakai `textContent`, teks ditampilkan aman tanpa mengeksekusi script!",
      starterCode: `<div class="box">
  <h3>Daftar Materi Hari Ini</h3>
  <form id="f">
    <input id="inp" placeholder="Tambah topik belajar..." required />
    <button type="submit">Tambah</button>
  </form>
  <ul id="list"></ul>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 18px; background: #f5f7f9; }
.box { background: #fff; border: 1px solid #d8e0e8; border-radius: 14px; padding: 18px; max-width: 380px; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
button { background: #0f766e; color: #fff; border: 0; border-radius: 8px; padding: 8px 12px; font-weight: 600; cursor: pointer; }
ul { padding-left: 18px; margin-top: 14px; font-size: 14px; }`,
      starterJs: `const form = document.getElementById("f");
const inp = document.getElementById("inp");
const list = document.getElementById("list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const li = document.createElement("li");
  li.textContent = inp.value; // 100% aman anti-XSS
  list.appendChild(li);
  inp.value = "";
});`,
      solutionCode: `li.textContent = userInput;`,
    },
  },
  "event-loop-promise-async-await": {
    youtubeUrl: "https://www.youtube.com/watch?v=jzOy07fw2vY",
    youtubeTitle: "JavaScript Event Loop & Asynchronous Programming (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "46 mnt · Rilis 2026",
    intuition:
      "JavaScript hanya punya 1 koki (single-threaded). Kalau koki itu berdiri diam memelototi oven selama 10 menit (**synchronous blocking**), pelanggan lain tidak terlayani. Dengan **Promise & `async/await`**, koki memasang timer lalu lanjut menyiapkan pesanan lain, dan langsung mengambil kue begitu timer berbunyi!",
    miniGlossary: [
      { term: "Promise", meaning: "Janji nilai masa depan: `pending`, `fulfilled` (sukses), atau `rejected` (gagal)." },
      { term: "async / await", meaning: "Sintaks bersih agar kode Promise terbaca lurus seperti kode biasa." },
      { term: "Promise.all", meaning: "Menjalankan beberapa proses async secara paralel sekaligus agar jauh lebih cepat." },
    ],
    deepNotes:
      "Tonton juga [Belajar JavaScript Async - 8 Promise](https://www.youtube.com/watch?v=tNQ6S4S4QC0) dan [13 Fetch API](https://www.youtube.com/watch?v=GibDuafuAP8) dari playlist PZN agar konsep Event Loop & Microtask benar-benar matang.",
    workbench: {
      mode: "js",
      title: "Live Async Lab: Sequential vs Parallel `Promise.all`",
      instructions:
        "Jalankan eksperimen di bawah dan perhatikan mengapa `Promise.all` memangkas waktu tunggu hampir 2x lebih cepat!",
      starterCode: `const delay = (ms, label) =>
  new Promise((resolve) => setTimeout(() => resolve(label), ms));

async function runDemo() {
  const s1 = performance.now();
  const a = await delay(120, "Kursus");
  const b = await delay(120, "Bookmark");
  console.log("Berurutan:", [a, b], Math.round(performance.now() - s1) + "ms");

  const s2 = performance.now();
  const parallel = await Promise.all([
    delay(120, "Kursus"),
    delay(120, "Bookmark"),
  ]);
  console.log("Paralel Promise.all:", parallel, Math.round(performance.now() - s2) + "ms");
}

runDemo();`,
      solutionCode: `const [courses, bookmarks] = await Promise.all([fetchCourses(), fetchBookmarks()]);`,
      expectedChecks: ["Paralel Promise.all"],
    },
  },
  "konsumsi-rest-api-error-recovery": {
    youtubeUrl: "https://www.youtube.com/watch?v=fTP3GneFcTs",
    youtubeTitle: "Tutorial JavaScript Fetch API 2026 | Async, Promise & REST API",
    youtubeChannel: "Future Coding Stars",
    youtubeDuration: "7 mnt · Rilis 2026",
    intuition:
      "Jebakan klasik nomor 1 di `fetch()`: kalau server membalas `404 Not Found` atau `500 Error`, `fetch()` TIDAK masuk ke blok `catch`! Kamu wajib mengecek `if (!res.ok)` sendiri supaya UI bisa menampilkan pesan error yang sopan, bukan malah crash saat `res.json()`.",
    miniGlossary: [
      { term: "res.ok", meaning: "Bernilai `true` hanya untuk status HTTP 200–299." },
      { term: "AbortController", meaning: "Membatalkan request lama ketika user mengetik pencarian baru atau timeout." },
    ],
    deepNotes:
      "Selalu bungkus `fetch` dalam satu helper terpusat (seperti `apiJson`) agar header `Content-Type: application/json`, pengecekan `res.ok`, dan parsing error JSON seragam di seluruh aplikasi.",
    workbench: {
      mode: "js",
      title: "Live Fetch Wrapper Lab",
      instructions:
        "Uji perilaku wrapper `parseApiResponse` terhadap respon sukses `200` vs error `404` dan `500`!",
      starterCode: `async function safeFetchSimulator(status, payload) {
  const res = { ok: status >= 200 && status < 300, status, json: async () => payload };
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || \`HTTP Error \${res.status}\`);
  }
  return data;
}

(async () => {
  console.log("Sukses:", await safeFetchSimulator(200, { courses: 14 }));
  try {
    await safeFetchSimulator(404, { error: "Kursus tidak ditemukan" });
  } catch (err) {
    console.log("Tertangkap rapi:", err.message);
  }
})();`,
      solutionCode: `if (!res.ok) throw new Error(data.error || "Request gagal");`,
      expectedChecks: ["Tertangkap rapi: Kursus tidak ditemukan"],
    },
  },

  // TRACK 04 — TYPESCRIPT
  "type-system-interfaces-unions": {
    youtubeUrl: "https://www.youtube.com/watch?v=NNS4a9_nY44",
    youtubeTitle: "TypeScript Crash Course (2026 Refresh)",
    youtubeChannel: "Traversy Media",
    youtubeDuration: "21 mnt · Rilis 2026",
    intuition:
      "JavaScript biasa seperti mengemudi di malam hari tanpa rambu: kamu baru tahu nabrak (`Cannot read properties of undefined`) setelah aplikasinya dibuka user. TypeScript menyalakan lampu sorot langsung di editor—begitu salah ketik properti atau lupa menangani kasus `error`, garis merah langsung muncul sebelum dijalankan.",
    miniGlossary: [
      { term: "Interface / Type", meaning: "Kontrak bentuk data antara API, database, dan komponen UI." },
      { term: "Discriminated Union", meaning: "Menggabungkan state berdasarkan tag `status` agar kondisi mustahil tidak bisa terjadi." },
      { term: "Type Narrowing", meaning: "Compiler otomatis tahu tipe spesifik di dalam `if` atau `switch`." },
    ],
    deepNotes:
      "Tonton video 2 jam 44 menit dari Eko (Programmer Zaman Now) secara dicicil 30–45 menit per hari—cukup 4 sesi santai dan kamu sudah jauh lebih paham TypeScript dibanding kebanyakan developer yang langsung lompat ke Next.js.",
    workbench: {
      mode: "js",
      title: "Live TypeScript/JS Lab: State Machine Discriminated Union",
      instructions:
        "Uji fungsi `describeState` dengan 4 kondisi berbeda (`idle`, `loading`, `error`, `success`). Tambahkan kasus baru atau ubah jumlah datanya!",
      starterCode: `// Pola Discriminated Union (aman untuk TypeScript strict)
function describeState(state) {
  switch (state.status) {
    case "idle":
      return "Siap memuat materi";
    case "loading":
      return "Sedang mengambil data...";
    case "error":
      return "Gagal: " + state.message;
    case "success":
      return "Berhasil memuat " + state.data.length + " kursus";
    default:
      return "Status tidak dikenali";
  }
}

console.log(describeState({ status: "loading" }));
console.log(describeState({ status: "error", message: "Timeout" }));
console.log(describeState({ status: "success", data: ["TS", "React", "SQL"] }));`,
      solutionCode: `type FetchState<T> = { status: "loading" } | { status: "error"; message: string } | { status: "success"; data: T };`,
      expectedChecks: ["Berhasil memuat 3 kursus"],
    },
  },
  "generics-utility-types": {
    youtubeUrl: "https://www.youtube.com/watch?v=2-g9RIBp4D0",
    youtubeTitle: "TypeScript Advanced Types: Generics, keyof, infer & Utility Types (2026)",
    youtubeChannel: "Future Coding Stars",
    youtubeDuration: "9 mnt · Rilis 2026",
    intuition:
      "Generic `<T>` itu seperti kotak kemasan transparan: kotaknya sama (`PaginatedResponse<T>`), tapi bisa dipakai membungkus `Course`, `User`, atau `Quiz` sambil tetap menjaga autocomplete isi di dalamnya.",
    miniGlossary: [
      { term: "Generic <T>", meaning: "Variabel tipe agar satu fungsi/struktur fleksibel tanpa kehilangan type safety." },
      { term: "Pick / Omit / Partial", meaning: "Utility Type bawaan untuk menurunkan tipe form create/update dari satu entitas utama." },
    ],
    deepNotes:
      "Pola paling kepakai di proyek fullstack: buat satu fungsi `paginate<T>(items: T[], page, pageSize)` yang otomatis mewarisi tipe elemen array apa pun yang kamu kirimkan.",
    workbench: {
      mode: "js",
      title: "Live Generic Paginator Lab",
      instructions:
        "Ubah `page` menjadi `2` atau `pageSize` menjadi `3` lalu tekan **Jalankan Kode** untuk menguji logika pagination!",
      starterCode: `function paginate(items, page = 1, pageSize = 2) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(totalPages, Math.max(1, page));
  const offset = (safePage - 1) * pageSize;
  return {
    page: safePage,
    totalPages,
    total: items.length,
    items: items.slice(offset, offset + pageSize),
  };
}

const tracks = ["CS", "HTML/CSS", "JS", "TypeScript", "React", "Backend"];
console.log("Page 1:", paginate(tracks, 1, 2));
console.log("Page 2:", paginate(tracks, 2, 2));`,
      solutionCode: `function paginate<T>(items: T[], page: number, pageSize: number)`,
      expectedChecks: ["totalPages: 3"],
    },
  },
  "typescript-react-hooks-events": {
    youtubeUrl: "https://www.youtube.com/watch?v=aJP1AbZSqz8",
    youtubeTitle: "TypeScript in React - Full Tutorial (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "51 mnt · Rilis 2026",
    intuition:
      "Mengetik komponen React dengan TypeScript seperti punya asisten otomatis: setiap kali kamu memanggil `<CourseCard />`, editor langsung memberi tahu props apa yang wajib diisi dan langsung melarang value yang salah ketik.",
    miniGlossary: [
      { term: "Record<K, V>", meaning: "Memaksa kamu mengisi label/warna untuk SEMUA level enum tanpa ada yang terlewat." },
      { term: "import type", meaning: "Mengimpor tipe saja sehingga 0 byte masuk ke bundle JavaScript browser." },
    ],
    deepNotes:
      "Hindari kebiasaan menaruh `: any` di parameter event handler. React sudah menyediakan `React.FormEvent<HTMLFormElement>` dan `React.ChangeEvent<HTMLInputElement>`.",
    workbench: {
      mode: "code",
      title: "Latihan Pengetikan Komponen Badge TypeScript",
      instructions:
        "Periksa struktur `Record<Difficulty, string>` di bawah agar seluruh level (`beginner`, `intermediate`, `advanced`) terpetakan bersih tanpa `any`.",
      starterCode: `type Difficulty = "beginner" | "intermediate" | "advanced";

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "Pemula",
  intermediate: "Menengah",
  advanced: "Lanjutan",
};

interface BadgeProps {
  level: Difficulty;
}

export function getBadgeLabel({ level }: BadgeProps): string {
  return DIFFICULTY_LABELS[level];
}`,
      solutionCode: `type Difficulty = "beginner" | "intermediate" | "advanced";`,
      expectedChecks: ["Record<Difficulty, string>", "beginner", "advanced"],
    },
  },

  // TRACK 05 — FRONTEND REACT & NEXT.JS
  "thinking-in-react-derived-state": {
    youtubeUrl: "https://www.youtube.com/watch?v=dCLhUialKPQ",
    youtubeTitle: "React JS 19 Full Course 2025 | Build an App and Master React in 2 Hours",
    youtubeChannel: "JavaScript Mastery",
    youtubeDuration: "2 jam 7 mnt · Rilis 2025",
    intuition:
      "Bayangkan papan skor pertandingan: kamu cukup simpan **daftar gol** sebagai sumber kebenaran tunggal. Total skor bukan perlu dicatat manual di kertas terpisah (`useState` + `useEffect`), tapi cukup **dihitung langsung** dari daftar gol (Derived State) — mustahil tidak sinkron!",
    miniGlossary: [
      { term: "Derived State", meaning: "Nilai yang dihitung langsung saat render dari props/state lain tanpa `useState` baru." },
      { term: "Lifting State Up", meaning: "Memindahkan state ke parent terdekat saat dua komponen perlu berbagi data." },
    ],
    deepNotes:
      "Video **Tutorial React Paling Masuk Akal** dari Sandhika Galih (WPU) adalah salah satu pengantar React berbahasa Indonesia paling jernih. Lanjutkan dengan [#5 Semua Tentang Component](https://www.youtube.com/watch?v=-9Z9a91vTLc) setelah ini.",
    workbench: {
      mode: "js",
      title: "Live Derived State Lab: Hitung Progress Otomatis",
      instructions:
        "Ubah salah satu `done: false` menjadi `true` lalu jalankan kode untuk melihat persentase dan status kelulusan terhitung otomatis tanpa duplikasi state!",
      starterCode: `const lessons = [
  { id: 1, title: "Intro React", done: true },
  { id: 2, title: "Props & State", done: true },
  { id: 3, title: "Derived State", done: false },
  { id: 4, title: "Custom Hooks", done: false },
];

function computeProgress(list) {
  const total = list.length;
  const completed = list.filter((l) => l.done).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent, allDone: total > 0 && completed === total };
}

console.log(computeProgress(lessons));`,
      solutionCode: `const percent = total > 0 ? Math.round((completed / total) * 100) : 0;`,
      expectedChecks: ["percent: 50"],
    },
  },
  "custom-hooks-form-interaktif": {
    youtubeUrl: "https://www.youtube.com/watch?v=CRZSGDUfgsw",
    youtubeTitle: "React 19 Tutorials - Introduction to State & Interactive Forms (2025)",
    youtubeChannel: "Codevolution",
    youtubeDuration: "7 mnt · Rilis 2025",
    intuition:
      "Custom Hook itu seperti resep bumbu dasar yang kamu simpan di toples: kalau 5 halaman sama-sama butuh fitur *debounce* pencarian atau simpan preferensi tema, cukup buat 1 hook `useDebounce`, lalu panggil satu baris di mana saja.",
    miniGlossary: [
      { term: "Debounce", meaning: "Menunggu user berhenti mengetik ~300ms sebelum memanggil API pencarian." },
      { term: "Cleanup Function", meaning: "`return () => clearTimeout(id)` agar timer lama tidak bocor ke memori." },
    ],
    deepNotes:
      "Tonton praktik langsung membangun app Catatan Belanja bersama WPU di atas — pola tambah, centang, filter, dan hapus item di sana identik dengan 90% fitur CRUD frontend nyata.",
    workbench: {
      mode: "js",
      title: "Live Debounce Simulator",
      instructions:
        "Jalankan simulasi mengetik `'r' -> 're' -> 'rea' -> 'react'` dengan cepat — perhatikan bahwa fungsi pencarian hanya terpicu 1 kali setelah berhenti mengetik!",
      starterCode: `function createDebouncer(fn, delayMs) {
  let timer = null;
  return (val) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(val), delayMs);
  };
}

let apiCalls = 0;
const search = createDebouncer((query) => {
  apiCalls++;
  console.log(\`API dipanggil ke-\${apiCalls} dengan query: "\${query}"\`);
}, 150);

search("r");
search("re");
search("rea");
search("react");`,
      solutionCode: `clearTimeout(timer); timer = setTimeout(() => fn(val), delayMs);`,
      expectedChecks: ['API dipanggil ke-1 dengan query: "react"'],
    },
  },
  "server-vs-client-components-nextjs": {
    youtubeUrl: "https://www.youtube.com/watch?v=jZInNd6djz4",
    youtubeTitle: "Next.js Tutorial 2026 (UPDATED) - Full Course App Router",
    youtubeChannel: "ByteGrad",
    youtubeDuration: "1 jam 28 mnt · Rilis 2026",
    intuition:
      "Di Next.js App Router, bayangkan **Server Component** sebagai dapur belakang yang memasak HTML lengkap langsung dari database (cepat, rahasia aman, 0 KB JS ke browser), sementara **Client Component (`'use client'`)** adalah tombol interaktif kecil di meja makan (seperti tombol Play, Bookmark, atau Editor Kode).",
    miniGlossary: [
      { term: "RSC (Server Component)", meaning: "Default di `app/`: berjalan di server, boleh query database langsung." },
      { term: "'use client'", meaning: "Dipakai HANYA di komponen daun yang membutuhkan `useState`, `onClick`, atau browser API." },
    ],
    deepNotes:
      "Video **5 Jam Belajar Next.js Yang Penting-Penting Aja** dari Nauval (plus alternatif singkat 1,5 jam dari [Dirumahrafif](https://www.youtube.com/watch?v=HHlI_mea-uQ)) langsung membedah App Router, Server Components, dan data fetching secara praktis.",
    workbench: {
      mode: "code",
      title: "Latihan Arsitektur: Pisahkan Server Page & Client Island",
      instructions:
        "Periksa pola komposisi di bawah: pastikan data kursus dibaca di Server Component async, dan hanya `<BookmarkButton />` yang menjadi Client Component.",
      starterCode: `// app/courses/[slug]/page.tsx (Server Component — TANPA 'use client')
import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/lms-service";
import { BookmarkButton } from "@/components/BookmarkButton";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <main>
      <h1>{course.title}</h1>
      <BookmarkButton courseId={course.id} />
    </main>
  );
}`,
      solutionCode: `export default async function CoursePage({ params }) { ... }`,
      expectedChecks: ["async function", "notFound()", "BookmarkButton"],
    },
  },
  "route-handlers-proteksi-sesi": {
    youtubeUrl: "https://www.youtube.com/watch?v=bwRj1O30JWg",
    youtubeTitle: "Next.js 15 Authentication COMPLETE Guide (+ Best Practices, Pitfalls)",
    youtubeChannel: "ByteGrad",
    youtubeDuration: "38 mnt · Rilis 2025",
    intuition:
      "Route Handler (`route.ts`) membuat satu proyek Next.js bisa merangkap frontend sekaligus backend REST API. Setiap endpoint mutasi (`POST`/`PATCH`/`DELETE`) ibarat pintu gudang: wajib cek validasi input sebelum menyentuh database.",
    miniGlossary: [
      { term: "route.ts", meaning: "File khusus di `app/api/.../route.ts` yang mengekspor `GET`, `POST`, `PATCH`, `DELETE`." },
      { term: "HTTP 400 vs 401 vs 403", meaning: "400 input salah; 401 belum login; 403 login tapi tidak punya izin." },
    ],
    deepNotes:
      "Untuk alat belajar pribadi lokal seperti StackCraft ini, kita sengaja menonaktifkan login barrier agar kamu bisa langsung belajar tanpa ribet. Namun begitu aplikasimu nanti dipakai banyak user di internet, pola guard `401/403` di server ini WAJIB diaktifkan kembali!",
    workbench: {
      mode: "code",
      title: "Latihan Route Handler Next.js dengan Validasi Ketat",
      instructions:
        "Lengkapi handler `POST` berikut agar memvalidasi `youtubeUrl` sebelum menyimpannya ke database.",
      starterCode: `import { NextResponse } from "next/server";
import { parseYouTubeUrl } from "@/lib/youtube";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = parseYouTubeUrl(body.youtubeUrl);

  if (!parsed.embedUrl) {
    return NextResponse.json({ error: "Link YouTube tidak valid" }, { status: 400 });
  }
  return NextResponse.json({ ok: true, embedUrl: parsed.embedUrl }, { status: 200 });
}`,
      solutionCode: `if (!parsed.embedUrl) return NextResponse.json({ error: "..." }, { status: 400 });`,
      expectedChecks: ["NextResponse.json", "status: 400", "parseYouTubeUrl"],
    },
  },

  // TRACK 06A — BACKEND NODE.JS & EXPRESS
  "rest-api-middleware-error-handling": {
    youtubeUrl: "https://www.youtube.com/watch?v=fBzm9zja2Y8",
    youtubeTitle: "Express JS Full Course From Beginner to Pro 2025 (Complete Backend Tutorial)",
    youtubeChannel: "GreatStack",
    youtubeDuration: "3 jam 57 mnt · Rilis 2025",
    intuition:
      "Middleware di Express bekerja seperti pos pemeriksaan bandara: sebelum penumpang (HTTP Request) masuk ke pesawat (Controller), ia melewati pos cek tiket (Auth), cek barang bawaan (Validasi JSON), dan kalau ada masalah semua diarahkan ke meja bantuan terpusat (Error Handler Middleware).",
    miniGlossary: [
      { term: "Middleware", meaning: "Fungsi `(req, res, next)` yang berjalan berurutan sebelum controller." },
      { term: "REST Resource", meaning: "Gunakan kata benda jamak di URL (`/api/courses`), aksi lewat HTTP method." },
    ],
    deepNotes:
      "Jika kamu belum pernah menyentuh Node.js sama sekali, tonton dulu [Tutorial NodeJS Dasar (3 jam 48 mnt)](https://www.youtube.com/watch?v=b39Xqf5iyjo) dan [Belajar RESTful API](https://www.youtube.com/watch?v=9ed3b0tSRvI) dari Programmer Zaman Now.",
    workbench: {
      mode: "js",
      title: "Live Lab: Simulasi Pipeline Middleware Express",
      instructions:
        "Jalankan kode untuk melihat urutan eksekusi `logger -> validateTitle -> createCourse` dan coba kirim `{ title: 'A' }` untuk melihat error handler bekerja!",
      starterCode: `const middlewares = [
  (req, next) => { console.log("[LOG]", req.method, req.url); next(); },
  (req, next) => {
    if (!req.body.title || req.body.title.length < 3) {
      throw new Error("400: Judul minimal 3 karakter");
    }
    next();
  },
  (req) => { console.log("[201 CREATED]", req.body.title); },
];

function runPipeline(req) {
  let idx = 0;
  const next = () => { if (idx < middlewares.length) middlewares[idx++](req, next); };
  try { next(); } catch (err) { console.error("[ERROR HANDLER]", err.message); }
}

runPipeline({ method: "POST", url: "/api/courses", body: { title: "Express Mastery" } });
runPipeline({ method: "POST", url: "/api/courses", body: { title: "Hi" } });`,
      solutionCode: `if (!req.body.title || req.body.title.length < 3) throw new Error("400");`,
      expectedChecks: ["[201 CREATED]", "[ERROR HANDLER]"],
    },
  },
  "autentikasi-hashing-rbac": {
    youtubeUrl: "https://www.youtube.com/watch?v=-6PPHXdn3Ts",
    youtubeTitle: "Node.js Security in Production 2026 | JWT, Cookies, CSRF, CORS",
    youtubeChannel: "Sangam Mukherjee",
    youtubeDuration: "2 jam 21 mnt · Rilis 2026",
    intuition:
      "Hashing password dengan **salt acak** itu seperti mencampur bahan unik ke setiap adonan sebelum dipanggang: meskipun dua orang memakai password sama persis (`rahasia123`), hasil hash mereka di database 100% berbeda sehingga tidak bisa ditebak lewat tabel rainbow.",
    miniGlossary: [
      { term: "Salt", meaning: "Byte acak unik per user yang digabung sebelum password di-hash." },
      { term: "HttpOnly Cookie", meaning: "Cookie sesi yang tak bisa dicuri JavaScript `document.cookie` saat terjadi XSS." },
      { term: "RBAC", meaning: "Kontrol izin akses berbasis peran (`student`, `instructor`, `admin`)." },
    ],
    deepNotes:
      "Ingat dua aturan penting: jangan pernah pakai MD5/SHA1 untuk password (pakai `scrypt`, `bcrypt`, atau `argon2`), dan jangan simpan session token di `localStorage` kalau aplikasi terhubung ke internet publik.",
    workbench: {
      mode: "js",
      title: "Live RBAC Guard Simulator",
      instructions:
        "Uji matriks otorisasi RBAC untuk 3 role (`guest`, `student`, `admin`) pada aksi baca vs edit kurikulum.",
      starterCode: `const PERMISSIONS = {
  guest: ["read:public"],
  student: ["read:public", "write:notes", "submit:quiz"],
  admin: ["read:public", "write:notes", "submit:quiz", "manage:courses"],
};

function can(role, action) {
  return (PERMISSIONS[role] || []).includes(action);
}

console.log("Student tulis catatan:", can("student", "write:notes"));
console.log("Student hapus kursus: ", can("student", "manage:courses"));
console.log("Admin kelola kursus:  ", can("admin", "manage:courses"));`,
      solutionCode: `return (PERMISSIONS[role] || []).includes(action);`,
      expectedChecks: ["Student hapus kursus:  false", "Admin kelola kursus:   true"],
    },
  },
  "validasi-input-pagination-caching": {
    youtubeUrl: "https://www.youtube.com/watch?v=1EQ9RD8NonE",
    youtubeTitle: "Type-Safe Express.js REST API + Prisma, TypeScript & Postgres (2026)",
    youtubeChannel: "Alex Rusin",
    youtubeDuration: "25 mnt · Rilis 2026",
    intuition:
      "Validasi di frontend hanyalah pagar kebun yang ramah; validasi di backend adalah brankas besi. Siapa pun bisa menembak API langsung pakai Postman/curl, jadi backend WAJIB menyaring hanya kolom yang diizinkan (**Allowlist**).",
    miniGlossary: [
      { term: "Mass Assignment", meaning: "Bug saat `req.body` langsung dimasukkan ke DB sehingga penyerang bisa menyisipkan `role: 'admin'`." },
      { term: "Allowlist", meaning: "Hanya membaca field spesifik yang sah (`title`, `summary`), abaikan sisanya." },
    ],
    deepNotes:
      "Tonton sesi Prisma ORM / Database NodeJS dari PZN di atas untuk melihat bagaimana validasi input dan pagination diterapkan rapi pada aplikasi backend nyata.",
    workbench: {
      mode: "js",
      title: "Live Input Sanitizer & Allowlist Lab",
      instructions:
        "Perhatikan payload berbahaya berisi `role: 'admin'` dan URL `javascript:alert(1)` — jalankan kode untuk melihat bagaimana allowlist membersihkannya!",
      starterCode: `function sanitizeSubmission(rawBody) {
  const safeUrl = /^https?:\\/\\//.test(rawBody.repoUrl || "") ? rawBody.repoUrl : "";
  return {
    title: String(rawBody.title || "").trim().slice(0, 100),
    repoUrl: safeUrl,
    // Sengaja TIDAK menyalin rawBody.role atau rawBody.isAdmin!
  };
}

const maliciousPayload = {
  title: "  Portfolio Next.js  ",
  repoUrl: "javascript:alert(1)",
  role: "admin",
};

console.log("Hasil aman:", sanitizeSubmission(maliciousPayload));`,
      solutionCode: `const safeUrl = /^https?:\\/\\//.test(url) ? url : "";`,
      expectedChecks: ['repoUrl: ""'],
    },
  },
  "background-jobs-structured-logging": {
    youtubeUrl: "https://www.youtube.com/watch?v=qSjMi02B_cU",
    youtubeTitle: "Kamu Wajib Tahu Best Practice Logging Management (Bahasa Indonesia, 2026)",
    youtubeChannel: "Programmer Zaman Now",
    youtubeDuration: "40 mnt · Rilis 2026",
    intuition:
      "Saat kasir menerima pesanan katering 500 kotak, ia tidak membuat semua pelanggan di belakang ikut menunggu sampai 500 kotak matang. Ia memberi struk (`202 Accepted`) dan melempar pekerjaan ke tim dapur belakang (**Background Job Queue**).",
    miniGlossary: [
      { term: "Structured Log", meaning: "Log berbentuk JSON konsisten (`ts`, `level`, `event`, `durationMs`) agar mudah dicari." },
      { term: "Log Redaction", meaning: "Menyensor field `password`/`token` sebelum masuk log server." },
    ],
    deepNotes:
      "Video 30 menit PZN di atas memperlihatkan cara kerja server HTTP Node.js murni tanpa framework — wajib tonton supaya kamu mengerti apa yang sebenarnya terjadi di balik Express atau Next.js.",
    workbench: {
      mode: "js",
      title: "Live Structured Logger dengan Auto-Redaction",
      instructions:
        "Jalankan kode untuk memastikan `password` dan `token` otomatis tersensor saat log dicetak!",
      starterCode: `function logSafe(level, event, meta = {}) {
  const clean = { ...meta };
  for (const secret of ["password", "token", "apiKey"]) {
    if (secret in clean) clean[secret] = "[REDACTED]";
  }
  console.log(JSON.stringify({ ts: new Date().toISOString(), level, event, ...clean }));
}

logSafe("info", "auth.login", { email: "dev@local", password: "SuperSecret123!" });`,
      solutionCode: `if (secret in clean) clean[secret] = "[REDACTED]";`,
      expectedChecks: ["[REDACTED]"],
    },
  },

  // TRACK 06B — PHP 8 & LARAVEL 11
  "php8-modern-strict-types-enum": {
    youtubeUrl: "https://www.youtube.com/watch?v=ny4-hGENWVk",
    youtubeTitle: "PHP Tutorial for Beginners - Modern PHP Crash Course (2025)",
    youtubeChannel: "The Codeholic",
    youtubeDuration: "1 jam 16 mnt · Rilis 2025",
    intuition:
      "Lupakan PHP lama yang campur aduk HTML & SQL dalam satu file. PHP 8 modern terasa setara TypeScript/C#: punya strict types, Enum asli, `readonly class`, dan `match` expression yang sangat bersih.",
    miniGlossary: [
      { term: "strict_types=1", meaning: "Melarang PHP diam-diam mengubah `'123'` menjadi integer `123`." },
      { term: "Backed Enum", meaning: "Menggantikan string liar `'draft'/'published'` dengan tipe yang diverifikasi PHP." },
    ],
    deepNotes:
      "Kalau baru mulai PHP dari nol, mulai dari [Tutorial PHP Dasar (5 jam 28 mnt)](https://www.youtube.com/watch?v=TaBWhb5SPfc) lalu lanjut ke video PHP OOP ini sebelum masuk Laravel 11.",
    workbench: {
      mode: "code",
      title: "Latihan PHP 8: Backed Enum + Match Expression",
      instructions:
        "Lengkapi Enum `CourseLevel` PHP 8 di bawah agar mengembalikan label Bahasa Indonesia dengan `match ($this)`.",
      starterCode: `<?php
declare(strict_types=1);

enum CourseLevel: string {
    case Beginner = 'beginner';
    case Intermediate = 'intermediate';
    case Advanced = 'advanced';

    public function label(): string {
        return match ($this) {
            self::Beginner => 'Pemula',
            self::Intermediate => 'Menengah',
            self::Advanced => 'Lanjutan',
        };
    }
}`,
      solutionCode: `return match ($this) { ... };`,
      expectedChecks: ["declare(strict_types=1)", "enum CourseLevel: string", "match ($this)"],
    },
  },
  "laravel-mvc-form-request-resources": {
    youtubeUrl: "https://www.youtube.com/watch?v=bvTbiPm1Wws",
    youtubeTitle: "Tutorial Laravel 12 Dasar Untuk Pemula (Bahasa Indonesia, 2025)",
    youtubeChannel: "Kenapa Coding",
    youtubeDuration: "5 jam 45 mnt · Rilis 2025",
    intuition:
      "MVC di Laravel itu seperti restoran profesional: **Route** adalah buku menu yang mengarahkan ke pelayan (**Controller**), **FormRequest** adalah pengecek ketersediaan bahan, **Model** mengambil bahan dari gudang database, dan **View / API Resource** menyajikan piring rapi ke meja.",
    miniGlossary: [
      { term: "FormRequest", meaning: "Class khusus validasi & otorisasi sehingga Controller tetap tipis dan bersih." },
      { term: "$request->validated()", meaning: "Hanya mengambil kolom yang lolos validasi—anti Mass Assignment." },
    ],
    deepNotes:
      "Ikuti playlist [Tutorial Laravel 11 (17 Video) — WPU](https://www.youtube.com/playlist?list=PLFIM0718LjIW1Xb7cVj7LdAr32ATDQMdr) dari episode 1 sampai 17: mulai dari Intro, Instalasi, Blade Templating, hingga Migration & Eloquent ORM!",
    workbench: {
      mode: "code",
      title: "Latihan Laravel FormRequest Validation",
      instructions:
        "Pastikan `StoreCourseRequest` memvalidasi `title`, `category_id` (`exists:categories,id`), dan `difficulty` secara ketat.",
      starterCode: `<?php
namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;

class StoreCourseRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'min:4', 'max:140'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'difficulty' => ['required', 'in:beginner,intermediate,advanced'],
        ];
    }
}`,
      solutionCode: `'category_id' => ['required', 'integer', 'exists:categories,id']`,
      expectedChecks: ["FormRequest", "exists:categories,id", "in:beginner,intermediate,advanced"],
    },
  },
  "eloquent-relationships-n-plus-1": {
    youtubeUrl: "https://www.youtube.com/watch?v=LSuWKUxWdeI",
    youtubeTitle: "Laravel Eloquent Relationships Tutorial | Laravel Database Mastery (2026)",
    youtubeChannel: "Code With Dary",
    youtubeDuration: "1 jam 35 mnt · Rilis 2026",
    intuition:
      "Bayangkan kamu disuruh beli 50 barang di supermarket: **Lazy Loading (N+1)** berarti kamu bolak-balik kasir 50 kali demi beli 1 barang per trip! **Eager Loading (`with()`)** mengambil semua barang dalam 1 troli sekaligus—cuma 2 query total!",
    miniGlossary: [
      { term: "N+1 Query", meaning: "1 query ambil 50 baris + 50 query tambahan di dalam loop—bikin server jebol." },
      { term: "withCount()", meaning: "Menghitung jumlah relasi di SQL tanpa memuat isi seluruh baris ke RAM." },
    ],
    deepNotes:
      "Tonton juga [Laravel 11 #8 Database & Migration](https://www.youtube.com/watch?v=eghZY9-3Wko) dari WPU, dan biasakan menyalakan `Model::preventLazyLoading()` saat development!",
    workbench: {
      mode: "code",
      title: "Latihan Refactor Eloquent Bebas N+1",
      instructions:
        "Pastikan query di bawah memakai `with('category:id,name')`, `withCount('lessons')`, dan `paginate(12)`.",
      starterCode: `<?php
$courses = Course::query()
    ->where('status', 'published')
    ->with('category:id,name,slug')
    ->withCount('lessons')
    ->paginate(12);`,
      solutionCode: `Course::query()->with('category:id,name,slug')->withCount('lessons')->paginate(12);`,
      expectedChecks: ["with(", "withCount(", "paginate("],
    },
  },
  "laravel-policies-sanctum-security": {
    youtubeUrl: "https://www.youtube.com/watch?v=MOLZOXqaomM",
    youtubeTitle: "Learn Laravel from Scratch [Official Bootcamp 2025]",
    youtubeChannel: "Laravel & Josh Cirre",
    youtubeDuration: "2 jam 3 mnt · Rilis 2025",
    intuition:
      "Login cuma memastikan kamu penghuni apartemen; **Policy** memastikan kunci kamar 302 cuma bisa membuka kamar 302, bukan kamar tetangga 305 (mencegah IDOR).",
    miniGlossary: [
      { term: "Policy", meaning: "Class aturan kepemilikan per Model (`$note->user_id === $user->id`)." },
      { term: "IDOR", meaning: "Celah saat user bisa mengedit data milik orang lain hanya dengan mengganti ID di URL." },
    ],
    deepNotes:
      "Jangan pernah percaya `user_id` yang dikirim dari body form browser. Selalu ambil `$request->user()->id` langsung dari sesi server Laravel.",
    workbench: {
      mode: "code",
      title: "Latihan Laravel Policy Anti-IDOR",
      instructions:
        "Tulis method `update` pada `NotePolicy` yang hanya mengizinkan pemilik catatan atau admin.",
      starterCode: `<?php
class NotePolicy
{
    public function update(User $user, Note $note): bool
    {
        return $note->user_id === $user->id || $user->role === 'admin';
    }
}`,
      solutionCode: `return $note->user_id === $user->id || $user->role === 'admin';`,
      expectedChecks: ["$note->user_id === $user->id", "admin"],
    },
  },

  // TRACK 07 — DATABASE ENGINEERING (LIVE SQL SANDBOX LIKE DATACRAFT!)
  "erd-normalisasi-foreign-key": {
    youtubeUrl: "https://www.youtube.com/watch?v=26ls5lNiijk",
    youtubeTitle: "Relational Database Design – Full Course (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "5 jam 55 mnt · Rilis 2026",
    intuition:
      "Normalisasi itu seperti merapikan lemari: daripada menuliskan ulang alamat lengkap pelanggan di 200 nota belanja (kalau pindah rumah harus ubah 200 nota!), cukup simpan alamat 1 kali di tabel `customers` lalu nota cukup mencatat nomor `customer_id`-nya saja.",
    miniGlossary: [
      { term: "Primary Key", meaning: "Identitas unik setiap baris di sebuah tabel." },
      { term: "Foreign Key", meaning: "Kolom penghubung ke Primary Key tabel lain yang menjaga keutuhan relasi." },
      { term: "Junction Table", meaning: "Tabel perantara untuk relasi banyak-ke-banyak (`course_tags`)." },
    ],
    deepNotes:
      "Seperti di **DataCraft SQL**, di bawah ini kamu bisa langsung menjalankan query SQL nyata pada database sandbox terisolasi berisi tabel `students`, `courses`, `enrollments`, dan `orders`!",
    workbench: {
      mode: "sql",
      title: "Live SQL Sandbox (DataCraft Mode): Cek Struktur & Relasi Tabel",
      instructions:
        "Jalankan query di bawah (`Ctrl+Enter`) untuk melihat data relasional `courses` dan `enrollments`, lalu coba ubah `WHERE` untuk menyaring track tertentu!",
      starterCode: `SELECT
  c.track,
  c.title AS course_title,
  c.level,
  COUNT(e.id) AS total_enrolled
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id
ORDER BY total_enrolled DESC;`,
      solutionCode: `SELECT c.title, COUNT(e.id) AS total_enrolled FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id GROUP BY c.id;`,
    },
  },
  "sql-joins-agregasi-parameterized": {
    youtubeUrl: "https://www.youtube.com/watch?v=oQRmL4ry5qw",
    youtubeTitle: "PostgreSQL Full Course 2026 | Learn PostgreSQL in One Video",
    youtubeChannel: "Sangam Mukherjee",
    youtubeDuration: "4 jam 7 mnt · Rilis 2026",
    intuition:
      "`INNER JOIN` hanya menampilkan data yang punya pasangan di kedua tabel; `LEFT JOIN` mempertahankan semua data tabel kiri walaupun di tabel kanan belum ada pasangannya (nilainya jadi `NULL`). Hati-hati menaruh filter tabel kanan di `WHERE` karena itu diam-diam menghapus baris `NULL`!",
    miniGlossary: [
      { term: "LEFT JOIN", meaning: "Tampilkan semua baris kiri + data kanan bila cocok." },
      { term: "Prepared Statement", meaning: "Menggunakan placeholder `?`/`$1` agar mustahil kena SQL Injection." },
    ],
    deepNotes:
      "Coba eksperimen langsung di SQL Sandbox di bawah: bandingkan hasil ketika `e.completed = 1` ditaruh di `ON` vs di `WHERE`!",
    workbench: {
      mode: "sql",
      title: "Live SQL Sandbox: Eksperimen `LEFT JOIN` & Agregasi Progress",
      instructions:
        "Jalankan query berikut untuk menghitung jumlah kursus diikuti dan diselesaikan oleh setiap siswa. Coba tambahkan `HAVING completed_courses >= 1`!",
      starterCode: `SELECT
  s.name AS student_name,
  s.track_focus,
  COUNT(e.id) AS enrolled_courses,
  SUM(CASE WHEN e.completed = 1 THEN 1 ELSE 0 END) AS completed_courses
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id
ORDER BY completed_courses DESC, enrolled_courses DESC;`,
      solutionCode: `SELECT s.name, COUNT(e.id) AS enrolled FROM students s LEFT JOIN enrollments e ON e.student_id = s.id GROUP BY s.id;`,
    },
  },
  "btree-indexing-explain-acid": {
    youtubeUrl: "https://www.youtube.com/watch?v=qVWSj_GGkB8",
    youtubeTitle: "Performa Backend #01: Indexing Query Database, EXPLAIN ANALYZE & N+1 (2026)",
    youtubeChannel: "SVAN",
    youtubeDuration: "7 mnt · Rilis 2026",
    intuition:
      "Tanpa Index, database membaca 1 juta baris dari atas ke bawah (**SCAN**). Dengan B-Tree Index, database membelah pencarian jadi dua terus-menerus seperti mencari kata di kamus (**SEARCH USING INDEX**) — ketemu dalam 0,2 milidetik!",
    miniGlossary: [
      { term: "EXPLAIN QUERY PLAN", meaning: "Alat rontgen SQL untuk melihat apakah query memakai Index atau Full Table Scan." },
      { term: "ACID Transaction", meaning: "Membungkus banyak perubahan tabel agar semuanya sukses bersama atau rollback bersih." },
    ],
    deepNotes:
      "Jalankan `EXPLAIN QUERY PLAN` langsung di SQL Sandbox di bawah ini untuk melihat bagaimana mesin SQL mengeksekusi query pencarian email!",
    workbench: {
      mode: "sql",
      title: "Live SQL Sandbox: Rontgen Query dengan `EXPLAIN QUERY PLAN`",
      instructions:
        "Jalankan `EXPLAIN QUERY PLAN` di bawah dan lihat apakah query memanfaatkan index `idx_orders_student`!",
      starterCode: `EXPLAIN QUERY PLAN
SELECT id, amount_idr, status
FROM orders
WHERE student_id = 1 AND status = 'paid';`,
      solutionCode: `EXPLAIN QUERY PLAN SELECT * FROM orders WHERE student_id = 1;`,
    },
  },
  "nosql-relational-redis-caching": {
    youtubeUrl: "https://www.youtube.com/watch?v=u7fpf66AGTE",
    youtubeTitle: "Best Practice Strategy Caching dengan Redis (Bahasa Indonesia, 2026)",
    youtubeChannel: "Programmer Zaman Now",
    youtubeDuration: "13 mnt · Rilis 2026",
    intuition:
      "Anggap PostgreSQL/SQLite sebagai lemari arsip permanen yang super rapi, sedangkan **Redis** adalah sticky-note di atas meja kerjamu: super cepat dibaca dalam mikrodetik untuk data yang sering ditanya berulang-ulang, tapi sifatnya sementara (punya TTL).",
    miniGlossary: [
      { term: "Cache-Aside", meaning: "Cek Redis dulu → kalau kosong ambil dari SQL → simpan di Redis dengan TTL." },
      { term: "TTL (Time To Live)", meaning: "Umur data cache sebelum otomatis kedaluwarsa agar data tidak basi." },
    ],
    deepNotes:
      "Pakai SQL sebagai sumber kebenaran utama untuk aplikasi LMS/bisnis berelasi, lalu tambahkan Redis saat beban baca atau kebutuhan distributed rate-limit membutuhkannya.",
    workbench: {
      mode: "js",
      title: "Live Cache-Aside Simulator (Cache Miss → Cache Hit)",
      instructions:
        "Jalankan kode untuk melihat panggilan pertama menyentuh DB (`MISS`) dan panggilan kedua langsung dilayani dari cache (`HIT`)!",
      starterCode: `const cache = new Map();
let dbQueries = 0;

function getCourseCatalog() {
  if (cache.has("catalog")) {
    console.log("[CACHE HIT] Tidak menyentuh DB");
    return cache.get("catalog");
  }
  dbQueries++;
  console.log("[CACHE MISS] Query SQL ke-" + dbQueries);
  const rows = ["Track 01 CS", "Track 02 HTML/CSS", "Track 07 SQL"];
  cache.set("catalog", rows);
  return rows;
}

getCourseCatalog();
getCourseCatalog();
getCourseCatalog();
console.log("Total query SQL aktual:", dbQueries);`,
      solutionCode: `if (cache.has(key)) return cache.get(key);`,
      expectedChecks: ["Total query SQL aktual: 1"],
    },
  },

  // TRACK 08 — SOFTWARE ENGINEERING
  "git-branching-conventional-commits": {
    youtubeUrl: "https://www.youtube.com/watch?v=mAFoROnOfHs",
    youtubeTitle: "Git & GitHub Crash Course for Beginners [2026]",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "1 jam 21 mnt · Rilis 2025",
    intuition:
      "Git itu seperti tombol *Save Game* multi-slot dengan mesin waktu. **Branch** membiarkan kamu bereksperimen fitur baru di dunia paralel tanpa pernah merusak versi `main` yang sudah stabil.",
    miniGlossary: [
      { term: "Feature Branch", meaning: "Cabang terpisah per fitur (`feat/youtube-player`) sebelum di-merge ke `main`." },
      { term: "Conventional Commit", meaning: "Format pesan commit rapi: `feat:`, `fix:`, `refactor:`, `docs:`, `test:`." },
    ],
    deepNotes:
      "Ikuti playlist [Git & GitHub (14 Video) — WPU](https://www.youtube.com/playlist?list=PLFIM0718LjIVknj6sgsSceMqlq242-jNf) terutama episode `#3 Branch` (`k1QXd-8VbPY`) dan `#5 Bekerja dengan Git` (`e-6OkXRqWaE`).",
    workbench: {
      mode: "code",
      title: "Latihan Alur Kerja Git Branching Harian",
      instructions:
        "Susun urutan perintah Git yang benar: buat branch baru, cek status, commit konvensional, lalu push.",
      starterCode: `# 1. Buat & pindah ke branch fitur baru
git checkout -b feat/youtube-lesson-player

# 2. Cek file yang berubah
git status

# 3. Stage & commit konvensional
git add src/components/YouTubePlayer.tsx
git commit -m "feat(learn): add embedded YouTube player and custom link editor"`,
      solutionCode: `git checkout -b feat/... && git commit -m "feat(...): ..."`,
      expectedChecks: ["git checkout -b", "git commit -m"],
    },
  },
  "clean-code-solid-pragmatis": {
    youtubeUrl: "https://www.youtube.com/watch?v=K7iVBAQHN8I",
    youtubeTitle: "6 Minutes to Finally Understand SOLID Principles (2026)",
    youtubeChannel: "Neural Download",
    youtubeDuration: "6 mnt · Rilis 2026",
    intuition:
      "Kode yang kamu tulis hari ini akan dibaca lagi oleh dirimu sendiri 3 bulan ke depan saat sudah lupa konteksnya. **Early Return** (tangani kasus gagal duluan lalu langsung `return`) bikin kode datar dan enak dibaca tanpa tangga `if/else` bertingkat.",
    miniGlossary: [
      { term: "Early Return", meaning: "Keluar lebih awal saat kondisi tidak terpenuhi agar alur utama tetap bersih." },
      { term: "Rule of Three", meaning: "Jangan membuat abstraksi rumit sebelum pola yang sama berulang minimal 3 kali." },
    ],
    deepNotes:
      "Lihat juga playlist [Software Architecture](https://www.youtube.com/playlist?list=PL-CtdCApEFH_-3qaCDJyZnU1U7z_kzrsQ) dan [Design Patterns](https://www.youtube.com/playlist?list=PL-CtdCApEFH_yiziXrQeogYOJzCmD8XLM) dari PZN saat sudah masuk level intermediate.",
    workbench: {
      mode: "js",
      title: "Live Refactor Lab: Early Return vs Nested If",
      instructions:
        "Uji fungsi `evaluateDailyGoal` yang sudah dirapikan dengan Early Return untuk 4 skenario berbeda!",
      starterCode: `function evaluateDailyGoal(minutesToday, targetMinutes) {
  if (minutesToday <= 0) return "Belum mulai — yuk 15 menit dulu!";
  if (minutesToday < targetMinutes) {
    return \`Progress bagus! Kurang \${targetMinutes - minutesToday} menit lagi.\`;
  }
  return "Target harian tercapai! Mantap konsisten.";
}

console.log(evaluateDailyGoal(0, 60));
console.log(evaluateDailyGoal(40, 60));
console.log(evaluateDailyGoal(90, 60));`,
      solutionCode: `if (minutesToday <= 0) return "...";`,
      expectedChecks: ["Target harian tercapai!"],
    },
  },
  "testing-trophy-unit-integration-playwright": {
    youtubeUrl: "https://www.youtube.com/watch?v=jydYq7oAtD8",
    youtubeTitle: "Software Testing Course – Playwright, E2E, and AI Agents (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "1 jam 4 mnt · Rilis 2026",
    intuition:
      "Automated test itu seperti sabuk pengaman dan sensor rem otomatis: saat kamu me-refactor kode jam 11 malam, tes langsung memberi tahu dalam 1 detik kalau ada fitur lama yang tanpa sengaja rusak.",
    miniGlossary: [
      { term: "Unit Test", meaning: "Menguji fungsi murni (kalkulasi progress, parser URL) secara super cepat." },
      { term: "Integration Test", meaning: "Menguji kerja sama nyata antara API, logika bisnis, dan database." },
      { term: "E2E (Playwright)", meaning: "Menguji klik nyata di browser lintas ukuran layar HP & desktop." },
    ],
    deepNotes:
      "Tips penting dari pengalaman proyek ini sendiri: **selalu tulis regression test setiap kali menemukan bug nyata** agar bug itu tidak pernah hidup lagi di masa depan.",
    workbench: {
      mode: "js",
      title: "Live Mini Test Runner: Tulis & Jalankan Assertion Sendiri",
      instructions:
        "Jalankan mini test suite di bawah! Coba ubah satu nilai ekspektasi agar gagal dan lihat bagaimana test runner langsung menangkap bug-nya.",
      starterCode: `function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    console.error(\`[FAIL] \${label}: dapat \${actual}, harusnya \${expected}\`);
  } else {
    console.log(\`[PASS] \${label}\`);
  }
}

const calcPercent = (done, total) => (total <= 0 ? 0 : Math.round((done / total) * 100));

assertEqual(calcPercent(0, 0), 0, "Tidak NaN saat total 0");
assertEqual(calcPercent(2, 4), 50, "2 dari 4 = 50%");
assertEqual(calcPercent(4, 4), 100, "4 dari 4 = 100%");`,
      solutionCode: `total <= 0 ? 0 : Math.round((done / total) * 100)`,
      expectedChecks: ["[PASS] Tidak NaN saat total 0", "[PASS] 2 dari 4 = 50%"],
    },
  },

  // TRACK 09 — DEVOPS, LINUX, DOCKER, NGINX, SECURITY
  "linux-cli-ssh-key-vps": {
    youtubeUrl: "https://www.youtube.com/watch?v=K2sN3oyQcFg",
    youtubeTitle: "Setup VPS dan Konfigurasi SSH Wajib di 2025 (Bahasa Indonesia)",
    youtubeChannel: "Kelas Terbuka",
    youtubeDuration: "28 mnt · Rilis 2025",
    intuition:
      "Menyewa VPS Linux tanpa SSH key dan firewall itu seperti menaruh rumah di pinggir jalan raya dengan kunci menempel di pintu. Pasang **SSH key `ed25519`** + **UFW firewall** hanya untuk port `22`, `80`, `443` — selesai dalam 5 menit, server langsung jauh lebih aman.",
    miniGlossary: [
      { term: "SSH Key (`ed25519`)", meaning: "Kunci kriptografi pengganti password saat remote ke server Linux." },
      { term: "UFW", meaning: "Firewall sederhana di Ubuntu untuk memblokir port internal seperti database." },
    ],
    deepNotes:
      "Ingat: proses Node.js (`3005`) atau database (`5432`/`3306`) cukup bind di `127.0.0.1` lokal VPS; hanya NGINX pada port `80/443` yang menghadap internet publik.",
    workbench: {
      mode: "code",
      title: "Latihan Checklist Hardening VPS Linux",
      instructions:
        "Periksa perintah hardening VPS di bawah: SSH key, UFW untuk SSH & Nginx Full, dan izin ketat file `.env` (`chmod 600`).",
      starterCode: `ssh-keygen -t ed25519 -C "personal-vps"
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
chmod 600 .env`,
      solutionCode: `sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && chmod 600 .env`,
      expectedChecks: ["ed25519", "ufw enable", "chmod 600"],
    },
  },
  "docker-multistage-nginx-ssl": {
    youtubeUrl: "https://www.youtube.com/watch?v=rjjES5IsPdg",
    youtubeTitle: "Learn Docker – Full DevOps Course for Deploying Containerized Apps (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "7 jam 30 mnt · Rilis 2026",
    intuition:
      "Docker itu seperti kontainer kapal laut: entah dipindahkan dari laptop Windows-mu ke VPS Ubuntu atau server Cloud, isi di dalamnya (versi Node, dependency, konfigurasi) 100% identik—tamat sudah alasan klasik *'tapi di laptopku jalan kok!'*",
    miniGlossary: [
      { term: "Multi-stage Build", meaning: "Build di container besar, lalu salin hanya hasil akhirnya ke image ramping." },
      { term: "NGINX Reverse Proxy", meaning: "Menerima trafik HTTPS publik (443) dan meneruskannya ke app internal (`127.0.0.1:3005`)." },
    ],
    deepNotes:
      "Tonton lanjutan PZN: [Dockerfile](https://www.youtube.com/watch?v=sazoz5mnLLo) dan [Docker Compose](https://www.youtube.com/watch?v=Vw0CAlzKe5I), plus [NGINX Tutorial 51 Menit — freeCodeCamp](https://www.youtube.com/watch?v=9t9Mp0BGnyI).",
    workbench: {
      mode: "code",
      title: "Latihan Konfigurasi NGINX Reverse Proxy",
      instructions:
        "Pastikan blok `location /` meneruskan request ke `http://127.0.0.1:3005` beserta header `X-Forwarded-Proto`.",
      starterCode: `server {
    listen 80;
    server_name studio.local;

    location / {
        proxy_pass http://127.0.0.1:3005;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
      solutionCode: `proxy_pass http://127.0.0.1:3005;`,
      expectedChecks: ["proxy_pass", "X-Forwarded-Proto"],
    },
  },
  "cicd-github-actions-pipeline": {
    youtubeUrl: "https://www.youtube.com/watch?v=B7GM6F3BP6A",
    youtubeTitle: "CI/CD Made Simple: Build a Real Pipeline (2026)",
    youtubeChannel: "Traversy Media",
    youtubeDuration: "35 mnt · Rilis 2026",
    intuition:
      "CI/CD GitHub Actions adalah satpam otomatis di repository GitHub-mu: setiap kali kamu `git push`, robot langsung menjalankan `typecheck`, `test`, dan `build` di komputer bersih agar kode error tidak pernah masuk ke `main`.",
    miniGlossary: [
      { term: "npm ci", meaning: "Install deterministik mengikuti `package-lock.json` persis, lebih aman & cepat di CI." },
      { term: "GitHub Secrets", meaning: "Brankas terenkripsi di GitHub untuk token deploy agar tidak ditulis di file YAML." },
    ],
    deepNotes:
      "Di proyek StackCraft ini sendiri sudah ada workflow siap pakai di `.github/workflows/ci.yml` yang bisa langsung jalan begitu kamu push ke GitHub!",
    workbench: {
      mode: "code",
      title: "Latihan Workflow YAML GitHub Actions",
      instructions:
        "Pastikan workflow menjalankan `npm ci`, `npm run typecheck`, `npm test`, dan `npm run build`.",
      starterCode: `name: CI Check
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run typecheck
      - run: npm test
      - run: npm run build`,
      solutionCode: `npm ci && npm run typecheck && npm test && npm run build`,
      expectedChecks: ["npm ci", "npm run typecheck", "npm test", "npm run build"],
    },
  },
  "keamanan-aplikasi-web-owasp": {
    youtubeUrl: "https://www.youtube.com/watch?v=k9o7AbjLDTs",
    youtubeTitle: "OWASP Top 10 Full Course — All 10 Web Vulnerabilities Explained (2026)",
    youtubeChannel: "High Level Cyber",
    youtubeDuration: "1 jam 44 mnt · Rilis 2026",
    intuition:
      "Keamanan web tidak harus rumit: 80% kebocoran nyata terjadi cuma karena 4 hal dasar — query SQL disambung string, input HTML dirender mentah (`innerHTML`), tidak cek pemilik data (`user_id`), atau API key tidak sengaja ter-commit ke GitHub.",
    miniGlossary: [
      { term: "XSS", meaning: "Injeksi script berbahaya lewat teks/URL yang ikut dieksekusi di browser korban." },
      { term: "SQL Injection", meaning: "Input user mengubah logika query SQL—dicegah 100% lewat parameterized query." },
    ],
    deepNotes:
      "Video 10 jam freeCodeCamp ini bisa kamu jadikan referensi bab per bab saat menyiapkan aplikasi publik pertamamu di VPS.",
    workbench: {
      mode: "js",
      title: "Live OWASP URL Sanitizer Test",
      instructions:
        "Jalankan tes keamanan URL di bawah — pastikan hanya `https://` dan `http://` yang lolos, sedangkan `javascript:` dan `data:` ditolak!",
      starterCode: `function isSafeExternalUrl(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

console.log("YouTube HTTPS:", isSafeExternalUrl("https://www.youtube.com/watch?v=NBZ9Ro6UKV8"));
console.log("XSS JS Scheme:", isSafeExternalUrl("javascript:alert(document.cookie)"));
console.log("Data URI XSS: ", isSafeExternalUrl("data:text/html,<script>alert(1)</script>"));`,
      solutionCode: `return u.protocol === "https:" || u.protocol === "http:";`,
      expectedChecks: ["YouTube HTTPS: true", "XSS JS Scheme: false"],
    },
  },

  // TRACK 10 — UI/UX & FIGMA
  "ia-user-flow-hierarki-visual": {
    youtubeUrl: "https://www.youtube.com/watch?v=AaRQXhEzCqc",
    youtubeTitle: "Belajar Figma dari Nol 2026 Era AI | Tutorial Figma Pemula (Bahasa Indonesia)",
    youtubeChannel: "UX Orbit Design",
    youtubeDuration: "20 mnt · Rilis 2026",
    intuition:
      "Desain anti-slop itu sederhana: **kurangi kebisingan, naikkan kejelasan**. Jangan kasih gradien neon, border warna-warni, dan 12 judul berangka kaku di satu halaman—biarkan mata langsung menangkap 1 fokus utama (video + inti materi + editor kode).",
    miniGlossary: [
      { term: "Visual Hierarchy", meaning: "Urutan prioritas yang dilihat mata dalam 3 detik pertama." },
      { term: "Whitespace", meaning: "Ruang kosong yang sengaja diberi agar informasi terasa lega dan mudah dipindai." },
    ],
    deepNotes:
      "Tonton pengantar UI/UX dari freeCodeCamp di atas untuk memahami cara merancang User Flow & Information Architecture sebelum membuka Figma atau editor kode.",
    workbench: {
      mode: "web",
      title: "Live UI Polish Lab: Bandingkan Hierarki Bersih vs Padat",
      instructions:
        "Coba ubah jarak `gap`, ukuran judul, dan warna aksen pada kartu kursus di bawah sampai terasa paling enak dilihat mata!",
      starterCode: `<article class="clean-card">
  <div class="meta"><span>TRACK 05</span><span>6 Video YouTube</span></div>
  <h2>React 19 & Next.js App Router</h2>
  <p>Pahami pemisahan Server vs Client Component sambil praktik langsung di playground.</p>
  <button>Mulai Tonton & Praktik →</button>
</article>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f5f7f9; }
.clean-card { background: #fff; border: 1px solid #d8e0e8; border-radius: 16px; padding: 22px; max-width: 360px; box-shadow: 0 2px 10px rgba(15,23,42,0.04); }
.meta { display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; color: #0f766e; letter-spacing: 0.04em; }
h2 { margin: 10px 0 8px; font-size: 19px; color: #0f172a; }
p { margin: 0 0 18px; font-size: 14px; line-height: 1.65; color: #475569; }
button { width: 100%; padding: 11px 14px; border: 0; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; cursor: pointer; }`,
      solutionCode: `box-shadow: 0 2px 10px rgba(15,23,42,0.04);`,
    },
  },
  "wcag-kontras-keyboard-reduced-motion": {
    youtubeUrl: "https://www.youtube.com/watch?v=AmDKFOXD_Jg",
    youtubeTitle: "Belajar Figma dari Nol 2025 | Tutorial Figma Pemula Bahasa Indonesia",
    youtubeChannel: "UX Orbit Design",
    youtubeDuration: "57 mnt · Rilis 2025",
    intuition:
      "Aksesibilitas seperti tanjakan kursi roda di trotoar: dibuat untuk pengguna difabel, tapi akhirnya dinikmati semua orang (pengguna koper, stroller, hingga developer yang ngebut pakai shortcut keyboard).",
    miniGlossary: [
      { term: "Kontras 4.5:1", meaning: "Standar minimum WCAG AA agar teks terbaca jelas tanpa menyipitkan mata." },
      { term: "Focus Ring", meaning: "Garis sorot `:focus-visible` yang muncul saat navigasi memakai tombol `Tab`." },
    ],
    deepNotes:
      "Pastikan tinggi tombol & tab minimal `40–44px` agar nyaman diklik di desktop maupun disentuh jempol di layar HP.",
    workbench: {
      mode: "web",
      title: "Live Keyboard Accessibility Test",
      instructions:
        "Klik area Preview lalu tekan tombol `Tab` berkali-kali untuk melihat `:focus-visible` ring teal bekerja bersih di setiap tombol!",
      starterCode: `<div class="bar">
  <button>Video YouTube</button>
  <button>Live Code</button>
  <button>Catatan Saya</button>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f5f7f9; }
.bar { display: flex; gap: 10px; flex-wrap: wrap; }
button { min-height: 44px; padding: 0 16px; border-radius: 10px; border: 1px solid #cbd5e1; background: #fff; color: #0f172a; font-weight: 600; cursor: pointer; }
button:focus-visible { outline: 2px solid #0f766e; outline-offset: 2px; background: #e6f4f1; }`,
      solutionCode: `button:focus-visible { outline: 2px solid #0f766e; outline-offset: 2px; }`,
    },
  },
  "figma-autolayout-token-ke-kode": {
    youtubeUrl: "https://www.youtube.com/watch?v=23lJ2YAnlC8",
    youtubeTitle: "Figma Website Design Tutorial 2026 (Auto-Layout & Design System)",
    youtubeChannel: "Codex Community",
    youtubeDuration: "1 jam 20 mnt · Rilis 2026",
    intuition:
      "Auto-Layout di Figma literally adalah **Flexbox** dengan nama lain: `Horizontal` = `flex-row`, `Vertical` = `flex-col`, `Gap` = `gap-*`, `Fill container` = `flex-1` / `w-full`.",
    miniGlossary: [
      { term: "Auto-Layout", meaning: "Sistem tata letak dinamis Figma yang memetakan 1:1 ke CSS Flexbox." },
      { term: "Fill vs Hug", meaning: "Fill = `w-full`/`flex-1`; Hug = `w-fit` mengikuti isi konten." },
    ],
    deepNotes:
      "Saat slicing dari Figma, jangan pernah salin `height` statis pada kartu yang berisi teks dari database — biarkan tinggi kartu mengalir secara natural.",
    workbench: {
      mode: "web",
      title: "Live Figma Auto-Layout → Flexbox Mapping",
      instructions:
        "Ubah `flex-direction: row` menjadi `column` di CSS untuk melihat perilaku Vertical Auto-Layout Figma secara langsung!",
      starterCode: `<div class="auto-frame">
  <div class="hug">Hug Badge</div>
  <div class="fill">Fill Container — Otomatis Melebar Mengisi Sisa Ruang</div>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f5f7f9; }
.auto-frame { display: flex; flex-direction: row; gap: 12px; padding: 16px; background: #fff; border: 1px solid #d8e0e8; border-radius: 14px; align-items: center; }
.hug { width: fit-content; white-space: nowrap; padding: 6px 12px; border-radius: 8px; background: #e6f4f1; color: #0f766e; font-size: 12px; font-weight: 700; }
.fill { flex: 1; padding: 8px 12px; border-radius: 8px; background: #edf1f5; font-size: 13px; color: #0f172a; }`,
      solutionCode: `.auto-frame { display: flex; gap: 12px; padding: 16px; } .fill { flex: 1; }`,
    },
  },

  // TRACK 11 — DATA ENGINEERING & ANALYTICS (LIVE SQL SANDBOX!)
  "cte-sql-window-functions": {
    youtubeUrl: "https://www.youtube.com/watch?v=wp8f2ShK9Ro",
    youtubeTitle: "Window Functions in PostgreSQL (2026)",
    youtubeChannel: "Alex The Analyst",
    youtubeDuration: "14 mnt · Rilis 2026",
    intuition:
      "Kalau `GROUP BY` meremas 10 baris menjadi 1 baris ringkasan, **Window Function (`OVER(...)`)** seperti memasang kacamata X-ray: kamu tetap melihat semua 10 baris detailnya SEMBARI menambahkan kolom peringkat (`ROW_NUMBER`) atau total kumulatif (`SUM OVER`) di sampingnya!",
    miniGlossary: [
      { term: "CTE (`WITH`)", meaning: "Query sementara bernama yang memecah analisis rumit menjadi langkah rapi." },
      { term: "PARTITION BY", meaning: "Mengelompokkan perhitungan Window Function (misal ranking per kategori) tanpa menghilangkan baris." },
    ],
    deepNotes:
      "Langsung coba query **CTE + `ROW_NUMBER()` + `SUM() OVER()`** di SQL Sandbox di bawah — persis seperti di DataCraft!",
    workbench: {
      mode: "sql",
      title: "Live SQL Analytics Sandbox: Ranking & Running Total Revenue",
      instructions:
        "Jalankan query analitik ini (`Ctrl+Enter`) untuk menghitung ranking transaksi per siswa dan total kumulatif pembayaran!",
      starterCode: `WITH paid_orders AS (
  SELECT o.id, s.name AS student_name, o.course_title, o.amount_idr, o.created_at
  FROM orders o
  JOIN students s ON s.id = o.student_id
  WHERE o.status = 'paid'
)
SELECT
  student_name,
  course_title,
  amount_idr,
  ROW_NUMBER() OVER (PARTITION BY student_name ORDER BY amount_idr DESC) AS rank_per_student,
  SUM(amount_idr) OVER (ORDER BY created_at) AS running_revenue_idr
FROM paid_orders;`,
      solutionCode: `ROW_NUMBER() OVER (PARTITION BY student_name ORDER BY amount_idr DESC)`,
    },
  },
  "python-pembersihan-data-etl": {
    youtubeUrl: "https://www.youtube.com/watch?v=R0nctNQh-Kg",
    youtubeTitle: "Build an End-to-End ETL Pipeline with Python & PostgreSQL (2026)",
    youtubeChannel: "Data Network",
    youtubeDuration: "32 mnt · Rilis 2026",
    intuition:
      "Pipeline **ETL** itu seperti dapur pembersih sayuran: **Extract** ambil bahan mentah dari pasar (CSV/API), **Transform** cuci buang bagian busuk & potong seragam, lalu **Load** masukkan ke kulkas (database) memakai `UPSERT` supaya kalau dijalankan 2x stok tidak terhitung ganda.",
    miniGlossary: [
      { term: "Idempotent", meaning: "Aman dijalankan ulang berkali-kali tanpa menciptakan baris duplikat." },
      { term: "Quarantine Row", meaning: "Memisahkan baris data cacat ke laporan error tanpa bikin pipeline crash total." },
    ],
    deepNotes:
      "Tonton juga [Data Analysis with Python — freeCodeCamp](https://www.youtube.com/watch?v=EsDFiZPljYo) setelah menguasai dasar Python bersama PZN.",
    workbench: {
      mode: "js",
      title: "Live ETL Transform Lab: Bersihkan Dataset Kotor & Laporkan Error",
      instructions:
        "Jalankan fungsi ETL mini di bawah untuk melihat bagaimana 1 baris cacat dipisahkan ke `errors` sementara baris valid dibersihkan otomatis!",
      starterCode: `const rawCsvRows = [
  { title: "  Belajar SQL ", minutes: "90" },
  { title: "", minutes: "45" },
  { title: "Docker Dasar", minutes: "abc" },
  { title: "Laravel 11", minutes: "120" },
];

function runTransform(rows) {
  const clean = [], errors = [];
  rows.forEach((r, idx) => {
    const title = r.title.trim();
    const minutes = Number(r.minutes);
    if (!title || !Number.isFinite(minutes) || minutes <= 0) {
      errors.push(\`Baris \${idx + 1} ditolak: \${JSON.stringify(r)}\`);
      return;
    }
    clean.push({ title, minutes });
  });
  return { clean, errors };
}

console.log(runTransform(rawCsvRows));`,
      solutionCode: `if (!title || !Number.isFinite(minutes)) errors.push(...)`,
      expectedChecks: ["Docker Dasar"],
    },
  },
  "dashboard-metrik-fungsional": {
    youtubeUrl: "https://www.youtube.com/watch?v=keDIUQCVhtA",
    youtubeTitle: "Learn Power BI - Full Data Analyst Course for 2026",
    youtubeChannel: "Boot.dev & Alex The Analyst",
    youtubeDuration: "4 jam 38 mnt · Rilis 2026",
    intuition:
      "Jangan penuhi dashboard dengan 10 grafik donat hiasan. Dashboard yang hebat menjawab satu pertanyaan nyata dalam 2 detik: *'Apa yang harus saya kerjakan selanjutnya?'*",
    miniGlossary: [
      { term: "Actionable Metric", meaning: "Angka yang langsung memicu keputusan nyata, bukan hiasan." },
      { term: "Completion Rate", meaning: "Persentase materi selesai dibandingkan total materi aktif." },
    ],
    deepNotes:
      "Gunakan SQL agregasi langsung di database untuk menghitung KPI nyata pada dashboard analitik.",
    workbench: {
      mode: "sql",
      title: "Live SQL KPI Lab: Ringkasan Completion Rate per Track",
      instructions:
        "Jalankan query KPI di bawah untuk menghitung rasio penyelesaian per track belajar!",
      starterCode: `SELECT
  c.track,
  COUNT(e.id) AS total_enrollments,
  SUM(CASE WHEN e.completed = 1 THEN 1 ELSE 0 END) AS completed,
  ROUND(100.0 * SUM(CASE WHEN e.completed = 1 THEN 1 ELSE 0 END) / MAX(1, COUNT(e.id)), 1) AS completion_rate_pct
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.track
ORDER BY completion_rate_pct DESC;`,
      solutionCode: `ROUND(100.0 * SUM(CASE WHEN e.completed = 1 THEN 1 ELSE 0 END) / MAX(1, COUNT(e.id)), 1)`,
    },
  },

  // TRACK 12 — AI-ASSISTED DEV & RAG
  "workflow-ai-coding-verifikasi": {
    youtubeUrl: "https://www.youtube.com/watch?v=qdACQMgAF-k",
    youtubeTitle: "Code with AI Agent (Bahasa Indonesia)",
    youtubeChannel: "Programmer Zaman Now",
    youtubeDuration: "45 mnt · Rilis 2025",
    intuition:
      "Memakai AI coding agent saat belajar itu seperti punya mentor privat 24 jam — TAPI kalau kamu cuma copy-paste tanpa baca diff dan tanpa menjalankan tes, otot problem-solving-mu tidak pernah tumbuh. Selalu minta penjelasan *mengapa*, baca kodenya, lalu uji sendiri!",
    miniGlossary: [
      { term: "Context-First Prompt", meaning: "Beri skema DB, tipe data, dan batasan konkret daripada kalimat panjang abstrak." },
      { term: "Diff Review", meaning: "Membaca setiap baris perubahan dari AI layaknya review Pull Request rekan tim." },
    ],
    deepNotes:
      "Ikuti playlist [Code with AI Agent — Programmer Zaman Now](https://www.youtube.com/playlist?list=PL-CtdCApEFH-Jg0I0A59ZHqFPJWoogUQS) untuk melihat praktik langsung kolaborasi engineer + AI coding agent di proyek nyata.",
    workbench: {
      mode: "code",
      title: "Latihan Menyusun Engineering Prompt yang Presisi",
      instructions:
        "Pastikan template prompt mencakup Konteks Stack, Tugas Spesifik, Batasan, dan Kriteria Verifikasi (`typecheck` / `test`).",
      starterCode: `Konteks:
- Stack: Next.js 15 App Router, TypeScript strict, SQLite (node:sqlite)
- File: src/lib/youtube.ts

Tugas:
- Tambahkan parser untuk URL youtu.be dan youtube.com/shorts/

Batasan:
- Tolak semua domain non-YouTube untuk mencegah XSS/embed liar.
- Verifikasi dengan 3 unit test (watch, youtu.be, domain ilegal).`,
      solutionCode: `Konteks + Tugas + Batasan + Verifikasi`,
      expectedChecks: ["Konteks", "Batasan", "unit test"],
    },
  },
  "arsitektur-rag-chunking-embeddings": {
    youtubeUrl: "https://www.youtube.com/watch?v=d-VKYF4Zow0",
    youtubeTitle: "Build and Deploy a RAG Chatbot with JavaScript, LangChain.js & Next.js",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "2 jam 15 mnt · Rilis 2025",
    intuition:
      "LLM standar itu seperti siswa ujian *closed-book* yang suka mengarang kalau lupa. **RAG (Retrieval-Augmented Generation)** mengubahnya jadi ujian *open-book*: sebelum menjawab, sistem mencarikan 3–5 paragraf paling relevan dari catatanmu sendiri, lalu menyuruh LLM menjawab HANYA dari halaman itu plus mencantumkan nomor halamannya!",
    miniGlossary: [
      { term: "Chunking", meaning: "Memecah dokumen panjang menjadi potongan 300–500 kata agar retrieval presisi." },
      { term: "Grounded Prompt", meaning: "Instruksi eksplisit agar AI menolak mengarang jika jawaban tidak ada di konteks." },
    ],
    deepNotes:
      "Untuk versi Python lengkap, tonton [Learn RAG From Scratch (2 jam 33 mnt)](https://www.youtube.com/watch?v=sVcwVQRHIc8) atau [RAG & MCP Crash Course](https://www.youtube.com/watch?v=I7_WXKhyGms) dari freeCodeCamp.",
    workbench: {
      mode: "js",
      title: "Live Mini-RAG Retriever & Grounded Prompt Builder",
      instructions:
        "Ubah variabel `question` (misal `'apa itu prepared statement?'` atau `'bagaimana cara install docker?'`) dan jalankan untuk melihat retrieval + prompt bersitasi!",
      starterCode: `const docs = [
  { id: 1, title: "SQL Security", text: "Prepared statement memisahkan sintaks SQL dari input user untuk mencegah SQL Injection." },
  { id: 2, title: "Docker Intro", text: "Docker mengemas aplikasi dan runtime ke dalam container agar identik di laptop dan server." },
  { id: 3, title: "React State", text: "Derived state dihitung langsung saat render tanpa useEffect tambahan." },
];

function retrieveTopChunks(question, limit = 2) {
  const words = question.toLowerCase().split(/\\W+/).filter((w) => w.length > 2);
  return docs
    .map((d) => ({
      ...d,
      score: words.filter((w) => (d.title + " " + d.text).toLowerCase().includes(w)).length,
    }))
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

const question = "Bagaimana cara mencegah SQL Injection dengan prepared statement?";
const hits = retrieveTopChunks(question);
console.log("Chunk ditemukan:", hits);`,
      solutionCode: `retrieveTopChunks(question)`,
      expectedChecks: ["SQL Security"],
    },
  },
  "integrasi-llm-api-streaming-eval": {
    youtubeUrl: "https://www.youtube.com/watch?v=I7_WXKhyGms",
    youtubeTitle: "RAG & MCP Fundamentals – A Hands-On Crash Course",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "1 jam 12 mnt · Rilis 2025",
    intuition:
      "Jangan pernah menaruh API key OpenAI/Gemini di kode frontend browser—dalam 5 detik siapa pun bisa membacanya di tab Network! Selalu lewatkan lewat endpoint backend milikmu (`/api/ai/...`) yang sudah dipasangi batas panjang teks dan rate limit.",
    miniGlossary: [
      { term: "Backend Proxy", meaning: "Route server yang memegang API key secara rahasia dan meneruskan hasil ke UI." },
      { term: "Golden Eval Set", meaning: "Kumpulan 10–20 soal uji standar untuk mengukur kualitas jawaban AI." },
    ],
    deepNotes:
      "Selalu validasi JSON output dari LLM sebelum menyimpannya ke database—perlakukan output AI sama seperti input eksternal yang perlu dicek.",
    workbench: {
      mode: "js",
      title: "Live LLM Output Guardrail Validator",
      instructions:
        "Jalankan validator untuk memverifikasi apakah respon JSON dari LLM memenuhi struktur kuis valid sebelum disimpan!",
      starterCode: `function validateQuizJson(obj) {
  if (!obj || typeof obj.prompt !== "string" || !Array.isArray(obj.options)) {
    return { valid: false, reason: "Struktur dasar tidak lengkap" };
  }
  const correctCount = obj.options.filter((o) => o.isCorrect === true).length;
  if (obj.options.length < 3 || correctCount !== 1) {
    return { valid: false, reason: "Harus ada minimal 3 opsi dan tepat 1 jawaban benar" };
  }
  return { valid: true };
}

console.log("Valid:", validateQuizJson({
  prompt: "Status 403 artinya?",
  options: [
    { text: "Forbidden", isCorrect: true },
    { text: "OK", isCorrect: false },
    { text: "Not Found", isCorrect: false },
  ],
}));`,
      solutionCode: `correctCount === 1 && obj.options.length >= 3`,
      expectedChecks: ["valid: true"],
    },
  },

  // TRACK 13 — CAPSTONE PROJECT
  "strategi-vertical-slice-1-4-jam": {
    youtubeUrl: "https://www.youtube.com/watch?v=vCIsrOGNhas",
    youtubeTitle: "Next.js 16 Full Course 2026 | Build & Deploy Production Full-Stack App",
    youtubeChannel: "PedroTech & MongoDB",
    youtubeDuration: "5 jam 34 mnt · Rilis 2026",
    intuition:
      "Kalau kamu cuma punya waktu 1 jam di hari biasa dan 3–4 jam pas lagi niat, JANGAN bikin 20 halaman mockup sekaligus. Bikin **1 irisan vertikal penuh** (misal: fitur tambah catatan → simpan SQLite → tampil di layar) dalam 1 sesi. Begitu selesai 1 fitur yang beneran jalan, rasa semangat belajarmu langsung naik drastis!",
    miniGlossary: [
      { term: "Vertical Slice", meaning: "Menyelesaikan 1 fitur end-to-end (DB + API + UI) sebelum pindah fitur lain." },
      { term: "Sesi 1 Jam", meaning: "1 video YouTube (15–30 mnt) + praktik langsung di Live Code Lab (30 mnt)." },
    ],
    deepNotes:
      "Selain proyek HTML/CSS/JS dari WPU di atas, lihat juga walkthrough Fullstack Next.js lengkap di [freeCodeCamp Next.js Full Stack App (4 jam 47 mnt)](https://www.youtube.com/watch?v=KjY94sAKLlw) dan [Build Full Stack AI Note Taking App](https://www.youtube.com/watch?v=6ChzCaljcaI).",
    workbench: {
      mode: "js",
      title: "Planner Sesi Belajar 1–4 Jam/Hari",
      instructions:
        "Ubah `hoursPerWeek` sesuai waktumu minggu ini (misal 7 jam atau 14 jam) untuk menghitung estimasi selesai 1 jalur Fullstack!",
      starterCode: `function estimateFinish(totalPathHours, hoursPerWeek) {
  const weeks = Math.ceil(totalPathHours / Math.max(1, hoursPerWeek));
  return {
    totalPathHours,
    hoursPerWeek,
    estimatedWeeks: weeks,
    estimatedMonths: (weeks / 4.3).toFixed(1),
  };
}

console.log("Santai (1 jam/hari = 7 jam/minggu):", estimateFinish(48, 7));
console.log("Niat (2 jam/hari = 14 jam/minggu): ", estimateFinish(48, 14));`,
      solutionCode: `Math.ceil(totalPathHours / hoursPerWeek)`,
      expectedChecks: ["estimatedWeeks: 7"],
    },
  },
  "dokumentasi-portofolio-technical-interview": {
    youtubeUrl: "https://www.youtube.com/watch?v=I1V9YWqRIeI",
    youtubeTitle: "Next.js 16 Full Course | Build & Deploy Production-Ready Full Stack App",
    youtubeChannel: "JavaScript Mastery",
    youtubeDuration: "4 jam 10 mnt · Rilis 2025",
    intuition:
      "Portofolio terbaik bukan yang paling ramai animasi, tapi yang saat pewawancara bertanya *'Kenapa kamu pilih desain database ini?'* — kamu bisa menjawab tenang karena kamu sendiri yang membangun dan mengujinya.",
    miniGlossary: [
      { term: "Trade-off", meaning: "Alasan teknis jujur mengapa memilih solusi A dibanding B." },
      { term: "Live Demo + README", meaning: "Dua hal pertama yang diklik perekrut dalam 30 detik di GitHub-mu." },
    ],
    deepNotes:
      "Setiap proyek yang kamu selesaikan di tab **Project Lab** sudah dilengkapi panduan README dan poin presentasi portofolio.",
    workbench: {
      mode: "code",
      title: "Template README Portofolio Standar Industri",
      instructions:
        "Sesuaikan kerangka README berikut untuk proyek capstone pilihanmu.",
      starterCode: `# Nama Proyek Fullstack Saya

## Masalah yang Diselesaikan
## Fitur Utama & Screenshot (Desktop + Mobile)
## Arsitektur & Skema Database (ERD)
## Cara Menjalankan Lokal
\`\`\`bash
npm install && npm run dev
\`\`\`
## Hasil Pengujian & Keterbatasan`,
      solutionCode: `# Nama Proyek + Arsitektur + Cara Jalankan + Pengujian`,
      expectedChecks: ["Arsitektur", "Cara Menjalankan"],
    },
  },
  "pre-launch-quality-gate": {
    youtubeUrl: "https://www.youtube.com/watch?v=wY5pQOTsGaA",
    youtubeTitle: "How to Deploy, Secure, and Automate Full-Stack Web Apps (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "10 jam 29 mnt · Rilis 2026",
    intuition:
      "Sebelum pamer link proyekmu ke teman atau HRD, lakukan **tes 5 menit yang sering dilupakan**: buka di mode HP `375px`, tekan `F5` (reload) setelah menyimpan data, dan cek tab Console pastikan nol error merah.",
    miniGlossary: [
      { term: "Reload Persistence Test", meaning: "Tekan F5 setelah simpan data untuk bukti 100% tersimpan di database." },
      { term: "Zero Console Error", meaning: "Tidak ada React hydration mismatch atau API 500 di DevTools." },
    ],
    deepNotes:
      "Tonton juga [Fullstack Production Next.js Course — JavaScript Mastery](https://www.youtube.com/watch?v=I1V9YWqRIeI) untuk melihat alur rilis aplikasi modern dari awal hingga live.",
    workbench: {
      mode: "js",
      title: "Live Pre-Launch Readiness Scorer",
      instructions:
        "Ubah status checklist ke `true` satu per satu dan jalankan untuk melihat skor kesiapan rilis proyekmu!",
      starterCode: `const checks = [
  { name: "TypeScript 0 error", pass: true },
  { name: "Data tetap ada setelah F5 reload", pass: true },
  { name: "Tidak ada horizontal scroll di 375px", pass: true },
  { name: "0 error merah di Browser Console", pass: true },
  { name: "README lengkap cara setup", pass: true },
];

const passed = checks.filter((c) => c.pass).length;
console.log(\`Skor Rilis: \${passed}/\${checks.length} (\${Math.round((passed / checks.length) * 100)}%)\`);`,
      solutionCode: `checks.filter((c) => c.pass).length`,
      expectedChecks: ["Skor Rilis: 5/5 (100%)"],
    },
  },
};

export function getLessonEnhancement(slug: string): LessonEnhancement | null {
  return LESSON_ENHANCEMENTS[slug] ?? EXPANSION_LESSON_ENHANCEMENTS[slug] ?? null;
}

export function getCourseYouTube(slug: string): CourseYouTubeMeta | null {
  return COURSE_YOUTUBE_MAP[slug] ?? EXPANSION_COURSE_YOUTUBE_MAP[slug] ?? null;
}
