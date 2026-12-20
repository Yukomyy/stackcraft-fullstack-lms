import type { CourseYouTubeMeta, LessonEnhancement } from "@/db/youtube-catalog";

export const EXPANSION_COURSE_YOUTUBE_MAP: Record<string, CourseYouTubeMeta> = {
  "backend-realtime-storage-oauth-graphql": {
    playlistUrl: "https://www.youtube.com/watch?v=pbOXOY78dNA",
    playlistTitle: "Real-Time WebSockets, S3/R2 Presigned Upload, OAuth 2.0 & APIs (2025–2026)",
    channel: "JavaScript Mastery, Academind, Techly Yours & Codist (2025–2026)",
    secondaryPlaylists: [
      {
        title: "Server-Sent Events (SSE) in React (2025)",
        channel: "Devtools Tech",
        url: "https://www.youtube.com/watch?v=U8Q_ymz4KcU",
      },
      {
        title: "Node.js JWT Refresh Token Rotation (2025)",
        channel: "Zero to Launch",
        url: "https://www.youtube.com/watch?v=iTpcSGbSG_k",
      },
    ],
  },
  "system-design-scalability-architecture": {
    playlistUrl: "https://www.youtube.com/watch?v=C842vFY5kRo",
    playlistTitle: "System Design, Caching, Queues & Observability Full Courses (2026)",
    channel: "freeCodeCamp, LearnThatStack, Hello Interview & Boot.dev (2026)",
    secondaryPlaylists: [
      {
        title: "System Design for Beginners (2026)",
        channel: "KodeKloud",
        url: "https://www.youtube.com/watch?v=SE2KF-vxvS0",
      },
      {
        title: "Caching & CDN Strategies Deep-Dive (2026)",
        channel: "InterviewWithBunny",
        url: "https://www.youtube.com/watch?v=mTHT3LmsNbw",
      },
      {
        title: "Event-Driven Architecture the Right Way (2026)",
        channel: "Awesome",
        url: "https://www.youtube.com/watch?v=ukiKh9DrLCg",
      },
    ],
  },
  "cloud-aws-terraform-ansible-monitoring": {
    playlistUrl: "https://www.youtube.com/watch?v=KmsfUenqK4w",
    playlistTitle: "AWS One Shot (2026), Cloud Practitioner, Monitoring & Terraform (2026)",
    channel: "Telusko, freeCodeCamp, ProgrammingKnowledge & Rahul Wagh (2025–2026)",
    secondaryPlaylists: [
      {
        title: "Ansible Full Course Zero to Hero",
        channel: "Rahul Wagh",
        url: "https://www.youtube.com/watch?v=GROqwFFLl3s",
      },
      {
        title: "Prometheus & Grafana Full Playlist (49 Video)",
        channel: "DevOps Hint",
        url: "https://www.youtube.com/playlist?list=PLdsu0umqbb8NxUs8r8BIUe9-PhcoZyojA",
      },
      {
        title: "Monit Linux Service Watchdog",
        channel: "tutoriaLinux",
        url: "https://www.youtube.com/watch?v=wiRt3mY7Rrw",
      },
    ],
  },
};

