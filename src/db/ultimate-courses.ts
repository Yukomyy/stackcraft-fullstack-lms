export type UltimateItemKind = "full_course" | "playlist";

export interface UltimateCourseItem {
  id: string;
  title: string;
  channel: string;
  url: string;
  embedUrl?: string;
  kind: UltimateItemKind;
  durationOrCount: string;
  year?: string;
  fromUserPlaylist?: boolean;
  userPlaylistLabel?: string;
  summary: string;
  topics: string[];
  extraLinks?: Array<{ label: string; url: string }>;
}

export interface UltimateSegment {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  pdfNodes: string[];
  checkpoints: string[];
  items: UltimateCourseItem[];
}

export const ULTIMATE_SEGMENTS: UltimateSegment[] = [
  {
    id: "mega-fullstack",
    badge: "Segmen 0 · Overview",
    title: "All-in-One Full Stack Mega Courses",
    subtitle:
      "Kumpulan kursus maraton lengkap end-to-end dari playlist pribadi kamu & freeCodeCamp buat dapat peta besar sebelum atau sambil jalan per segmen.",
    pdfNodes: ["Full Stack Path", "Frontend", "Backend", "DevOps"],
    checkpoints: ["Gambaran Utuh Full Stack"],
    items: [
      {
        id: "huxn-fullstack-playlist",
        title: "Full Stack Web Development Complete Course (21 Pelajaran)",
        channel: "HuXn WebDev",
        url: "https://www.youtube.com/playlist?list=PLSDeUiTMfxW6VChKWb26Z_mPR4f6fAmMV",
        kind: "playlist",
        durationOrCount: "21 Full Courses",
        year: "2024–2025",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Tersimpan Kamu",
        summary:
          "Satu playlist raksasa berisi full course HTML/CSS 15 jam, Tailwind, JS, DSA, TypeScript, React 19 50+ jam, MySQL, hingga Node.js Bootcamp.",
        topics: ["HTML/CSS", "JavaScript", "TypeScript", "React 19", "Node.js", "MySQL"],
      },
      {
        id: "fcc-fullstack-47h",
        title: "Become a Fullstack Developer from Scratch (47 Jam)",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=LzMnsfqjzkA",
        embedUrl: "https://www.youtube-nocookie.com/embed/LzMnsfqjzkA?rel=0",
        kind: "full_course",
        durationOrCount: "47 jam 29 mnt",
        year: "2025",
        fromUserPlaylist: true,
        userPlaylistLabel: "Dari Playlist: Full stack dev",
        summary:
          "Satu video maraton penuh dari nol sampai deploy aplikasi web fullstack modern dengan proyek nyata bertahap.",
        topics: ["Full Stack", "End-to-End", "Beginner to Pro"],
      },
      {
        id: "user-playlist-fullstack-dev",
        title: "Playlist Pribadi: Full stack dev (Web + Web3/Solana 2026)",
        channel: "Playlist Pribadi Kamu",
        url: "https://www.youtube.com/playlist?list=PLL2dMNF5fWxM",
        kind: "playlist",
        durationOrCount: "4 Mega Videos",
        year: "2025–2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Pribadi Kamu",
        summary:
          "Koleksi kursus raksasa pilihanmu: freeCodeCamp 47 jam, React 19 Monster Class 50+ jam, Solana Developer Bootcamp 2026, dan Solidity Web3 32 jam.",
        topics: ["Full Stack", "React 19", "Solana 2026", "Web3"],
        extraLinks: [
          { label: "Solana Bootcamp 2026", url: "https://www.youtube.com/watch?v=2pcm7ICRJKU" },
          { label: "Web3 & Solidity 32 Jam", url: "https://www.youtube.com/watch?v=gyMwXuJrbJQ" },
        ],
      },
      {
        id: "intellipaat-fullstack-2025",
        title: "Full Stack Web Development Full Course (12 Jam)",
        channel: "Intellipaat",
        url: "https://www.youtube.com/watch?v=F4zr1aMevB4",
        embedUrl: "https://www.youtube-nocookie.com/embed/F4zr1aMevB4?rel=0",
        kind: "full_course",
        durationOrCount: "11 jam 49 mnt",
        year: "2025",
        summary:
          "Alternatif ringkas 12 jam yang mencakup alur lengkap frontend, backend API, dan database dalam satu sesi panjang.",
        topics: ["HTML/CSS/JS", "Backend", "Database"],
      },
    ],
  },
  {
    id: "frontend-core",
    badge: "Segmen 1 · Roadmap PDF",
    title: "Frontend Core: HTML, CSS & JavaScript",
    subtitle:
      "Fondasi halaman web statis dan interaktivitas browser — persis di baris pertama roadmap.sh Full Stack.",
    pdfNodes: ["HTML", "CSS", "JavaScript"],
    checkpoints: ["Checkpoint — Static Webpages", "Checkpoint — Interactivity"],
    items: [
      {
        id: "huxn-html-css-15h",
        title: "Mastering HTML & CSS: Build 15 Professional Projects (15 Jam)",
        channel: "HuXn WebDev",
        url: "https://www.youtube.com/watch?v=bWACo_pvKxg",
        embedUrl: "https://www.youtube-nocookie.com/embed/bWACo_pvKxg?rel=0",
        kind: "full_course",
        durationOrCount: "15 jam",
        fromUserPlaylist: true,
        userPlaylistLabel: "Dari Playlist: Full Stack HuXn",
        summary:
          "Langsung latihan bangun 15 proyek nyata HTML & CSS supaya tangan terbiasa bikin layout bersih tanpa kaku.",
        topics: ["HTML", "CSS", "15 Projects"],
      },
      {
        id: "coder-coder-html-2026",
        title: "HTML Full Course for Beginners (2026)",
        channel: "Coder Coder",
        url: "https://www.youtube.com/watch?v=lhiYp0xya4A",
        embedUrl: "https://www.youtube-nocookie.com/embed/lhiYp0xya4A?rel=0",
        kind: "full_course",
        durationOrCount: "2 jam 5 mnt",
        year: "2026",
        summary:
          "Full course HTML5 semantik rilisan 2026 dengan penjelasan sangat rapi untuk fondasi struktur web.",
        topics: ["HTML5", "Semantic Web"],
      },
      {
        id: "fcc-flexbox-2025",
        title: "Learn CSS Flexbox in 2 Hours + CSS Grid & Subgrid",
        channel: "freeCodeCamp.org & Coding2GO",
        url: "https://www.youtube.com/watch?v=nbsz6muQRT4",
        embedUrl: "https://www.youtube-nocookie.com/embed/nbsz6muQRT4?rel=0",
        kind: "full_course",
        durationOrCount: "2 jam 14 mnt",
        year: "2025",
        summary:
          "Kuasai layout CSS modern Flexbox, CSS Grid, hingga Subgrid & Container Queries 2026.",
        topics: ["Flexbox", "CSS Grid", "Subgrid"],
        extraLinks: [
          { label: "CSS Grid Course (2025)", url: "https://www.youtube.com/watch?v=JYfiaSKeYhE" },
          { label: "Subgrid & Container Queries (2026)", url: "https://www.youtube.com/watch?v=mms3ctyl-hc" },
        ],
      },
      {
        id: "huxn-js-zero-fullstack",
        title: "From Zero to Full Stack: Master JavaScript & Dynamic Web Apps",
        channel: "HuXn WebDev",
        url: "https://www.youtube.com/watch?v=H3XIJYEPdus",
        embedUrl: "https://www.youtube-nocookie.com/embed/H3XIJYEPdus?rel=0",
        kind: "full_course",
        durationOrCount: "Full Course",
        fromUserPlaylist: true,
        userPlaylistLabel: "Dari Playlist: Full Stack HuXn",
        summary:
          "Kursus penuh JavaScript dari sintaks dasar, manipulasi DOM, async/await, hingga aplikasi web interaktif.",
        topics: ["JavaScript", "DOM", "Async"],
        extraLinks: [
          { label: "JS DSA Complete Course (HuXn)", url: "https://www.youtube.com/watch?v=wBtPGnVnA9g" },
          { label: "JS Event Loop & Async 2026 (freeCodeCamp)", url: "https://www.youtube.com/watch?v=jzOy07fw2vY" },
        ],
      },
    ],
  },
  {
    id: "npm-git-github",
    badge: "Segmen 2 · Roadmap PDF",
    title: "Package Manager & Version Control: npm, Git & GitHub",
    subtitle:
      "Kelola library eksternal lewat npm, kolaborasi kode dengan Git/GitHub, serta setup tools kerja developer.",
    pdfNodes: ["npm", "Git", "GitHub"],
    checkpoints: ["Checkpoint — External Packages", "Checkpoint — Collaborative Work"],
    items: [
      {
        id: "dave-gray-npm",
        title: "NPM Node Package Manager Full Crash Course",
        channel: "Dave Gray",
        url: "https://www.youtube.com/watch?v=oGO_-DWTmKA",
        embedUrl: "https://www.youtube-nocookie.com/embed/oGO_-DWTmKA?rel=0",
        kind: "full_course",
        durationOrCount: "23 mnt",
        summary:
          "Pahami package.json, devDependencies, semantic versioning, scripts, dan cara pasang paket eksternal dengan benar.",
        topics: ["npm", "package.json", "CLI"],
      },
      {
        id: "fcc-git-github-2026",
        title: "Git & GitHub Crash Course for Beginners [2026]",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=mAFoROnOfHs",
        embedUrl: "https://www.youtube-nocookie.com/embed/mAFoROnOfHs?rel=0",
        kind: "full_course",
        durationOrCount: "1 jam 21 mnt",
        year: "2025/2026",
        summary:
          "Alur kerja Git lengkap: init, staging, commit, branching, merge conflict, pull request, dan kolaborasi tim di GitHub.",
        topics: ["Git", "GitHub", "Pull Requests"],
      },
      {
        id: "user-playlist-github-tools",
        title: "Playlist Pribadi: github, vs code, tools buat koding",
        channel: "Playlist Pribadi Kamu · WPU",
        url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_7KRYXItteJfrK26n-RUe_g",
        kind: "playlist",
        durationOrCount: "1 Video + Tips",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Pribadi Kamu",
        summary:
          "Merapikan profil GitHub agar terlihat profesional untuk portofolio dan rekrutmen developer.",
        topics: ["GitHub Profile", "VS Code", "Portfolio"],
        extraLinks: [
          { label: "Level Up Your GitHub Profile (WPU)", url: "https://www.youtube.com/watch?v=Z_Q9kzPUhVg" },
        ],
      },
      {
        id: "user-playlist-coding",
        title: "Playlist Pribadi: coding (Strategi Belajar & Fundamental)",
        channel: "Playlist Pribadi Kamu",
        url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_7HrjAnaHDfvEfuMWqbmM3U",
        kind: "playlist",
        durationOrCount: "11 Video",
        year: "2025–2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Pribadi Kamu",
        summary:
          "Kumpulan video strategi belajar coding dari 0 di 2026, mindset CS, tips mahasiswa IT dari Sandhika Galih, hingga dasar Python & C#.",
        topics: ["Mindset Coding", "Career Advice", "Python"],
      },
    ],
  },
  {
    id: "modern-frontend",
    badge: "Segmen 3 · Roadmap PDF",
    title: "Modern Frontend: Tailwind CSS, React 19, TypeScript & Next.js",
    subtitle:
      "Bangun aplikasi frontend modern siap produksi dengan styling utility-first, komponen React 19, dan App Router.",
    pdfNodes: ["Tailwind CSS", "React"],
    checkpoints: ["Checkpoint — Frontend Apps"],
    items: [
      {
        id: "huxn-react19-50h",
        title: "50+ HOURS REACT.JS 19 MONSTER CLASS",
        channel: "HuXn WebDev",
        url: "https://www.youtube.com/watch?v=M9O5AjEFzKw",
        embedUrl: "https://www.youtube-nocookie.com/embed/M9O5AjEFzKw?rel=0",
        kind: "full_course",
        durationOrCount: "50+ jam",
        year: "2025",
        fromUserPlaylist: true,
        userPlaylistLabel: "Ada di 2 Playlist Kamu",
        summary:
          "Kursus super lengkap React 19 mulai dari komponen, hooks, state management, TypeScript, hingga puluhan mini-project.",
        topics: ["React 19", "Hooks", "Projects"],
      },
      {
        id: "jsm-react19-2h",
        title: "React JS 19 Full Course 2025 (2 Jam Ringkas)",
        channel: "JavaScript Mastery",
        url: "https://www.youtube.com/watch?v=dCLhUialKPQ",
        embedUrl: "https://www.youtube-nocookie.com/embed/dCLhUialKPQ?rel=0",
        kind: "full_course",
        durationOrCount: "2 jam 7 mnt",
        year: "2025",
        summary:
          "Pilihan cepat 2 jam kalau ingin langsung paham React 19 sambil bikin 1 aplikasi modern utuh.",
        topics: ["React 19", "Vite", "Fast Track"],
      },
      {
        id: "huxn-tailwind-projects",
        title: "Master Tailwind CSS By Building 3 Projects + Tailwind v4 (2026)",
        channel: "HuXn WebDev & JavaScript Mastery",
        url: "https://www.youtube.com/watch?v=WvBnTJK7Khk",
        embedUrl: "https://www.youtube-nocookie.com/embed/WvBnTJK7Khk?rel=0",
        kind: "full_course",
        durationOrCount: "Full Course",
        year: "2025–2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "Dari Playlist: Full Stack HuXn",
        summary:
          "Latihan 3 proyek Tailwind dari playlist kamu + tautan langsung ke versi Tailwind CSS v4 (2026) & WPU Tailwind 4.0.",
        topics: ["Tailwind CSS", "Tailwind v4", "Responsive UI"],
        extraLinks: [
          { label: "Tailwind CSS v4 Full Course 2026 (JS Mastery)", url: "https://www.youtube.com/watch?v=6biMWgD6_JY" },
          { label: "Tutorial Tailwind CSS 4.0 Indo (WPU)", url: "https://www.youtube.com/watch?v=VklI5-WvCCc" },
        ],
      },
      {
        id: "huxn-ts-bytegrad-nextjs",
        title: "TypeScript Pro (4 Jam) + Next.js Tutorial 2026 Full Course",
        channel: "HuXn WebDev & ByteGrad",
        url: "https://www.youtube.com/watch?v=zeCDuo74uzA",
        embedUrl: "https://www.youtube-nocookie.com/embed/zeCDuo74uzA?rel=0",
        kind: "full_course",
        durationOrCount: "4 jam",
        year: "2025–2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "Dari Playlist: Full Stack HuXn",
        summary:
          "Pendalaman TypeScript dari dasar sampai expert, dipasangkan dengan full course Next.js App Router 2026 (ByteGrad & PedroTech).",
        topics: ["TypeScript", "Next.js 15/16", "App Router"],
        extraLinks: [
          { label: "Next.js Tutorial 2026 (ByteGrad)", url: "https://www.youtube.com/watch?v=jZInNd6djz4" },
          { label: "Next.js 16 Full Course 2026 (PedroTech)", url: "https://www.youtube.com/watch?v=vCIsrOGNhas" },
        ],
      },
    ],
  },
  {
    id: "backend-database",
    badge: "Segmen 4 · Roadmap PDF",
    title: "Backend, Database & Caching: Node.js, PostgreSQL, REST API, JWT, Redis (+ PHP/Laravel)",
    subtitle:
      "Inti sisi server sesuai roadmap PDF — lengkap dengan koleksi SQL 30 jam & 4 playlist PHP dari akun kamu.",
    pdfNodes: ["Node.js", "PostgreSQL", "RESTful APIs", "JWT Auth", "Redis"],
    checkpoints: [
      "Checkpoint — CLI Apps",
      "Checkpoint — Simple CRUD Apps",
      "Checkpoint — Complete App",
    ],
    items: [
      {
        id: "huxn-nodejs-bootcamp",
        title: "The Complete Node.js Bootcamp: Beginner to Expert",
        channel: "HuXn WebDev",
        url: "https://www.youtube.com/watch?v=EsUL2bfKKLc",
        embedUrl: "https://www.youtube-nocookie.com/embed/EsUL2bfKKLc?rel=0",
        kind: "full_course",
        durationOrCount: "Full Bootcamp",
        fromUserPlaylist: true,
        userPlaylistLabel: "Dari Playlist: Full Stack HuXn",
        summary:
          "Dasar server-side JavaScript, modul Node.js, HTTP server, hingga backend workflow siap pakai.",
        topics: ["Node.js", "Backend", "CLI Apps"],
      },
      {
        id: "express-jwt-security-2025-2026",
        title: "Express.js REST API Full Course (2025) & Node Security JWT/Auth (2026)",
        channel: "GreatStack & Sangam Mukherjee",
        url: "https://www.youtube.com/watch?v=fBzm9zja2Y8",
        embedUrl: "https://www.youtube-nocookie.com/embed/fBzm9zja2Y8?rel=0",
        kind: "full_course",
        durationOrCount: "3 jam 57 mnt",
        year: "2025–2026",
        summary:
          "Bangun RESTful API lengkap dengan middleware & error handling, dilanjutkan proteksi produksi JWT, HttpOnly cookies, CSRF, dan CORS.",
        topics: ["RESTful APIs", "Express", "JWT Auth", "Security"],
        extraLinks: [
          { label: "Node Security 2026 (JWT/Cookies/CSRF)", url: "https://www.youtube.com/watch?v=-6PPHXdn3Ts" },
          { label: "Type-Safe Express+Prisma+Postgres 2026", url: "https://www.youtube.com/watch?v=1EQ9RD8NonE" },
        ],
      },
      {
        id: "baraa-sql-ultimate-30h",
        title: "SQL Ultimate Course (56 Pelajaran · 30 Hours Zero to Hero)",
        channel: "Data with Baraa",
        url: "https://www.youtube.com/playlist?list=PLNcg_FV9n7qZY_2eAtUzEUulNjTJREhQe",
        embedUrl: "https://www.youtube-nocookie.com/embed/SSKVgrwhzus?rel=0",
        kind: "playlist",
        durationOrCount: "56 Pelajaran · 30 Jam",
        year: "2025–2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Tersimpan Kamu",
        summary:
          "Salah satu kursus SQL visual terbaik (30 jam penuh): SELECT, DDL/DML, JOIN, Window Functions, hingga optimasi query.",
        topics: ["SQL", "Database", "Visual Explanation"],
        extraLinks: [
          { label: "Video 30 Jam Utuh (1 Video)", url: "https://www.youtube.com/watch?v=SSKVgrwhzus" },
          { label: "Playlist Pribadi: sql (4 Video)", url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_47uEMMVMq2Z6VFs1b0Ldgk" },
        ],
      },
      {
        id: "postgres-2026-mysql-huxn",
        title: "PostgreSQL Full Course 2026 (4 Jam) + MySQL Monster Course",
        channel: "Sangam Mukherjee & HuXn WebDev",
        url: "https://www.youtube.com/watch?v=oQRmL4ry5qw",
        embedUrl: "https://www.youtube-nocookie.com/embed/oQRmL4ry5qw?rel=0",
        kind: "full_course",
        durationOrCount: "4 jam 7 mnt",
        year: "2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "Termasuk MySQL Playlist Kamu",
        summary:
          "PostgreSQL lengkap (Foreign Keys, Joins, Indexing, Transactions) + alternatif MySQL 4 jam dari playlist kamu.",
        topics: ["PostgreSQL", "MySQL", "CRUD", "Indexing"],
        extraLinks: [
          { label: "MySQL 4-Hour Complete Course (HuXn)", url: "https://www.youtube.com/watch?v=h4R-nJbM_ac" },
          { label: "Relational DB Design 6 Jam 2026 (freeCodeCamp)", url: "https://www.youtube.com/watch?v=26ls5lNiijk" },
        ],
      },
      {
        id: "redis-full-2026",
        title: "Redis Full Course 2026 | Caching, Rate Limiting & Pub/Sub",
        channel: "Sangam Mukherjee & Programmer Zaman Now",
        url: "https://www.youtube.com/watch?v=hFNnNVawHhk",
        embedUrl: "https://www.youtube-nocookie.com/embed/hFNnNVawHhk?rel=0",
        kind: "full_course",
        durationOrCount: "2 jam 18 mnt",
        year: "2026",
        summary:
          "Percepat API & kurangi beban database menggunakan Redis caching, TTL, rate limiting, dan antrean pesan.",
        topics: ["Redis", "Caching", "Rate Limiting"],
        extraLinks: [
          { label: "Strategy Caching Redis Indo 2026 (PZN)", url: "https://www.youtube.com/watch?v=u7fpf66AGTE" },
        ],
      },
      {
        id: "user-php-laravel-bundle",
        title: "Koleksi Backend PHP & Laravel 12 (4 Playlist Pribadi Kamu)",
        channel: "Playlist Kamu · PZN, WPU, Kenapa Coding, Coders ID",
        url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_6MxvNU0yBWlCuied3e39y0",
        embedUrl: "https://www.youtube-nocookie.com/embed/bvTbiPm1Wws?rel=0",
        kind: "playlist",
        durationOrCount: "4 Playlist + Laravel 12",
        year: "2025",
        fromUserPlaylist: true,
        userPlaylistLabel: "4 Playlist PHP Kamu",
        summary:
          "Jalur backend alternatif PHP 8 & Laravel 12 lengkap dari seluruh playlist PHP yang sudah kamu simpan.",
        topics: ["PHP 8", "Laravel 12", "Docker + PHP"],
        extraLinks: [
          { label: "Laravel 12 Dasar 5.7 Jam (Kenapa Coding 2025)", url: "https://www.youtube.com/watch?v=bvTbiPm1Wws" },
          { label: "Tutorial PHP PZN (15 Pelajaran)", url: "https://www.youtube.com/playlist?list=PL-CtdCApEFH9EmZy4zYfW1ATIJ-qMXxGt" },
          { label: "PHP Pemula WPU (25 Pelajaran)", url: "https://www.youtube.com/playlist?list=PLFIM0718LjIUqXfmEIBE3-uzERZPh3vp6" },
          { label: "30 Hari Mahir PHP (Coders ID)", url: "https://www.youtube.com/playlist?list=PLUaeHJWMqbW-tn1tgOlpkptiA7QN0AZvX" },
        ],
      },
    ],
  },
  {
    id: "devops-aws-cloud",
    badge: "Segmen 5 · Roadmap PDF",
    title: "DevOps & Cloud Basics: Linux, Docker & AWS (EC2, VPC, S3, Route53, SES)",
    subtitle:
      "Masuk tahap 'DevOps starts here' di PDF roadmap: kuasai server Linux, container Docker, dan 5 layanan inti AWS.",
    pdfNodes: ["Linux Basics", "Basic AWS Services", "EC2", "VPC", "S3", "Route53", "SES"],
    checkpoints: ["Checkpoint — Deployment"],
    items: [
      {
        id: "linux-8h-2026",
        title: "Learn Linux on the Command Line (8-Hour Hands-On Course)",
        channel: "Mischa van den Burg",
        url: "https://www.youtube.com/watch?v=t8ImptcC0zk",
        embedUrl: "https://www.youtube-nocookie.com/embed/t8ImptcC0zk?rel=0",
        kind: "full_course",
        durationOrCount: "7 jam 36 mnt",
        year: "Nov 2026",
        summary:
          "Kursus hands-on Linux CLI dari nol: filesystem, permissions, systemd, networking, dan administrasi server produksi.",
        topics: ["Linux Basics", "SSH", "Server CLI"],
        extraLinks: [
          { label: "Setup VPS & SSH Indo 2025 (Kelas Terbuka)", url: "https://www.youtube.com/watch?v=K2sN3oyQcFg" },
        ],
      },
      {
        id: "aws-telusko-2026",
        title: "AWS Tutorial for Everyone in One Shot (EC2, VPC, S3, Route53, IAM)",
        channel: "Telusko",
        url: "https://www.youtube.com/watch?v=KmsfUenqK4w",
        embedUrl: "https://www.youtube-nocookie.com/embed/KmsfUenqK4w?rel=0",
        kind: "full_course",
        durationOrCount: "10 jam 16 mnt",
        year: "Jul 2026",
        summary:
          "Full course praktik langsung layanan inti AWS persis seperti kotak di PDF roadmap: EC2, VPC, S3, Route53, dan keamanan IAM.",
        topics: ["AWS", "EC2", "VPC", "S3", "Route53"],
      },
      {
        id: "aws-fcc-2026",
        title: "AWS Certified Cloud Practitioner Full Course 2026 (CLF-C02)",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=7HKot-brXFE",
        embedUrl: "https://www.youtube-nocookie.com/embed/7HKot-brXFE?rel=0",
        kind: "full_course",
        durationOrCount: "13 jam 46 mnt",
        year: "Mei 2026",
        summary:
          "Peta lengkap arsitektur cloud AWS termasuk jaringan VPC, penyimpanan S3, email/messaging (SES/SNS/SQS), dan billing cloud.",
        topics: ["AWS Cloud", "SES", "Architecture", "Deployment"],
      },
      {
        id: "docker-fcc-2026",
        title: "Learn Docker – Full DevOps Course for Deploying Containerized Apps",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=rjjES5IsPdg",
        embedUrl: "https://www.youtube-nocookie.com/embed/rjjES5IsPdg?rel=0",
        kind: "full_course",
        durationOrCount: "7 jam 29 mnt",
        year: "Jun 2026",
        summary:
          "Bungkus aplikasi fullstack ke container Docker & Docker Compose agar deployment ke VPS/EC2 konsisten tanpa 'works on my machine'.",
        topics: ["Docker", "Docker Compose", "Deployment"],
      },
    ],
  },
  {
    id: "monitoring-cicd-iac",
    badge: "Segmen 6 · Roadmap PDF",
    title: "Monitoring, CI/CD & Infra Automation: Monit, GitHub Actions, Ansible & Terraform",
    subtitle:
      "Tahap akhir PDF roadmap.sh: pantau kesehatan server, otomatisasi deploy dengan CI/CD, konfigurasi server, dan Infrastructure as Code.",
    pdfNodes: ["Monit", "GitHub Actions", "Ansible", "Terraform"],
    checkpoints: [
      "Checkpoint — Monitoring",
      "Checkpoint — CI / CD",
      "Checkpoint — Automation",
      "Checkpoint — Infrastructure",
    ],
    items: [
      {
        id: "monit-prometheus-grafana",
        title: "Monitoring Linux Systems with Monit + Prometheus & Grafana Playlist",
        channel: "tutoriaLinux & DevOps Hint",
        url: "https://www.youtube.com/watch?v=wiRt3mY7Rrw",
        embedUrl: "https://www.youtube-nocookie.com/embed/wiRt3mY7Rrw?rel=0",
        kind: "full_course",
        durationOrCount: "13 mnt + 49 Video",
        summary:
          "Mulai dari Monit (sesuai node PDF untuk auto-restart service Linux) hingga stack monitoring modern Prometheus & Grafana.",
        topics: ["Monit", "Prometheus", "Grafana", "Monitoring"],
        extraLinks: [
          {
            label: "Prometheus & Grafana Full Playlist (49 Video)",
            url: "https://www.youtube.com/playlist?list=PLdsu0umqbb8NxUs8r8BIUe9-PhcoZyojA",
          },
          {
            label: "Server Monitoring 24m (Christian Lempa)",
            url: "https://www.youtube.com/watch?v=9TJx7QTrTyo",
          },
        ],
      },
      {
        id: "github-actions-cicd-2026",
        title: "CI/CD Made Simple: Build a Real Pipeline + GitHub Actions Official",
        channel: "Traversy Media & GitHub",
        url: "https://www.youtube.com/watch?v=B7GM6F3BP6A",
        embedUrl: "https://www.youtube-nocookie.com/embed/B7GM6F3BP6A?rel=0",
        kind: "full_course",
        durationOrCount: "35 mnt",
        year: "Okt 2026",
        summary:
          "Otomatisasi test, build, dan deployment setiap kali kamu melakukan push atau Pull Request ke GitHub.",
        topics: ["GitHub Actions", "CI/CD", "Automation"],
        extraLinks: [
          { label: "GitHub Actions Official (2026)", url: "https://www.youtube.com/watch?v=BQrohJ3PT7I" },
        ],
      },
      {
        id: "ansible-zero-to-hero",
        title: "Ansible Full Course | Zero to Hero",
        channel: "Rahul Wagh",
        url: "https://www.youtube.com/watch?v=GROqwFFLl3s",
        embedUrl: "https://www.youtube-nocookie.com/embed/GROqwFFLl3s?rel=0",
        kind: "full_course",
        durationOrCount: "3 jam 22 mnt",
        year: "2024",
        summary:
          "Otomatisasi setup banyak server Linux sekaligus lewat Playbook, Inventory, Roles, dan konfigurasi idempoten.",
        topics: ["Ansible", "Playbooks", "Server Automation"],
      },
      {
        id: "terraform-2026-full",
        title: "Terraform Tutorial Full Course for Beginners (2026)",
        channel: "ProgrammingKnowledge",
        url: "https://www.youtube.com/watch?v=Bzccj0jjRBM",
        embedUrl: "https://www.youtube-nocookie.com/embed/Bzccj0jjRBM?rel=0",
        kind: "full_course",
        durationOrCount: "3 jam 29 mnt",
        year: "Jan 2026",
        summary:
          "Bangun dan kelola infrastruktur cloud (VPC, EC2, S3) sebagai kode (Infrastructure as Code) yang bisa di-versioning di Git.",
        topics: ["Terraform", "IaC", "Cloud Infrastructure"],
        extraLinks: [
          { label: "HashiCorp Terraform 7 Jam (freeCodeCamp)", url: "https://www.youtube.com/watch?v=SPcwo0Gq9T8" },
        ],
      },
    ],
  },
  {
    id: "excel-data-career",
    badge: "Segmen 7 · Playlist Kamu & Bonus",
    title: "Excel, Data Analytics, Statistik, Pemodelan & Karir Tech",
    subtitle:
      "Kumpulan playlist pribadi kamu di luar coding murni (Excel, Statistik, Data Analyst/DE, RapidMiner, StatQuest, Enterprise Architect, Magang & Freelance) plus Excel Full Course.",
    pdfNodes: ["Excel", "Data Analytics", "Statistik", "System Modeling", "Karir & Freelance"],
    checkpoints: ["Skill Pendukung Kerja & Magang"],
    items: [
      {
        id: "user-playlist-excel",
        title: "Playlist Pribadi: excel (Rumus Praktis & Excel untuk Data Analyst)",
        channel: "Playlist Pribadi Kamu · Ignasius Ryan",
        url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_45pVHNAOxjVG-TIGp8otIw",
        embedUrl: "https://www.youtube-nocookie.com/embed/NR0T0vNthZs?rel=0",
        kind: "playlist",
        durationOrCount: "3 Video",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Pribadi Kamu",
        summary:
          "Trik rumus Excel, Paste Operations, dan cara kerja Data Analyst memanfaatkan Excel di skenario kerja nyata.",
        topics: ["Excel", "Data Analyst", "Rumus Praktis"],
      },
      {
        id: "excel-full-luke-halotech",
        title: "Excel for Data Analytics Full Course (11 Jam) + Excel Indo 2026",
        channel: "Luke Barousse & HaloTech Academy",
        url: "https://www.youtube.com/watch?v=pCJ15nGFgVg",
        embedUrl: "https://www.youtube-nocookie.com/embed/pCJ15nGFgVg?rel=0",
        kind: "full_course",
        durationOrCount: "10 jam 59 mnt",
        year: "2024–2026",
        summary:
          "Paket lengkap rumus analisis data, PivotTable, Power Query, Power Pivot, DAX, sampai pembuatan dashboard Excel.",
        topics: ["Excel Full Course", "PivotTable", "Power Query", "Dashboard"],
        extraLinks: [
          {
            label: "Belajar Excel Nol ke Mahir Indo 2026 (HaloTech)",
            url: "https://www.youtube.com/watch?v=tzP7jnX0TBA",
          },
          {
            label: "Playlist Pribadi: statsitika (Histogram & Grafik Excel)",
            url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_7OLgC9PvjzqZTvlVn92F1K",
          },
        ],
      },
      {
        id: "user-playlist-da-de",
        title: "Playlist Pribadi: Data Analyst, DE DE (20 Video)",
        channel: "Playlist Pribadi Kamu · Data with Baraa, codebasics, HaloTech",
        url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_5Hvkg2-6kB8Gas5zvpUknj",
        kind: "playlist",
        durationOrCount: "20 Video",
        year: "2025",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Pribadi Kamu",
        summary:
          "Peta belajar Data Analyst, Data Engineer, dan Data Scientist (perbandingan peran, rencana belajar 3 bulan, hingga strategi kerja).",
        topics: ["Data Analyst", "Data Engineer", "Roadmap Data"],
      },
      {
        id: "user-rapidminer-statquest",
        title: "Data Mining RapidMiner (19 Pelajaran) & StatQuest (178 Video)",
        channel: "Kuliah Informatika & StatQuest with Josh Starmer",
        url: "https://www.youtube.com/playlist?list=PLBW2heg-PA3dJ7h_ZcQLfYD-5NPBsxBYC",
        kind: "playlist",
        durationOrCount: "19 + 178 Video",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Tersimpan Kamu",
        summary:
          "Seri praktikum Data Mining pakai RapidMiner plus penjelasan statistik & Machine Learning visual super jelas dari StatQuest.",
        topics: ["Data Mining", "RapidMiner", "Statistics", "ML"],
        extraLinks: [
          {
            label: "StatQuest Complete Playlist (178 Video)",
            url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUIcdlgu78MnlATeyx4cEVeR",
          },
        ],
      },
      {
        id: "user-ea-requirements",
        title: "Requirements Management with Enterprise Architect (10 Video)",
        channel: "Sparx Systems",
        url: "https://www.youtube.com/playlist?list=PLsiYAecFNMTzCNXjloxR6gwIh4Asco1os",
        kind: "playlist",
        durationOrCount: "10 Video",
        fromUserPlaylist: true,
        userPlaylistLabel: "Playlist Tersimpan Kamu",
        summary:
          "Pemodelan kebutuhan perangkat lunak, Use Case Analysis, Specification Manager, dan dokumentasi arsitektur sistem.",
        topics: ["System Analysis", "Enterprise Architect", "Use Case"],
      },
      {
        id: "user-career-freelance-magang",
        title: "Playlist Pribadi: Freelance / Remote Work, Magang & Hackathon",
        channel: "Playlist Pribadi Kamu",
        url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_4etiXEo0u2ZXJDA-AvDIij",
        kind: "playlist",
        durationOrCount: "3 Playlist (14 Video)",
        year: "2025–2026",
        fromUserPlaylist: true,
        userPlaylistLabel: "3 Playlist Karir Kamu",
        summary:
          "Panduan cari klien freelance (Projects.co.id), kerja remote, persiapan magang/internship, dan presentasi AI/Big Data Hackathon.",
        topics: ["Freelance", "Remote Work", "Magang", "Hackathon"],
        extraLinks: [
          { label: "Playlist: magang (2 Video)", url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_5u6NAeZWfhE8j4WToXCF34" },
          { label: "Playlist: hackathon (lomba)", url: "https://www.youtube.com/playlist?list=PLQpZ5F1ZI5_6oFJgFnKmzo5enzlw6GYfC" },
        ],
      },
    ],
  },
];