export const EXPANSION_LESSON_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  // COURSE 15: REAL-TIME, S3/R2, OAUTH 2.0, OPENAPI/GRAPHQL/WEBHOOKS
  "websockets-sse-realtime-architecture": {
    youtubeUrl: "https://www.youtube.com/watch?v=pbOXOY78dNA",
    youtubeTitle: "Real-Time WebSockets Course | Live Dashboard with Node.js & PostgreSQL (2026)",
    youtubeChannel: "JavaScript Mastery",
    youtubeDuration: "3 jam 41 mnt · Rilis 2026",
    intuition:
      "Bayangkan tiga cara menunggu paket: **Polling** itu kamu tiap 5 menit keluar pagar ngecek ada kurir atau nggak; **SSE** itu kamu nyalain radio satu arah biar kurir bisa ngabarin status paket otomatis; **WebSockets** itu telepon dua arah yang terus tersambung supaya kamu dan kurir bisa ngobrol bolak-balik seketika.",
    miniGlossary: [
      { term: "SSE", meaning: "Server-Sent Events: koneksi HTTP 1-arah dari server ke browser dengan auto-reconnect." },
      { term: "WebSockets", meaning: "Koneksi TCP full-duplex 2-arah untuk chat & kolaborasi real-time." },
      { term: "Redis Pub/Sub", meaning: "Broker pesan supaya broadcast tetap nyambung saat server berjalan multi-instance." },
    ],
    deepNotes:
      "Aturan cepat memilih protokol: kalau cuma **server kirim ke client** (streaming jawaban AI, notifikasi tiket baru, live progress), pakai **SSE** karena jauh lebih ringan dan ramah proxy/edge. Pakai **WebSockets** jika client & server sama-sama mengirim pesan cepat dua arah.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Router Pemilihan Protokol Real-Time",
      instructions:
        "Lengkapi fungsi `pickRealtimeProtocol({ bidirectional, highFrequency })` agar memilih `'websockets'`, `'sse'`, atau `'polling'`, lalu tekan **Jalankan Kode**.",
      starterCode: `function pickRealtimeProtocol({ bidirectional, highFrequency }) {
  if (bidirectional && highFrequency) return "websockets";
  if (!bidirectional && highFrequency) return "sse";
  return "polling";
}

console.log("Live Chat Tim:", pickRealtimeProtocol({ bidirectional: true, highFrequency: true }));
console.log("AI Token Stream:", pickRealtimeProtocol({ bidirectional: false, highFrequency: true }));
console.log("Cek Status Order:", pickRealtimeProtocol({ bidirectional: false, highFrequency: false }));`,
      solutionCode: `function pickRealtimeProtocol({ bidirectional, highFrequency }) {
  if (bidirectional && highFrequency) return "websockets";
  if (!bidirectional && highFrequency) return "sse";
  return "polling";
}`,
      expectedChecks: ["websockets", "sse", "polling"],
    },
  },
  "file-upload-object-storage-s3-cdn": {
    youtubeUrl: "https://www.youtube.com/watch?v=_PMYMJrNcME",
    youtubeTitle: "How to Upload Files to S3 & Cloudflare R2 with Presigned URLs (2025)",
    youtubeChannel: "Academind",
    youtubeDuration: "17 mnt · Rilis 2025",
    intuition:
      "Jangan taruh koper 20 kg di dalam dompet! **Database SQL** itu dompet untuk data ringan terstruktur (ID, nama, harga), sedangkan **Object Storage (S3/R2)** itu loker gudang khusus untuk file utuh (foto, PDF, video). **Presigned URL** itu tiket masuk sekali pakai berdurasi 60 detik agar user menaruh kopernya langsung ke loker tanpa perlu lewat meja kasir server kamu.",
    miniGlossary: [
      { term: "Object Storage", meaning: "Penyimpanan file utuh berbasis bucket & object key (AWS S3, Cloudflare R2, MinIO)." },
      { term: "Presigned URL", meaning: "URL bertanda tangan sementara (mis. 60 detik) untuk upload/download aman tanpa bocor API key." },
      { term: "Path Traversal", meaning: "Serangan nama file seperti `../../etc/passwd` — dicegah total dengan ganti nama file jadi UUID." },
    ],
    deepNotes:
      "Selalu validasi **whitelist MIME** (tolak `.svg`/`.html` yang bisa menyisipkan script XSS) dan batas ukuran **di server sebelum menerbitkan Presigned URL**.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Validator Presigned Upload Anti-XSS",
      instructions:
        "Uji validator upload terhadap file valid (`image/webp`, 1.2 MB) dan file berbahaya (`image/svg+xml` atau file 10 MB). Tambahkan dukungan `'application/pdf'` di whitelist!",
      starterCode: `const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);
const MAX_MB = 5;

function createUploadTicket(mime, sizeBytes) {
  if (!ALLOWED.has(mime)) return { ok: false, reason: "MIME ditolak: " + mime };
  if (sizeBytes <= 0 || sizeBytes > MAX_MB * 1024 * 1024) {
    return { ok: false, reason: "Ukuran melebihi " + MAX_MB + " MB" };
  }
  const ext = mime === "application/pdf" ? "pdf" : mime.split("/")[1];
  const key = "uploads/" + Math.random().toString(36).slice(2, 10) + "." + ext;
  return { ok: true, key, ttlSec: 60 };
}

console.log(createUploadTicket("image/webp", 1200000));
console.log(createUploadTicket("application/pdf", 850000));
console.log(createUploadTicket("image/svg+xml", 4000));
console.log(createUploadTicket("image/png", 9 * 1024 * 1024));`,
      solutionCode: `const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);`,
      expectedChecks: ["uploads/", "MIME ditolak"],
    },
  },
  "oauth2-refresh-token-rate-limiting": {
    youtubeUrl: "https://www.youtube.com/watch?v=s6PUIu0qYGo",
    youtubeTitle: "Authentication Explained | OAuth 2.0, JWT, Sessions & Refresh Tokens (2026)",
    youtubeChannel: "Techly Yours",
    youtubeDuration: "28 mnt · Rilis 2026",
    intuition:
      "**Access Token** (15 menit) itu gelang masuk konser; **Refresh Token** (di HttpOnly cookie) itu tiket utama di brankas untuk menukar gelang baru. Dengan **Refresh Token Rotation**, setiap tiket lama langsung disobek begitu ditukar — jadi kalau ada pencuri mencoba memakai potongan tiket lama, satpam langsung tahu ada penyusup dan memblokir seluruh sesi.",
    miniGlossary: [
      { term: "PKCE", meaning: "Kode pengaman tambahan pada OAuth 2.0 agar authorization code tidak bisa dicuri di tengah jalan." },
      { term: "Token Rotation", meaning: "Menerbitkan refresh token baru tiap dipakai dan mencabut keluarga token bila token lama dipakai ulang." },
      { term: "429 Too Many Requests", meaning: "Status HTTP resmi saat client melewati kuota rate limiter." },
    ],
    deepNotes:
      "Jangan pernah menyimpan refresh token atau JWT sensitif di `localStorage` karena 1 bug XSS langsung membocorkannya. Gunakan cookie `HttpOnly; Secure; SameSite=Lax` + rate limiter di endpoint auth.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Simulasi Refresh Token Reuse Detection",
      instructions:
        "Jalankan simulasi rotasi refresh token: lihat bagaimana pemakaian ulang `rt_1` setelah dirotasi ke `rt_2` langsung memicu `COMPROMISED_REVOKE_ALL`!",
      starterCode: `const usedTokens = new Set();
let familyRevoked = false;

function refreshSession(tokenId) {
  if (familyRevoked) return { status: 401, action: "BLOCKED_FAMILY_REVOKED" };
  if (usedTokens.has(tokenId)) {
    familyRevoked = true;
    return { status: 401, action: "COMPROMISED_REVOKE_ALL" };
  }
  usedTokens.add(tokenId);
  return { status: 200, nextToken: tokenId + "_rotated" };
}

console.log("1. User sah refresh rt_1:", refreshSession("rt_1"));
console.log("2. Pencuri pakai ulang rt_1:", refreshSession("rt_1"));
console.log("3. Request berikutnya ditolak:", refreshSession("rt_1_rotated"));`,
      solutionCode: `// Reuse detection langsung membekukan seluruh token family saat token lama dipakai ulang.`,
      expectedChecks: ["COMPROMISED_REVOKE_ALL", "BLOCKED_FAMILY_REVOKED"],
    },
  },
  "openapi-graphql-webhooks-idempotency": {
    youtubeUrl: "https://www.youtube.com/watch?v=pBASqUbZgkY",
    youtubeTitle: "Every Type of API Simply Explained (REST, GraphQL, Webhooks, gRPC) (2025)",
    youtubeChannel: "Codist",
    youtubeDuration: "10 mnt · Rilis 2025",
    intuition:
      "**Webhook** itu seperti kurir yang mengetuk pintu berkali-kali kalau kamu belum menyahut. Kalau kamu lupa mengecek nomor resi (**Idempotency Key**), satu pembayaran bisa mengaktifkan saldo dua kali! Dan sebelum membuka pintu, selalu cek tanda pengenal segelnya (**HMAC Signature**).",
    miniGlossary: [
      { term: "OpenAPI / Swagger", meaning: "Spesifikasi standar kontrak API (endpoint, schema, error) yang bisa generate docs & tipe otomatis." },
      { term: "HMAC Signature", meaning: "Hash rahasia dari raw body webhook untuk memastikan pengirim asli, bukan penyerang." },
      { term: "Idempotency", meaning: "Sifat operasi yang aman dijalankan berkali-kali dengan hasil akhir persis sama (nol efek ganda)." },
    ],
    deepNotes:
      "Gunakan REST + OpenAPI sebagai default yang bersih dan mudah di-cache, GraphQL bila banyak client butuh struktur field berbeda, dan selalu simpan `event_id` unik saat menangani webhook.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Handler Webhook Pembayaran Idempoten",
      instructions:
        "Uji pengiriman webhook `evt_paid_01` sebanyak 2 kali berturut-turut dan pastikan saldo user hanya bertambah sekali!",
      starterCode: `const processedEvents = new Set();
let userBalance = 0;

function handlePaymentWebhook(event) {
  if (processedEvents.has(event.id)) {
    return { status: 200, note: "DUPLICATE_IGNORED", balance: userBalance };
  }
  processedEvents.add(event.id);
  userBalance += event.amount;
  return { status: 200, note: "PROCESSED", balance: userBalance };
}

console.log("Pengiriman 1:", handlePaymentWebhook({ id: "evt_paid_01", amount: 150000 }));
console.log("Retry jaringan:", handlePaymentWebhook({ id: "evt_paid_01", amount: 150000 }));
console.log("Order baru:", handlePaymentWebhook({ id: "evt_paid_02", amount: 50000 }));`,
      solutionCode: `// Constraint UNIQUE(event_id) di DB menjamin transaksi pembayaran tidak pernah diproses ganda.`,
      expectedChecks: ["DUPLICATE_IGNORED", "200000"],
    },
  },

  // COURSE 16: SYSTEM DESIGN, SCALABILITY & PRODUCTION ARCHITECTURE
  "monolith-microservices-load-balancing": {
    youtubeUrl: "https://www.youtube.com/watch?v=DVR0zvDYJgY",
    youtubeTitle: "Stop Confusing API Gateway, Load Balancer and Reverse Proxy (2026)",
    youtubeChannel: "LearnThatStack",
    youtubeDuration: "10 mnt · Rilis 2026",
    intuition:
      "Memecah proyek kecil jadi 10 microservices sejak hari pertama ibarat punya warung makan 1 koki tapi dapur, kasir, dan gudangnya dipisah di 5 gedung berbeda — waktu habis di jalan! Mulai dengan **Modular Monolith** (1 gedung rapi dengan sekat ruang jelas), lalu pasang **Load Balancer** seperti resepsionis yang membagi tamu rata ke beberapa meja.",
    miniGlossary: [
      { term: "Modular Monolith", meaning: "Satu unit deployment dengan pemisahan batas modul kode yang tegas." },
      { term: "Load Balancer", meaning: "Pembagi traffic masuk ke banyak instance server sehat (Round Robin / Least Connections)." },
      { term: "API Gateway", meaning: "Pintu masuk terpusat untuk auth, rate limit, logging, dan routing antar layanan." },
    ],
    deepNotes:
      "Syarat mutlak agar aplikasi bisa di-scale horizontal di belakang Load Balancer adalah **stateless**: pindahkan sesi login ke Redis/DB dan file upload ke S3/R2.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Simulasi Load Balancer Least-Connections + Health Check",
      instructions:
        "Jalankan simulasi pemilihan server sehat dengan beban koneksi terendah, lalu coba ubah salah satu server menjadi `healthy: false`.",
      starterCode: `const servers = [
  { id: "app-1", healthy: true, activeConns: 12 },
  { id: "app-2", healthy: false, activeConns: 0 },
  { id: "app-3", healthy: true, activeConns: 4 },
];

function routeRequest(pool) {
  const healthy = pool.filter((s) => s.healthy);
  if (healthy.length === 0) return { status: 503, error: "No healthy upstream" };
  healthy.sort((a, b) => a.activeConns - b.activeConns);
  healthy[0].activeConns += 1;
  return { status: 200, target: healthy[0].id, conns: healthy[0].activeConns };
}

console.log("Req 1 ->", routeRequest(servers));
console.log("Req 2 ->", routeRequest(servers));`,
      solutionCode: `// Load balancer melewati instance tidak sehat (app-2) dan memilih yang koneksinya paling sedikit (app-3).`,
      expectedChecks: ["app-3"],
    },
  },
  "caching-cdn-database-scaling": {
    youtubeUrl: "https://www.youtube.com/watch?v=C842vFY5kRo",
    youtubeTitle: "System Design Course – APIs, Databases, Caching, CDNs & Load Balancing (2026)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "2 jam 5 mnt · Rilis 2026",
    intuition:
      "Database itu seperti lemari arsip besar di ruang belakang; **Redis Cache** itu catatan tempel di meja kerja; **CDN** itu cabang fotokopi di dekat rumah tiap pelanggan. Kamu nggak perlu lari ke ruang arsip setiap kali ada yang menanyakan menu yang sama!",
    miniGlossary: [
      { term: "Cache-Aside", meaning: "Pola cek cache -> jika miss query DB -> simpan ke cache dengan TTL." },
      { term: "Cache Stampede", meaning: "Ribuan request serentak menyerbu DB saat key populer habis TTL bersamaan." },
      { term: "Read Replica", meaning: "Salinan database khusus query baca laporan agar tidak mengganggu transaksi tulis utama." },
    ],
    deepNotes:
      "Selalu optimasi berurutan: **Index SQL + fix N+1** dulu -> **Connection Pooling** -> **CDN + Redis Cache-Aside** -> baru **Read Replica**.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Simulasi Cache-Aside Hit Ratio & Explicit Invalidation",
      instructions:
        "Lihat bagaimana 4 pembacaan berulang hanya memicu 1 kali query DB (`HIT` 75%), lalu invalidasi menghapus cache saat admin mengupdate data.",
      starterCode: `const cache = new Map();
let dbQueries = 0;

function getCourse(slug) {
  if (cache.has(slug)) return { source: "REDIS_HIT", data: cache.get(slug) };
  dbQueries++;
  const row = { slug, title: "System Design 2026", version: dbQueries };
  cache.set(slug, row);
  return { source: "DB_MISS", data: row };
}

console.log(getCourse("sys-design"));
console.log(getCourse("sys-design"));
console.log(getCourse("sys-design"));
cache.delete("sys-design"); // Admin update -> explicit invalidation
console.log("Setelah update:", getCourse("sys-design"));
console.log("Total DB Queries:", dbQueries);`,
      solutionCode: `// Explicit invalidation setelah write memastikan user langsung mendapat data terbaru.`,
      expectedChecks: ["REDIS_HIT", "Total DB Queries: 2"],
    },
  },
  "message-queues-event-driven-reliability": {
    youtubeUrl: "https://www.youtube.com/watch?v=1HOVtQ-_fcE",
    youtubeTitle: "Kafka vs RabbitMQ & Message Queues Explained (2026)",
    youtubeChannel: "Hello Interview",
    youtubeDuration: "11 mnt · Rilis 2026",
    intuition:
      "Kasir restoran cepat saji nggak ikut menggoreng ayam — dia catat struk, tempel di antrean dapur (**Message Queue**), lalu langsung layani pembeli berikutnya dalam 3 detik. Koki (**Worker**) mengerjakan satu per satu sesuai ritme; kalau ada pesanan aneh yang terus gagal, taruh di papan khusus (**Dead-Letter Queue**) biar antrean utama nggak macet.",
    miniGlossary: [
      { term: "Load Leveling", meaning: "Menyerap lonjakan traffic mendadak di antrean agar worker memproses stabil tanpa crash." },
      { term: "Exponential Backoff", meaning: "Jeda retry yang makin panjang (200ms -> 400ms -> 800ms) agar vendor sempat pulih." },
      { term: "DLQ", meaning: "Dead-Letter Queue: tempat parkir job yang tetap gagal setelah batas retry tercapai." },
    ],
    deepNotes:
      "Hanya ulangi (*retry*) error sementara (`429`, `503`, timeout jaringan); jangan retry error permanen seperti `400 Bad Request`.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Worker Queue dengan Retry Limit & Dead-Letter Queue",
      instructions:
        "Jalankan worker yang memproses 3 job (1 sukses langsung, 1 sukses di percobaan ke-2, 1 selalu gagal lalu masuk ke DLQ).",
      starterCode: `const queue = [
  { id: "job-email", failTimes: 0, attempts: 0 },
  { id: "job-pdf", failTimes: 1, attempts: 0 },
  { id: "job-broken", failTimes: 5, attempts: 0 },
];
const dlq = [];
const MAX_ATTEMPTS = 3;

while (queue.length > 0) {
  const job = queue.shift();
  job.attempts++;
  if (job.attempts <= job.failTimes) {
    if (job.attempts < MAX_ATTEMPTS) queue.push(job);
    else dlq.push(job.id);
  } else {
    console.log("DONE:", job.id, "pada percobaan ke-" + job.attempts);
  }
}
console.log("DLQ (butuh investigasi):", dlq);`,
      solutionCode: `// Job yang terus gagal dipindahkan ke DLQ agar antrean utama tetap sehat.`,
      expectedChecks: ["DONE: job-pdf", "job-broken"],
    },
  },
  "observability-postmortem-iso-maintenance": {
    youtubeUrl: "https://www.youtube.com/watch?v=jhS_VD247Qo",
    youtubeTitle: "Observability Full Course: Logs, Metrics & Traces (2026)",
    youtubeChannel: "Boot.dev",
    youtubeDuration: "7 jam 14 mnt · Rilis 2026",
    intuition:
      "Menjalankan aplikasi produksi tanpa observability seperti menyetir mobil malam hari tanpa speedometer, indikator bensin, dan lampu cek mesin — kamu baru tahu bermasalah setelah mogok di tengah jalan. **Logs** itu catatan kronologi, **Metrics** itu speedometer (RED: Rate, Errors, Duration P95), dan **Traces** itu GPS jalur satu request dari awal sampai akhir.",
    miniGlossary: [
      { term: "RED Metrics", meaning: "Rate (req/detik), Errors (% 5xx), Duration (latency P95/P99)." },
      { term: "Log Redaction", meaning: "Menyensor otomatis `password`, `token`, `cookie` sebelum ditulis ke log." },
      { term: "ISO/IEC 14764", meaning: "4 tipe maintenance software: Corrective, Adaptive, Perfective, Preventive." },
    ],
    deepNotes:
      "Pasang redaction otomatis di structured logger agar kredensial user tidak pernah bocor ke file log maupun dashboard Grafana/Sentry.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Structured JSON Logger + Auto-Redaction Secret",
      instructions:
        "Uji logger agar `password` dan `authorization` otomatis berubah menjadi `'[REDACTED]'` sementara `route` dan `durationMs` tetap tampil.",
      starterCode: `const SENSITIVE = new Set(["password", "token", "authorization", "cookie"]);

function logEvent(level, event, payload) {
  const safe = {};
  for (const [k, v] of Object.entries(payload)) {
    safe[k] = SENSITIVE.has(k.toLowerCase()) ? "[REDACTED]" : v;
  }
  console.log(JSON.stringify({ level, event, ...safe }));
}

logEvent("info", "http_request", {
  route: "/api/auth/login",
  durationMs: 42,
  password: "MySuperSecretPassword123",
  authorization: "Bearer eyJ...",
});`,
      solutionCode: `// Semua key sensitif disensor otomatis sebelum dikirim ke log aggregator.`,
      expectedChecks: ["[REDACTED]", "/api/auth/login"],
    },
  },

  // COURSE 17: CLOUD AWS, MONITORING & IAC (TERRAFORM / ANSIBLE)
  "aws-iam-vpc-ec2-fundamentals": {
    youtubeUrl: "https://www.youtube.com/watch?v=KmsfUenqK4w",
    youtubeTitle: "AWS Tutorial for Everyone in One Shot (EC2, VPC, S3, Route53, IAM) (2026)",
    youtubeChannel: "Telusko",
    youtubeDuration: "10 jam 16 mnt · Rilis 2026",
    intuition:
      "**VPC** itu komplek perumahan pribadimu di cloud: **Public Subnet** itu teras depan tempat toko menerima tamu (port 80/443), **Private Subnet** itu kamar brankas dalam rumah tempat database disimpan tanpa pintu langsung dari jalan raya, dan **Security Group** itu satpam yang cuma membukakan pintu sesuai daftar izin.",
    miniGlossary: [
      { term: "IAM Least Privilege", meaning: "Beri izin minimal yang dibutuhkan saja; jangan pernah kerja harian memakai Root Account." },
      { term: "Private Subnet", meaning: "Sub-jaringan VPC tanpa akses masuk langsung dari internet publik — wajib untuk Database." },
      { term: "Billing Alarm", meaning: "Peringatan otomatis AWS Budgets jika estimasi biaya melewati batas bulananmu." },
    ],
    deepNotes:
      "Checklist hari pertama pakai AWS: (1) aktifkan MFA Root, (2) buat AWS Budget Alert, (3) buat IAM user/role terbatas, (4) jangan pernah buka port DB `5432`/`3306` ke `0.0.0.0/0`.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Auditor Aturan Security Group AWS",
      instructions:
        "Jalankan auditor Security Group di bawah — perbaiki aturan `rds-db` yang masih membuka port `5432` ke `0.0.0.0/0` agar semua audit lulus!",
      starterCode: `const securityGroups = [
  { name: "web-alb", port: 443, cidr: "0.0.0.0/0" },
  { name: "rds-db", port: 5432, cidr: "0.0.0.0/0" }, // Ubah jadi "sg-web-app" agar aman!
];

for (const rule of securityGroups) {
  const isDbPort = rule.port === 5432 || rule.port === 3306;
  const risk = isDbPort && rule.cidr === "0.0.0.0/0" ? "CRITICAL_PUBLIC_DB" : "SAFE";
  console.log(rule.name, "port", rule.port, "->", risk);
}`,
      solutionCode: `const securityGroups = [
  { name: "web-alb", port: 443, cidr: "0.0.0.0/0" },
  { name: "rds-db", port: 5432, cidr: "sg-web-app" },
];`,
      expectedChecks: ["SAFE"],
    },
  },
  "aws-s3-cloudfront-route53-ses": {
    youtubeUrl: "https://www.youtube.com/watch?v=7HKot-brXFE",
    youtubeTitle: "AWS Certified Cloud Practitioner Full Course 2026 (S3, Route53, SES, CloudFront)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "13 jam 46 mnt · Rilis 2026",
    intuition:
      "Anggap websitemu seperti penerbit buku: **S3** itu gudang arsip induk, **CloudFront CDN** itu rak toko di tiap kota biar pembaca langsung dapat dekat rumah, **Route53** itu buku alamat resmi penunjuk domain, dan **SES + SPF/DKIM/DMARC** itu stempel resmi amplop supaya surat verifikasimu nggak dicap spam oleh kantor pos Gmail.",
    miniGlossary: [
      { term: "OAC (Origin Access Control)", meaning: "Cara menjaga bucket S3 tetap 100% privat dan hanya bisa dibaca lewat CloudFront CDN." },
      { term: "Route53 ALIAS", meaning: "Record DNS khusus AWS untuk mengarahkan root domain (`domain.com`) ke CloudFront/ALB." },
      { term: "SPF / DKIM / DMARC", meaning: "Tiga bukti autentikasi DNS agar email transaksional masuk Inbox, bukan Spam." },
    ],
    deepNotes:
      "Jangan pernah mengirim email produksi menggunakan akun Gmail pribadi — pakai layanan transaksional (AWS SES / Resend / Postmark) dengan domain terverifikasi DKIM.",
    workbench: {
      mode: "code",
      title: "Checklist DNS Produksi (Route53 + SES + CloudFront)",
      instructions:
        "Pelajari struktur DNS records lengkap untuk menghubungkan root domain, subdomain API, CDN aset, serta verifikasi email SES (SPF + DMARC).",
      starterCode: `; Route53 / Cloudflare DNS Production Blueprint
@       ALIAS  d111111abcdef8.cloudfront.net
api     A      203.0.113.25
cdn     CNAME  d222222abcdef8.cloudfront.net
@       TXT    "v=spf1 include:amazonses.com ~all"
_dmarc  TXT    "v=DMARC1; p=quarantine; rua=mailto:dmarc@domainmu.com"`,
      solutionCode: `; Selalu pastikan ketiga record (SPF, 3x DKIM CNAME, dan DMARC) aktif sebelum keluar dari SES Sandbox.`,
    },
  },
  "server-monitoring-monit-prometheus-backup321": {
    youtubeUrl: "https://www.youtube.com/watch?v=wiRt3mY7Rrw",
    youtubeTitle: "Monitoring Linux Systems and Services with Monit (+ Prometheus/Grafana & Backup 3-2-1)",
    youtubeChannel: "tutoriaLinux",
    youtubeDuration: "13 mnt · Rilis 2025/2026",
    intuition:
      "Banyak tim IT baru sadar pentingnya **Backup 3-2-1** setelah server cloud-nya down dan begadang 2 hari mencari dump database. Rumus anti-paniknya gampang dihafal: **3** salinan data, **2** media/provider berbeda, **1** di lokasi luar (off-site) — plus wajib tes **restore** sebulan sekali!",
    miniGlossary: [
      { term: "Monit", meaning: "Watchdog Linux ringan yang otomatis merestart service macet dan mengirim alert disk/RAM." },
      { term: "Backup 3-2-1", meaning: "3 salinan data, 2 media berbeda, minimal 1 off-site di vendor/region lain." },
      { term: "Append-Only Backup", meaning: "Token upload backup yang hanya boleh `PutObject` (tanpa Delete) agar kebal ransomware." },
    ],
    deepNotes:
      "Pasang alert kapasitas disk pada 75% dan 85% + konfigurasi `logrotate` agar log tidak pernah memenuhi disk sampai database berhenti menulis.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Auditor Kepatuhan Backup 3-2-1",
      instructions:
        "Jalankan cek kepatuhan 3-2-1 pada konfigurasi backup di bawah — ubah `offsiteVendor` menjadi `'cloudflare-r2'` dan `testedRestore` menjadi `true` agar lolos audit!",
      starterCode: `const backupPlan = {
  totalCopies: 3,
  storageTypes: ["vps-ssd", "object-storage"],
  primaryVendor: "vps-jakarta",
  offsiteVendor: "cloudflare-r2",
  testedRestore: true,
};

const pass3 = backupPlan.totalCopies >= 3;
const pass2 = new Set(backupPlan.storageTypes).size >= 2;
const pass1 = backupPlan.offsiteVendor !== backupPlan.primaryVendor;
const ready = pass3 && pass2 && pass1 && backupPlan.testedRestore;
console.log({ pass3, pass2, pass1, testedRestore: backupPlan.testedRestore, AUDIT_PASSED: ready });`,
      solutionCode: `// Backup baru sah jika memenuhi 3-2-1 DAN sudah teruji berhasil di-restore.`,
      expectedChecks: ["AUDIT_PASSED: true"],
    },
  },
  "iac-terraform-ansible-automation": {
    youtubeUrl: "https://www.youtube.com/watch?v=Bzccj0jjRBM",
    youtubeTitle: "Terraform Tutorial Full Course for Beginners (2026)",
    youtubeChannel: "ProgrammingKnowledge",
    youtubeDuration: "3 jam 29 mnt · Rilis 2026",
    intuition:
      "Kalau kamu bikin rumah: **Terraform** itu kontraktor yang membangun tanah, dinding, jaringan listrik, dan gerbangnya (**VPC, EC2, S3, RDS**), sedangkan **Ansible** itu tim interior yang masuk ke dalam rumah menata perabotan (**install Docker, NGINX, firewall UFW, hardening SSH**) secara seragam di semua kamar.",
    miniGlossary: [
      { term: "IaC (Infrastructure as Code)", meaning: "Mendefinisikan server & jaringan lewat file kode Git, bukan klik manual di dashboard." },
      { term: "terraform plan", meaning: "Pratinjau perubahan infrastruktur sebelum benar-benar dieksekusi oleh `apply`." },
      { term: "Ansible Idempotency", meaning: "Playbook aman dijalankan 1x atau 10x dengan hasil akhir OS yang konsisten." },
    ],
    deepNotes:
      "Jangan pernah meng-commit `terraform.tfstate` ke Git karena bisa menyimpan nilai secret — gunakan remote backend terenkripsi (S3/R2) + state locking.",
    workbench: {
      mode: "code",
      title: "Blueprint HCL Terraform + Ansible Playbook",
      instructions:
        "Bandingkan deklarasi Terraform (membuat bucket S3 privat) dan Ansible Playbook idempoten (memastikan NGINX & UFW firewall aktif di VPS).",
      starterCode: `# --- main.tf (Terraform: Provisioning Resource Cloud) ---
resource "aws_s3_bucket" "media" {
  bucket = "stackcraft-media-prod"
}
resource "aws_s3_bucket_public_access_block" "media_block" {
  bucket                  = aws_s3_bucket.media.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# --- playbook.yml (Ansible: Konfigurasi Idempoten di Dalam VPS) ---
# - hosts: webservers
#   become: true
#   tasks:
#     - name: Ensure nginx is installed & running
#       ansible.builtin.apt: { name: nginx, state: present, update_cache: true }
#     - name: Allow HTTPS in UFW
#       community.general.ufw: { rule: allow, port: "443", proto: tcp }`,
      solutionCode: `# Selalu jalankan terraform fmt && terraform validate && terraform plan sebelum apply.`,
    },
  },

  // 8 GAP-CLOSING LESSONS IN EXISTING CORE COURSES
  "modern-css-subgrid-container-queries-animations": {
    youtubeUrl: "https://www.youtube.com/watch?v=mms3ctyl-hc",
    youtubeTitle: "Container Queries & Subgrid: Modern CSS Layouts Explained (2026)",
    youtubeChannel: "Frontend House",
    youtubeDuration: "4 mnt · Rilis 2026",
    intuition:
      "`@media` itu seperti menanyakan ukuran satu rumah sebelum memilih ukuran meja; **`@container`** itu langsung mengukur lebar kamar tempat mejanya ditaruh! Dan **`:has()`** itu kemampuan CSS menengok ke dalam kotak: 'kalau checkbox di dalam kartu ini dicentang, ubah warna border kartunya!' — nol baris JavaScript.",
    miniGlossary: [
      { term: "@container", meaning: "Mengubah style elemen berdasarkan lebar container induknya, bukan lebar layar." },
      { term: "subgrid", meaning: "Membuat elemen anak ikut jalur grid induknya agar header/footer antar kartu sejajar." },
      { term: ":has()", meaning: "Parent selector native CSS untuk styling wadah berdasarkan kondisi elemen anaknya." },
    ],
    deepNotes:
      "Untuk animasi UI yang mulus 60fps di HP kelas menengah, animasikan hanya `transform` dan `opacity` serta bungkus dengan `@media (prefers-reduced-motion: reduce)`.",
    workbench: {
      mode: "web",
      title: "Lab Live: Kartu Adaptif dengan `:has()` & Transisi GPU-Safe",
      instructions:
        "Klik checkbox di preview kanan — perhatikan border & latar kartu langsung berubah murni lewat CSS `:has()` tanpa JavaScript! Coba ubah warna border saat aktif.",
      starterCode: `<div class="wrap">
  <label class="task-card">
    <input type="checkbox" checked />
    <div>
      <strong>Belajar CSS Subgrid &amp; @container</strong>
      <p>Centang kotak ini — styling berubah murni lewat CSS :has()!</p>
    </div>
  </label>
  <label class="task-card">
    <input type="checkbox" />
    <div>
      <strong>Uji Animasi GPU-Safe</strong>
      <p>Hanya transform &amp; opacity agar tetap mulus 60fps.</p>
    </div>
  </label>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 16px; background: #f5f7f9; }
.wrap { display: grid; gap: 12px; }
.task-card {
  display: flex; gap: 12px; align-items: flex-start; padding: 14px;
  border-radius: 14px; border: 2px solid #cbd5e1; background: #fff;
  cursor: pointer; transition: transform 180ms ease, border-color 180ms ease;
}
.task-card:hover { transform: translateY(-2px); }
.task-card:has(input:checked) {
  border-color: #0f766e; background: #e6f4f1;
}
.task-card p { margin: 4px 0 0; font-size: 13px; color: #475569; }`,
      solutionCode: `.task-card:has(input:checked) { border-color: #0f766e; background: #e6f4f1; }`,
    },
  },
  "es-modules-npm-vite-tooling": {
    youtubeUrl: "https://www.youtube.com/watch?v=do62-z3z6FM",
    youtubeTitle: "Vite Crash Course – Modern Frontend Build Tool & npm Tooling (2025)",
    youtubeChannel: "freeCodeCamp.org",
    youtubeDuration: "40 mnt · Rilis 2025",
    intuition:
      "`package.json` itu daftar resep belanjaan; `package-lock.json` itu struk eksak merek dan gramasi tiap bahan biar masakan di laptop kamu dan server CI rasanya persis sama; sedangkan **Vite** itu koki kilat yang langsung menyajikan bahan mentah saat latihan (dev) dan membungkusnya ramping saat dijual (build).",
    miniGlossary: [
      { term: "SemVer (^ vs ~)", meaning: "`^1.2.3` izinkan update minor/patch (`<2.0.0`); `~1.2.3` hanya patch (`<1.3.0`)." },
      { term: "npm ci", meaning: "Install bersih & deterministik langsung dari `package-lock.json` — wajib dipakai di CI/CD." },
      { term: "Tree-Shaking", meaning: "Proses bundler membuang fungsi tak terpakai agar ukuran JS produksi minimal." },
    ],
    deepNotes:
      "Jangan pernah meng-commit `node_modules/` ke Git, tapi **selalu commit `package-lock.json`** agar tim dan server CI menginstall versi paket yang persis sama.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Checker Semantic Versioning (^ vs ~)",
      instructions:
        "Uji apakah versi kandidat `2.5.0` atau `3.0.0` cocok dengan rentang SemVer `^2.3.1` dan `~2.3.1`.",
      starterCode: `function parseVer(v) { return v.replace(/^[\\^~]/, "").split(".").map(Number); }

function isAllowed(range, candidate) {
  const [rMaj, rMin, rPat] = parseVer(range);
  const [cMaj, cMin, cPat] = parseVer(candidate);
  if (range.startsWith("^")) return cMaj === rMaj && (cMin > rMin || (cMin === rMin && cPat >= rPat));
  if (range.startsWith("~")) return cMaj === rMaj && cMin === rMin && cPat >= rPat;
  return cMaj === rMaj && cMin === rMin && cPat === rPat;
}

console.log("^2.3.1 allows 2.8.0?", isAllowed("^2.3.1", "2.8.0"));
console.log("^2.3.1 allows 3.0.0?", isAllowed("^2.3.1", "3.0.0"));
console.log("~2.3.1 allows 2.4.0?", isAllowed("~2.3.1", "2.4.0"));
console.log("~2.3.1 allows 2.3.9?", isAllowed("~2.3.1", "2.3.9"));`,
      solutionCode: `// ^ mengunci MAJOR, ~ mengunci MAJOR.MINOR.`,
      expectedChecks: ["true", "false"],
    },
  },
  "state-management-tanstack-query-abortcontroller": {
    youtubeUrl: "https://www.youtube.com/watch?v=mqV5OvbyXcM",
    youtubeTitle: "TanStack Query Full Course 2026 | Caching, Mutations & Server State",
    youtubeChannel: "PedroTech",
    youtubeDuration: "41 mnt · Rilis 2026",
    intuition:
      "Jangan campur isi kulkas supermarket (**Server State** — data API yang bisa berubah oleh user lain) ke dalam tas pribadimu (**Client State** — tema gelap, modal terbuka). Dan kalau hasil pencarian suka ketukar-tukar gara-gara koneksi lambat, **jangan pakai `setTimeout`** — batalkan request lama dengan **`AbortController`**!",
    miniGlossary: [
      { term: "Server State", meaning: "Data milik server/DB yang butuh cache, refetch, dan deduplikasi (TanStack Query / RSC)." },
      { term: "Client UI State", meaning: "State lokal UI seperti tema, drawer, filter form (useState / Context / Zustand)." },
      { term: "AbortController", meaning: "Web API standar untuk membatalkan fetch lama agar tidak menimpa hasil terbaru." },
    ],
    deepNotes:
      "Taruh filter pencarian dan nomor halaman di **URL query params** (`?q=react&page=2`) sebelum memutuskan membuat store global tambahan.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Simulasi Race Condition vs Guard Request ID / Abort",
      instructions:
        "Jalankan simulasi dua request async (request pertama lebih lambat dari kedua) dan lihat bagaimana guard pembatalan mencegah hasil lama menimpa state terbaru!",
      starterCode: `let activeRequestId = 0;
let uiResult = "";

async function simulateSearch(query, delayMs) {
  const myId = ++activeRequestId;
  await new Promise((r) => setTimeout(r, delayMs));
  if (myId !== activeRequestId) {
    console.log("ABORTED stale response untuk:", query);
    return;
  }
  uiResult = "Hasil untuk: " + query;
  console.log("APPLIED fresh response:", uiResult);
}

simulateSearch("sql", 120);   // Lebih lambat!
simulateSearch("react", 30);  // Lebih cepat & lebih baru!`,
      solutionCode: `// Request lama ('sql') otomatis diabaikan sehingga UI selalu menampilkan hasil 'react'.`,
      expectedChecks: ["APPLIED fresh response: Hasil untuk: react", "ABORTED stale response untuk: sql"],
    },
  },
  "frontend-performance-core-web-vitals": {
    youtubeUrl: "https://www.youtube.com/watch?v=cGiSr0MilsI",
    youtubeTitle: "Core Web Vitals Explained: LCP, INP & CLS (2026)",
    youtubeChannel: "I Code It",
    youtubeDuration: "15 mnt · Rilis 2026",
    intuition:
      "Bayangkan masuk toko: **LCP** itu seberapa cepat rak barang utama kelihatan (target <= 2,5 detik), **INP** itu seberapa cepat pelayan merespons saat dipanggil (<= 200ms), dan **CLS** itu apakah lantai tokonya tiba-tiba geser waktu kamu mau pencet tombol (<= 0,1)!",
    miniGlossary: [
      { term: "LCP", meaning: "Largest Contentful Paint: waktu elemen visual terbesar di viewport selesai tampil (<= 2.5s)." },
      { term: "INP", meaning: "Interaction to Next Paint: jeda dari klik/ketik user sampai layar merespons (<= 200ms)." },
      { term: "CLS", meaning: "Cumulative Layout Shift: skor loncatan layout tak terduga saat memuat aset (<= 0.1)." },
    ],
    deepNotes:
      "Di Next.js App Router, biarkan komponen non-interaktif tetap menjadi Server Component (0 KB JS client) dan lazy-load editor/chart berat dengan `next/dynamic`.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Auditor Ambang Core Web Vitals",
      instructions:
        "Jalankan evaluator metrik untuk 2 halaman dan perbaiki skor halaman `landing` yang masih buruk di CLS (`0.28`) dan LCP (`3.4s`)!",
      starterCode: `function evaluateCWV(page, { lcpSec, inpMs, cls }) {
  const status = {
    lcp: lcpSec <= 2.5 ? "GOOD" : "NEEDS_WORK",
    inp: inpMs <= 200 ? "GOOD" : "NEEDS_WORK",
    cls: cls <= 0.1 ? "GOOD" : "NEEDS_WORK",
  };
  const passed = Object.values(status).every((v) => v === "GOOD");
  console.log(page, status, "=>", passed ? "PASS" : "FAIL");
}

evaluateCWV("dashboard", { lcpSec: 1.6, inpMs: 85, cls: 0.02 });
evaluateCWV("landing", { lcpSec: 3.4, inpMs: 140, cls: 0.28 });`,
      solutionCode: `// Optimasi gambar hero (WebP + preload) menurunkan LCP; memberi width/height tetap menurunkan CLS ke ~0.`,
      expectedChecks: ["dashboard", "PASS"],
    },
  },
  "orm-prisma-drizzle-migrations-pooling": {
    youtubeUrl: "https://www.youtube.com/watch?v=-_nz4q_Cyr4",
    youtubeTitle: "Prisma ORM in One Video: Setup, Migrations, CRUD & Best Practices (2025)",
    youtubeChannel: "Thapa Technical",
    youtubeDuration: "41 mnt · Rilis 2025",
    intuition:
      "**Schema Migration** itu seperti riwayat Git tapi khusus untuk struktur tabel database: setiap perubahan kolom dicatat rapi dalam file bernomor sehingga laptopmu, staging, dan server produksi punya struktur tabel identik tanpa pernah menimpa data pelanggan.",
    miniGlossary: [
      { term: "Migration File", meaning: "Skrip DDL bernomor di Git untuk melacak perubahan struktur database secara deterministik." },
      { term: "Expand-and-Contract", meaning: "Pola migrasi zero-downtime: tambah kolom baru dulu -> backfill -> hapus kolom lama nanti." },
      { term: "Connection Pooling", meaning: "Mendaur ulang koneksi DB agar ratusan request serentak tidak membuat PostgreSQL kehabisan RAM." },
    ],
    deepNotes:
      "Jangan pernah menjalankan `migrate:fresh` atau `prisma db push --force-reset` di produksi — gunakan selalu `prisma migrate deploy` / SQL migration non-destruktif.",
    workbench: {
      mode: "sql",
      title: "Lab SQL Live: Audit Indeks & Struktur Tabel di SQL Sandbox",
      instructions:
        "Jalankan query untuk menginspeksi seluruh tabel dan index aktif di database sandbox, lalu uji `EXPLAIN QUERY PLAN` untuk memastikan query memakai index!",
      starterCode: `SELECT type, name, tbl_name
FROM sqlite_master
WHERE type IN ('table', 'index')
ORDER BY type, name;`,
      solutionCode: `EXPLAIN QUERY PLAN
SELECT id, title, price FROM courses WHERE difficulty = 'beginner';`,
    },
  },
  "mongodb-document-modeling-nosql": {
    youtubeUrl: "https://www.youtube.com/watch?v=9tkDwRAF58Q",
    youtubeTitle: "The Ultimate Beginner's Guide to MongoDB: Document Model & Schemas (2026)",
    youtubeChannel: "MongoDB for Developers",
    youtubeDuration: "30 mnt · Rilis 2026",
    intuition:
      "Bayangkan mengemas barang untuk piknik: sendok-garpu dan isi bekal ditaruh jadi satu kotak (**Embedding** — jumlahnya terbatas & selalu dipakai bareng), tapi jangan coba masukkan seluruh supermarket ke dalam kotak bekal (**Unbounded Array** -> pisah jadi **Referencing** di koleksi lain!).",
    miniGlossary: [
      { term: "Embedding", meaning: "Menyimpan sub-dokumen di dalam dokumen induk (ideal untuk relasi 1-ke-sedikit yang dibaca bareng)." },
      { term: "Referencing", meaning: "Menyimpan ID referensi antar koleksi (wajib untuk relasi 1-ke-jutaan seperti komentar/log)." },
      { term: "16 MB BSON Limit", meaning: "Batas ukuran maksimal 1 dokumen MongoDB — penyebab utama anti-pattern array tak terbatas." },
    ],
    deepNotes:
      "Gunakan PostgreSQL (dengan dukungan `JSONB`) sebagai default untuk aplikasi sarat relasi & transaksi ACID; pilih MongoDB untuk dokumen super heterogen atau event ingestion fleksibel.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Pemilih Strategi Embedding vs Referencing MongoDB",
      instructions:
        "Uji fungsi pemilih pola pemodelan dokumen untuk 3 kasus nyata (alamat order, jutaan log aktivitas, dan 5 tag artikel).",
      starterCode: `function chooseMongoPattern({ maxChildren, readTogether, updatedIndependently }) {
  if (maxChildren > 500 || updatedIndependently) return "REFERENCING (Koleksi Terpisah)";
  if (readTogether) return "EMBEDDING (Di Dalam Dokumen Induk)";
  return "HYBRID / SUBSET PATTERN";
}

console.log("Item dalam 1 Invoice:", chooseMongoPattern({ maxChildren: 20, readTogether: true, updatedIndependently: false }));
console.log("Followers Artis (2jt):", chooseMongoPattern({ maxChildren: 2000000, readTogether: false, updatedIndependently: true }));
console.log("Tags Artikel (5):", chooseMongoPattern({ maxChildren: 5, readTogether: true, updatedIndependently: false }));`,
      solutionCode: `// Relasi tak terbatas (unbounded) wajib pakai Referencing agar tidak menembus batas 16 MB.`,
      expectedChecks: ["EMBEDDING", "REFERENCING"],
    },
  },
  "spec-driven-development-design-patterns": {
    youtubeUrl: "https://www.youtube.com/watch?v=K7iVBAQHN8I",
    youtubeTitle: "SOLID Principles, Spec-Driven Engineering & Clean Modularity (2026)",
    youtubeChannel: "Neural Download",
    youtubeDuration: "6 mnt · Rilis 2026",
    intuition:
      "**Spec-Driven Development** itu seperti bikin denah rumah 1 halaman sebelum tukang (atau AI coding agent) mulai menumpuk bata — hemat waktu bongkar-pasang. Dan **Dependency Injection** itu seperti colokan listrik universal: kamu bisa mencolok charger asli di produksi atau tester dummy saat unit test tanpa membongkar dinding!",
    miniGlossary: [
      { term: "Spec-Driven Dev", meaning: "Menulis kontrak fitur, skema data, dan acceptance criteria sebelum menulis kode." },
      { term: "Dependency Injection", meaning: "Menyuntikkan dependency sebagai parameter agar modul longgar dan mudah dites." },
      { term: "Blameless Review", meaning: "Code review objektif yang membahas kode & solusi tanpa menyerang pembuatnya." },
    ],
    deepNotes:
      "Terapkan 3 pola paling pragmatis di fullstack — Service/Repository Layer, Dependency Injection, dan Strategy Pattern — tanpa over-engineering.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Strategy Pattern + Dependency Injection untuk Kalkulasi Diskon",
      instructions:
        "Tambahkan strategi `memberVip` (diskon 20%) lalu suntikkan ke `calculateCheckout(subtotal, strategy)` tanpa mengubah fungsi checkout-nya!",
      starterCode: `const strategies = {
  regular: (total) => total,
  promo10: (total) => Math.round(total * 0.9),
  memberVip: (total) => Math.round(total * 0.8),
};

function calculateCheckout(subtotal, discountFn) {
  if (subtotal < 0) throw new Error("Subtotal tidak valid");
  return discountFn(subtotal);
}

console.log("Regular:", calculateCheckout(200000, strategies.regular));
console.log("Promo 10%:", calculateCheckout(200000, strategies.promo10));
console.log("Member VIP:", calculateCheckout(200000, strategies.memberVip));`,
      solutionCode: `// Fungsi calculateCheckout terbuka untuk strategi baru tanpa if-else bertingkat (Open/Closed Principle).`,
      expectedChecks: ["180000", "160000"],
    },
  },
  "fullstack-payment-deployment-launch": {
    youtubeUrl: "https://www.youtube.com/watch?v=vCIsrOGNhas",
    youtubeTitle: "Next.js 16 Full Course 2026 | Build & Deploy Production Full-Stack App",
    youtubeChannel: "PedroTech & MongoDB",
    youtubeDuration: "5 jam 34 mnt · Rilis 2026",
    intuition:
      "Deploy aplikasi pertama kali itu ibarat membuka toko di hari grand opening: pastikan kasir punya aturan status jelas (**State Machine**: pesanan yang sudah dibatalkan nggak boleh tiba-tiba berubah jadi terkirim), pintu belakang terkunci (`APP_DEBUG=false`), CCTV menyala (monitoring `/api/health`), dan kunci cadangan aman (**Backup 3-2-1**).",
    miniGlossary: [
      { term: "State Machine", meaning: "Daftar transisi status bisnis yang sah agar status pesanan tidak lompat/korup." },
      { term: "Smoke Test", meaning: "Uji cepat alur kritis (login -> aksi inti -> F5 reload) sesaat setelah deploy produksi." },
      { term: "Rollback Plan", meaning: "Langkah 1-perintah kembali ke versi stabil sebelumnya jika rilis baru memicu error 5xx." },
    ],
    deepNotes:
      "Untuk portofolio magang & technical interview, siapkan cerita 5 menit: masalah nyata -> ERD & arsitektur -> 1 bug produksi tersulit yang berhasil kamu selesaikan.",
    workbench: {
      mode: "js",
      title: "Lab Mini: Order State Machine Anti-Bug Webhook Telat",
      instructions:
        "Uji transisi status pesanan: pastikan `pending -> paid -> fulfilled` diizinkan, sementara `cancelled -> paid` (webhook telat) ditolak!",
      starterCode: `const TRANSITIONS = {
  pending: ["paid", "cancelled"],
  paid: ["fulfilled", "refunded"],
  fulfilled: ["refunded"],
  cancelled: [],
  refunded: [],
};

function moveOrder(from, to) {
  const allowed = (TRANSITIONS[from] || []).includes(to);
  return allowed ? { ok: true, status: to } : { ok: false, error: "Transisi ilegal: " + from + " -> " + to };
}

console.log(moveOrder("pending", "paid"));
console.log(moveOrder("paid", "fulfilled"));
console.log(moveOrder("cancelled", "paid"));`,
      solutionCode: `// Transisi ilegal ditolak tegas dan bisa diteruskan ke alert refund otomatis.`,
      expectedChecks: ["Transisi ilegal: cancelled -> paid"],
    },
  },
};
