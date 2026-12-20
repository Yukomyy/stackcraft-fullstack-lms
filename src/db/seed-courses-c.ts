import type { SeedCourseInput, SeedModuleInput } from "@/db/seed-courses-a";

/**
 * Fullstack Mastery Expansion (Audit-Driven):
 * - 3 brand-new courses covering Real-Time/Object Storage/OAuth/GraphQL,
 *   System Design & Scalability Architecture, and Cloud AWS/Terraform/Ansible/Monitoring.
 * - 8 gap-closing lessons appended as clean modules inside existing core courses
 *   so total curriculum reaches 17 complete courses & 70 full 12-section lessons.
 */
export const SEED_COURSES_PART_C: SeedCourseInput[] = [
  // COURSE 15 (TRACK 06): REAL-TIME, OBJECT STORAGE, OAUTH 2.0 & API CONTRACTS
  {
    categorySlug: "backend-development",
    title: "API Lanjutan: Real-Time WebSockets, Object Storage S3, OAuth 2.0 & GraphQL",
    slug: "backend-realtime-storage-oauth-graphql",
    summary:
      "Kuasai fitur backend skala produksi yang wajib ada di aplikasi modern: WebSockets/SSE, upload file aman ke S3/R2, OAuth 2.0 + Refresh Token Rotation, OpenAPI, GraphQL, dan Webhook idempoten.",
    description:
      "Banyak aplikasi fullstack gagal naik kelas dari CRUD sederhana ke produk nyata karena belum menguasai komunikasi real-time, penyimpanan file biner terpisah (Object Storage), autentikasi OAuth 2.0, serta integrasi webhook pembayaran. Kursus ini menutup celah tersebut dengan pola produksi siap pakai.",
    thumbnailStyle: "backend-advanced",
    difficulty: "advanced",
    prerequisites: [
      "Backend REST API dengan Node.js, Express & Auth",
      "Database Engineering: ERD, SQL Joins, Indexing & Redis",
    ],
    outcomes: [
      "Memilih tepat antara HTTP Polling, Server-Sent Events (SSE), dan WebSockets untuk fitur real-time.",
      "Merancang upload file aman menggunakan Presigned URL ke Object Storage (S3/R2) tanpa membebani server atau database.",
      "Mengimplementasikan OAuth 2.0 + Refresh Token Rotation dan Rate Limiting untuk melindungi API.",
      "Membuat kontrak OpenAPI/Swagger, memahami trade-off REST vs GraphQL, dan memverifikasi Webhook pembayaran dengan HMAC + Idempotency Key.",
    ],
    stack: ["WebSockets", "SSE", "S3 / R2", "OAuth 2.0", "OpenAPI", "GraphQL"],
    tags: ["Real-Time", "Object Storage", "OAuth 2.0", "Webhooks", "GraphQL"],
    finalProjectSummary:
      "Membangun fitur kolaborasi real-time (notifikasi live SSE/WebSocket), upload lampiran aman via Presigned URL, dan endpoint webhook pembayaran terverifikasi HMAC.",
    modules: [
      {
        title: "Modul 1: Komunikasi Real-Time & Object Storage Produksi",
        description: "Streaming event real-time dan penyimpanan file biner yang skalabel.",
        lessons: [
          {
            title: "WebSockets, Server-Sent Events (SSE) & Polling: Arsitektur Real-Time",
            slug: "websockets-sse-realtime-architecture",
            summary:
              "Memilih protokol real-time yang paling hemat resource sesuai arah aliran data (1-arah vs 2-arah).",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["mdn", "nodejs"],
            content: {
              learningObjective:
                "Mampu memilih secara tepat antara Short Polling, SSE, dan WebSockets serta memahami cara scaling koneksi real-time dengan Redis Pub/Sub.",
              introduction:
                "Tidak semua fitur live butuh WebSockets. Memakai WebSockets untuk sekadar live progress bar atau notifikasi satu arah sering menambah kompleksitas auth dan reconnect yang tidak perlu.",
              mainExplanation:
                "Ada tiga pola utama pembaruan data live di web: **Short/Long Polling** (client bertanya berkala lewat HTTP biasa — paling simpel tapi boros request), **Server-Sent Events / SSE** (koneksi HTTP satu arah dari server ke browser dengan auto-reconnect bawaan — ideal untuk AI streaming, notifikasi, dan dashboard live), serta **WebSockets** (koneksi TCP full-duplex dua arah berlatensi rendah — ideal untuk chat tim, multiplayer, atau kolaborasi dokumen). Saat server backend di-scale ke lebih dari satu instance, gunakan **Redis Pub/Sub** sebagai broker agar pesan dari server A tetap sampai ke client yang terhubung di server B.",
              conceptBreakdown: [
                {
                  title: "Server-Sent Events (SSE)",
                  detail:
                    "Berjalan di atas HTTP biasa dengan header `Content-Type: text/event-stream`, mendukung reconnect otomatis via `EventSource`, cocok untuk streaming AI & live feed.",
                },
                {
                  title: "WebSockets (Full-Duplex)",
                  detail:
                    "Komunikasi dua arah persisten (`ws://` / `wss://`); wajib menerapkan heartbeat ping/pong, autentikasi saat handshake, dan batas payload.",
                },
              ],
              practicalExample:
                "Streaming jawaban LLM dan notifikasi tiket helpdesk baru cukup memakai SSE, sedangkan fitur live chat 2 arah antara pembeli dan penjual memakai WebSockets + Redis Pub/Sub.",
              codeExample: {
                language: "typescript",
                filename: "sse-stream-route.ts",
                code: `export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(\`event: \${event}\\ndata: \${JSON.stringify(data)}\\n\\n\`)
        );
      };
      send("status", { connected: true, ts: Date.now() });
      const timer = setInterval(() => send("tick", { online: 42 }), 5000);
      setTimeout(() => {
        clearInterval(timer);
        controller.close();
      }, 30000);
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}`,
                explanation:
                  "Endpoint SSE bersih memakai Web Streams standar tanpa library eksternal, dengan format frame `event:` dan `data:` yang langsung dibaca `new EventSource()` di browser.",
              },
              stepByStep: [
                "Identifikasi apakah komunikasi cukup 1-arah (server -> client) atau wajib 2-arah berfrekuensi tinggi.",
                "Pilih SSE untuk 1-arah (notifikasi, AI streaming, live log); pilih WebSockets untuk 2-arah (chat, kolaborasi).",
                "Tambahkan autentikasi cookie/token saat handshake, heartbeat timeout, dan backoff reconnect di client.",
                "Gunakan Redis Pub/Sub bila menjalankan lebih dari 1 instance server agar broadcast tetap sinkron.",
              ],
              commonMistakes: [
                "Memakai WebSockets untuk semua fitur padahal SSE jauh lebih ringan dan ramah firewall/proxy.",
                "Lupa membersihkan interval/listener saat client memutus koneksi sehingga terjadi memory leak.",
                "Menyimpan daftar socket aktif hanya di variabel memori lokal saat server berjalan multi-instance.",
              ],
              bestPractices: [
                "Set `X-Accel-Buffering: no` di NGINX agar stream SSE tidak tertahan buffer proxy.",
                "Terapkan exponential backoff + jitter saat reconnect agar server tidak diserbu badai koneksi serentak.",
              ],
              exercise: {
                prompt:
                  "Tentukan pilihan protokol real-time untuk 3 fitur: (1) Chat tim 2-arah, (2) Streaming respons AI, (3) Cek status pembayaran setiap 5 detik selama 1 menit.",
                hint: "Cocokkan arah aliran data (1-arah vs 2-arah) dan durasi koneksi.",
                expectedOutcome:
                  "(1) WebSockets, (2) SSE, (3) Short Polling dengan timeout maksimum.",
              },
              summary:
                "Pilih alat paling sederhana yang memenuhi kebutuhan: SSE untuk stream satu arah, WebSockets untuk dua arah berlatensi rendah, dan Redis Pub/Sub untuk multi-instance scaling.",
              furtherReading: [
                {
                  title: "MDN — Server-Sent Events & WebSockets API",
                  url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events",
                  note: "Panduan resmi EventSource dan WebSockets di browser modern.",
                },
              ],
            },
          },
          {
            title: "Upload File Aman, Object Storage (S3/R2) & Presigned URL",
            slug: "file-upload-object-storage-s3-cdn",
            summary:
              "Simpan gambar, PDF, dan video di bucket Object Storage lewat Presigned URL — bukan di kolom BLOB database atau disk lokal server.",
            estimatedMinutes: 25,
            sourceKeys: ["aws", "owasp"],
            content: {
              learningObjective:
                "Mampu merancang arsitektur upload file skala produksi menggunakan Presigned URL, validasi MIME/ukuran ketat, dan pemisahan metadata SQL vs Object Storage.",
              introduction:
                "Menyimpan file upload langsung ke folder lokal server membuat file hilang saat container Docker direstart, sedangkan menyimpannya di kolom BLOB database membuat backup SQL membengkak dan RAM cepat habis.",
              mainExplanation:
                "Standar industri untuk menangani file biner (foto profil, invoice PDF, video) adalah **Object Storage** seperti AWS S3, Cloudflare R2, atau MinIO. Alih-alih menyalurkan file puluhan MB melewati server aplikasi (yang menyumbat bandwidth & RAM), backend cukup memverifikasi izin user, validasi ekstensi/MIME dan ukuran maksimum, lalu menerbitkan **Presigned PUT URL** berumur singkat (misal 60 detik). Browser mengunggah file langsung ke bucket Object Storage, sementara database SQL hanya menyimpan metadata ringan (`object_key`, `mime_type`, `size_bytes`, `owner_id`).",
              conceptBreakdown: [
                {
                  title: "Presigned URL Direct Upload",
                  detail:
                    "URL bertanda tangan kriptografis dengan izin terbatas (1 file, 1 tipe konten, expire 60 detik) sehingga browser bisa upload langsung ke S3/R2 tanpa membocorkan API key.",
                },
                {
                  title: "Strict Upload Hardening",
                  detail:
                    "Ganti nama file menjadi UUID acak (cegah path traversal `../`), batasi ukuran maksimum, periksa magic bytes/MIME, dan sajikan lewat domain/CDN terpisah.",
                },
              ],
              practicalExample:
                "Aplikasi showroom atau SaaS menyimpan foto kendaraan di bucket `s3://showroom-media/units/<uuid>.webp` di balik CDN, sementara tabel `units` di PostgreSQL hanya menyimpan `photo_key`.",
              codeExample: {
                language: "typescript",
                filename: "presigned-upload-policy.ts",
                code: `const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateUploadIntent(mime: string, sizeBytes: number) {
  if (!ALLOWED_MIME.has(mime)) {
    return { ok: false, error: "Tipe file tidak diizinkan." };
  }
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0 || sizeBytes > MAX_BYTES) {
    return { ok: false, error: "Ukuran file maksimal 5 MB." };
  }
  const ext = mime === "application/pdf" ? "pdf" : mime.split("/")[1];
  const objectKey = \`uploads/\${crypto.randomUUID()}.\${ext}\`;
  return { ok: true, objectKey, expiresInSeconds: 60 };
}`,
                explanation:
                  "Backend selalu memvalidasi whitelist MIME & ukuran file sebelum membuat `objectKey` berbasis UUID dan menandatangani Presigned URL.",
              },
              stepByStep: [
                "Client meminta izin upload (`POST /api/uploads/presign`) dengan mengirim `mimeType` dan `sizeBytes`.",
                "Server cek autentikasi, whitelist MIME, batas ukuran, lalu generate `objectKey` UUID + Presigned URL 60 detik.",
                "Client menjalankan `PUT` langsung ke Presigned URL, lalu konfirmasi ke server untuk menyimpan metadata `objectKey` ke SQL.",
                "Untuk file privat (KTP, invoice), selalu gunakan Presigned GET URL berumur pendek, jangan buat bucket publik.",
              ],
              commonMistakes: [
                "Memakai nama file asli dari user (`req.file.originalname`) yang rentan path traversal atau menimpa file milik user lain.",
                "Membuat seluruh bucket S3 berstatus public-read padahal berisi dokumen privat pengguna.",
                "Menyimpan gambar base64 langsung di kolom TEXT/BLOB database relasional.",
              ],
              bestPractices: [
                "Pisahkan bucket publik (avatar/thumbnail di balik CDN) dan bucket privat (invoice/dokumen akses via Presigned GET).",
                "Aktifkan lifecycle rule untuk membersihkan upload yang gagal dikonfirmasi setelah 24 jam.",
              ],
              exercise: {
                prompt:
                  "Tulis fungsi validasi upload yang menolak file `.svg` atau `.html` (risiko XSS) dan hanya mengizinkan `image/webp`, `image/png`, `image/jpeg` di bawah 2 MB.",
                hint: "Gunakan whitelist `Set<string>` — jangan memakai blacklist ekstensi.",
                expectedOutcome:
                  "Semua file berbahaya tertolak sebelum Presigned URL pernah diterbitkan.",
              },
              summary:
                "File biner masuk ke Object Storage (S3/R2) lewat Presigned URL ber-UUID, sementara database SQL hanya menyimpan metadata ringan.",
              furtherReading: [
                {
                  title: "OWASP File Upload Cheat Sheet",
                  url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html",
                  note: "Checklist keamanan upload file kelas industri.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Modul 2: OAuth 2.0, Kontrak API (OpenAPI/GraphQL) & Webhooks",
        description: "Autentikasi delegasi modern, dokumentasi kontrak API, dan integrasi webhook tahan gagal.",
        lessons: [
          {
            title: "OAuth 2.0, Social Login, Refresh Token Rotation & Rate Limiting",
            slug: "oauth2-refresh-token-rate-limiting",
            summary:
              "Memahami alur Authorization Code + PKCE, rotasi refresh token untuk deteksi pencurian sesi, dan rate limiting anti-abuse.",
            estimatedMinutes: 25,
            sourceKeys: ["owasp", "redis"],
            content: {
              learningObjective:
                "Mampu menjelaskan alur OAuth 2.0 Authorization Code + PKCE, menerapkan Refresh Token Rotation, dan melindungi endpoint dengan Sliding Window Rate Limiting.",
              introduction:
                "Saat pengguna mengklik 'Login dengan Google/GitHub', aplikasi tidak pernah menerima password Google mereka — melainkan menjalankan pertukaran kode aman berbasis OAuth 2.0 / OpenID Connect (OIDC).",
              mainExplanation:
                "Alur standar modern adalah **Authorization Code Flow + PKCE**: client mengarahkan user ke provider dengan parameter `state` (anti-CSRF) dan `code_challenge`, lalu setelah user menyetujui, backend menukar `code` + `code_verifier` untuk memperoleh `id_token` & `access_token`. Untuk sesi API jangka panjang, gunakan **Access Token berumur pendek (5–15 menit)** dikombinasikan dengan **Refresh Token di HttpOnly cookie** yang dirotasi setiap kali dipakai (*Refresh Token Rotation*): jika refresh token lama dipakai ulang oleh pencuri, seluruh keluarga token langsung dicabut. Lindungi juga endpoint login & API publik dengan **Rate Limiting** (misal di Redis) untuk menghentikan brute-force dan credential stuffing.",
              conceptBreakdown: [
                {
                  title: "PKCE & Parameter State",
                  detail:
                    "`state` mencegah Login CSRF, sedangkan `PKCE` (`code_verifier` -> `code_challenge`) memastikan authorization code tidak berguna bila dicegat pihak ketiga.",
                },
                {
                  title: "Refresh Token Reuse Detection",
                  detail:
                    "Setiap refresh menerbitkan token baru dan menandai token lama sudah dipakai; pemakaian ulang token lama langsung memicu revoke seluruh sesi user.",
                },
              ],
              practicalExample:
                "Aplikasi SPA/Mobile memakai access token 15 menit + refresh token rotasi 7 hari di HttpOnly cookie, sementara endpoint `/api/auth/login` dibatasi 5 percobaan per menit per IP+email.",
              codeExample: {
                language: "typescript",
                filename: "rate-limit-token-bucket.ts",
                code: `interface Bucket { tokens: number; lastRefill: number }
const buckets = new Map<string, Bucket>();

export function allowRequest(key: string, capacity = 10, refillPerSec = 1): boolean {
  const now = Date.now();
  const current = buckets.get(key) ?? { tokens: capacity, lastRefill: now };
  const elapsedSec = (now - current.lastRefill) / 1000;
  const refilled = Math.min(capacity, current.tokens + elapsedSec * refillPerSec);
  if (refilled < 1) {
    buckets.set(key, { tokens: refilled, lastRefill: now });
    return false;
  }
  buckets.set(key, { tokens: refilled - 1, lastRefill: now });
  return true;
}`,
                explanation:
                  "Algoritma Token Bucket mengizinkan burst singkat namun menahan spam berkelanjutan; di produksi multi-instance simpan state bucket di Redis.",
              },
              stepByStep: [
                "Verifikasi parameter `state` pada callback OAuth sebelum menukar authorization code.",
                "Validasi signature dan claim `aud`/`iss`/`exp` dari `id_token` OIDC di backend.",
                "Simpan hash refresh token di DB/Redis beserta `token_family_id` agar reuse langsung terdeteksi.",
                "Pasang rate limiter terpisah untuk endpoint auth (ketat) dan endpoint baca publik (lebih longgar).",
              ],
              commonMistakes: [
                "Menyimpan JWT atau Refresh Token di `localStorage` sehingga mudah dicuri jika terjadi XSS.",
                "Menerima `email` langsung dari body frontend setelah OAuth tanpa memverifikasi `id_token` di server.",
                "Membuat Access Token berlaku 30 hari tanpa mekanisme pencabutan (revocation).",
              ],
              bestPractices: [
                "Kirim respons HTTP `429 Too Many Requests` lengkap dengan header `Retry-After` saat limit tercapai.",
                "Gunakan library OIDC/OAuth teruji daripada menulis parser JWT kriptografi sendiri dari nol.",
              ],
              exercise: {
                prompt:
                  "Jelaskan apa yang harus dilakukan server jika Refresh Token A (yang sudah pernah dirotasi menjadi Token B) tiba-tiba dikirim lagi oleh sebuah client.",
                hint: "Anggap token sudah bocor dan sedang disalahgunakan.",
                expectedOutcome:
                  "Server langsung menolak request (401) dan mencabut seluruh token dalam `token_family_id` tersebut sehingga user diminta login ulang.",
              },
              summary:
                "OAuth 2.0 + PKCE mengamankan login delegasi, Refresh Token Rotation mendeteksi pencurian sesi, dan Rate Limiting menghentikan brute-force sejak gerbang API.",
              furtherReading: [
                {
                  title: "OWASP OAuth 2.0 & Session Management",
                  url: "https://owasp.org/www-project-top-ten/",
                  note: "Panduan resmi pencegahan broken authentication.",
                },
              ],
            },
          },
          {
            title: "OpenAPI/Swagger, GraphQL vs REST & Payment Webhook Idempotency",
            slug: "openapi-graphql-webhooks-idempotency",
            summary:
              "Merancang kontrak API yang terdokumentasi otomatis, tahu kapan memilih REST vs GraphQL, dan menerima webhook pembayaran dengan verifikasi HMAC + Idempotency Key.",
            estimatedMinutes: 25,
            sourceKeys: ["openapi", "graphql"],
            content: {
              learningObjective:
                "Mampu menulis kontrak OpenAPI, membandingkan trade-off REST vs GraphQL vs tRPC, serta mengamankan handler Webhook dengan verifikasi signature HMAC dan idempotency.",
              introduction:
                "Frontend dan backend sering bentrok karena kontrak JSON hanya dicatat di chat, dan sistem pembayaran sering memproses saldo ganda karena webhook payment gateway terkirim dua kali saat jaringan tidak stabil.",
              mainExplanation:
                "**OpenAPI (Swagger)** mendefinisikan endpoint, schema request/response, dan kode error dalam satu spesifikasi YAML/JSON yang langsung menghasilkan dokumentasi interaktif dan TypeScript SDK otomatis. Untuk gaya API: pilih **REST + OpenAPI** sebagai default (sederhana, mudah di-cache CDN/HTTP), pilih **tRPC** untuk monorepo TypeScript end-to-end, dan pilih **GraphQL** bila banyak client berbeda (web, iOS, Android) membutuhkan kombinasi field relasional kompleks tanpa over-fetching. Saat menerima **Webhook** (Midtrans, Xendit, Stripe, GitHub), selalu lakukan 3 langkah wajib: (1) verifikasi signature **HMAC-SHA256** menggunakan raw body + `timingSafeEqual`, (2) simpan `event_id` pada tabel unik untuk **Idempotency** agar pengiriman ulang tidak memicu efek ganda, dan (3) kembalikan `200 OK` cepat lalu proses pekerjaan berat di queue.",
              conceptBreakdown: [
                {
                  title: "REST vs GraphQL vs tRPC",
                  detail:
                    "REST unggul di caching HTTP & kesederhanaan; GraphQL unggul di query fleksibel lintas banyak client tapi butuh perlindungan query depth/N+1; tRPC unggul di DX monorepo TS.",
                },
                {
                  title: "Webhook HMAC + Idempotency",
                  detail:
                    "Webhook publik bisa dipalsukan siapa saja jika signature tidak diverifikasi, dan pasti terkirim >1 kali saat retry sehingga handler wajib idempoten.",
                },
              ],
              practicalExample:
                "Endpoint `/api/webhooks/payment` memeriksa header `x-signature` memakai HMAC secret, lalu `INSERT OR IGNORE INTO processed_webhooks(event_id)` dalam transaksi database bersama update status order.",
              codeExample: {
                language: "typescript",
                filename: "webhook-handler.ts",
                code: `import crypto from "node:crypto";

export function verifyWebhookSignature(rawBody: string, headerSig: string, secret: string): boolean {
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(headerSig, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`,
                explanation:
                  "Verifikasi memakai `rawBody` (bukan JSON yang sudah di-parse ulang) dan `crypto.timingSafeEqual` untuk mencegah timing attack.",
              },
              stepByStep: [
                "Definisikan skema OpenAPI / Zod untuk setiap endpoint agar kontrak frontend-backend selalu sinkron.",
                "Untuk webhook eksternal, baca raw body request sebelum JSON parsing agar hash HMAC cocok.",
                "Bungkus pencatatan `event_id` unik dan mutasi saldo/status pesanan dalam satu transaksi SQL (ACID).",
                "Jika `event_id` sudah pernah diproses, langsung balas `200 OK` tanpa mengulangi mutasi.",
              ],
              commonMistakes: [
                "Memproses pembayaran hanya berdasarkan redirect browser (`?status=paid`) tanpa memverifikasi webhook dari server payment gateway.",
                "Memakai `===` biasa untuk membandingkan signature HMAC alih-alih `timingSafeEqual`.",
                "Memakai GraphQL di aplikasi CRUD kecil tanpa DataLoader sehingga memicu ratusan query N+1.",
              ],
              bestPractices: [
                "Generate tipe TypeScript klien langsung dari OpenAPI spec agar perubahan field API langsung ketahuan saat compile.",
                "Selalu tambahkan timestamp window (misal max 5 menit) pada verifikasi webhook untuk mencegah replay attack.",
              ],
              exercise: {
                prompt:
                  "Apa yang terjadi jika payment gateway mengirim webhook `order.paid` dengan `event_id: evt_99` dua kali berturut-turut, dan bagaimana memastikan kredit user hanya bertambah sekali?",
                hint: "Gunakan constraint `UNIQUE(event_id)` dalam satu transaksi database bersama penambahan saldo.",
                expectedOutcome:
                  "Pengiriman pertama mencatat `evt_99` + menambah kredit; pengiriman kedua mendeteksi duplikat dan mengembalikan `200 OK` tanpa mutasi ulang.",
              },
              summary:
                "Kontrak API eksplisit (OpenAPI/GraphQL) menghilangkan miskomunikasi tim, sedangkan HMAC + Idempotency Key menjaga integrasi webhook tetap aman dan anti-duplikat.",
              furtherReading: [
                {
                  title: "OpenAPI Specification & GraphQL Learn",
                  url: "https://swagger.io/specification/",
                  note: "Spesifikasi standar industri untuk kontrak API.",
                },
              ],
            },
          },
        ],
      },
    ],
  },

  // COURSE 16 (TRACK 08): SYSTEM DESIGN, SCALABILITY & PRODUCTION ARCHITECTURE
  {
    categorySlug: "software-engineering",
    title: "System Design, Skalabilitas & Arsitektur Produksi (20 Konsep Inti)",
    slug: "system-design-scalability-architecture",
    summary:
      "Kuasai 20 blok bangunan System Design: Modular Monolith vs Microservices, Load Balancer, CDN, Caching, DB Scaling, Message Queues, Observability & ISO 14764 Maintenance.",
    description:
      "Menulis fitur yang jalan di localhost barulah separuh perjalanan Fullstack Engineer. Kursus ini membahas 20 konsep inti System Design, 6 pilar Software Quality, strategi caching dan scaling database, queue asinkron, hingga observability serta standar maintenance produksi.",
    thumbnailStyle: "system-design",
    difficulty: "advanced",
    prerequisites: [
      "Backend REST API dengan Node.js, Express & Auth",
      "Database Engineering: ERD, SQL Joins, Indexing & Redis",
    ],
    outcomes: [
      "Memilih secara rasional antara Modular Monolith dan Microservices tanpa terjebak over-engineering.",
      "Merancang arsitektur Load Balancing, API Gateway, CDN, Redis Cache-Aside, dan Database Read Replicas.",
      "Menggunakan Message Queues, Dead-Letter Queue (DLQ), Retry + Backoff, dan Circuit Breaker untuk keandalan sistem.",
      "Menerapkan 3 pilar Observability (Logs, Metrics, Traces), Incident Postmortem, dan 4 jenis Software Maintenance ISO/IEC 14764.",
    ],
    stack: ["System Design", "Load Balancer", "CDN", "Redis", "Queues", "Observability"],
    tags: ["System Design", "Scalability", "Architecture", "Observability", "ISO-14764"],
    finalProjectSummary:
      "Merancang dokumen RFC arsitektur produksi (diagram komponen, strategi cache, queue, SLA, dan observability) untuk aplikasi berkapasitas 10.000 pengguna aktif harian.",
    modules: [
      {
        title: "Modul 1: Arsitektur Layanan, Load Balancing & Scaling Data",
        description: "Memilih bentuk arsitektur yang tepat dan mempercepat pembacaan data di skala besar.",
        lessons: [
          {
            title: "Modular Monolith vs Microservices, Load Balancing & API Gateway",
            slug: "monolith-microservices-load-balancing",
            summary:
              "Kenapa Modular Monolith adalah titik awal terbaik, serta peran Reverse Proxy, Load Balancer, dan API Gateway.",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["nginx", "roadmapsh"],
            content: {
              learningObjective:
                "Mampu mengevaluasi trade-off Modular Monolith vs Microservices serta merancang distribusi traffic lewat Load Balancer dan API Gateway.",
              introduction:
                "Kesalahan paling mahal di startup maupun proyek baru adalah memecah aplikasi kecil menjadi 10 microservices sejak hari pertama — hasilnya latensi jaringan meningkat, deployment rumit, dan debugging melambat.",
              mainExplanation:
                "**Modular Monolith** menggabungkan seluruh domain (`auth`, `orders`, `catalog`, `billing`) dalam satu unit deployment dengan batas modul kode yang tegas. Ini meminimalkan biaya operasional dan menjaga transaksi database tetap sederhana (ACID). Ketika traffic meningkat, lakukan *horizontal scaling* dengan menjalankan beberapa instance aplikasi stateless di belakang **Load Balancer** (Round Robin / Least Connections + health check `/api/health`) serta **API Gateway** yang menangani SSL termination, rate limiting, dan routing terpusat. Pecah ke **Microservices** hanya bila ada tim independen besar atau kebutuhan scaling/teknologi yang benar-benar bertolak belakang antar domain.",
              conceptBreakdown: [
                {
                  title: "Stateless App + Load Balancer",
                  detail:
                    "Jangan simpan session/file di memori lokal server agar Load Balancer bebas mengirim request ke instance mana pun; taruh session di DB/Redis.",
                },
                {
                  title: "Modular Monolith First",
                  detail:
                    "Pisahkan folder & kontrak antar modul secara rapi di dalam 1 repo/deploy dulu — jauh lebih cepat dikembangkan dan mudah dipecah nanti jika benar-benar perlu.",
                },
              ],
              practicalExample:
                "3 container Next.js/Node stateless berdiri di belakang NGINX Load Balancer; seluruh session login tersimpan di PostgreSQL/Redis sehingga jika 1 container restart, pengguna tidak logout.",
              codeExample: {
                language: "nginx",
                filename: "load-balancer.conf",
                code: `upstream app_pool {
    least_conn;
    server 10.0.1.11:3005 max_fails=3 fail_timeout=15s;
    server 10.0.1.12:3005 max_fails=3 fail_timeout=15s;
}

server {
    listen 443 ssl http2;
    location / {
        proxy_pass http://app_pool;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Host $host;
    }
}`,
                explanation:
                  "Konfigurasi NGINX upstream `least_conn` mengarahkan traffic ke server paling longgar dan otomatis menyingkirkan instance yang gagal merespons 3 kali.",
              },
              stepByStep: [
                "Bangun kode dengan batas modul jelas (`modules/auth`, `modules/orders`) dalam satu Modular Monolith.",
                "Pastikan aplikasi 100% stateless: pindahkan session ke Redis/DB dan file ke Object Storage S3/R2.",
                "Sediakan endpoint `/api/health` ringan agar Load Balancer bisa mengecek kesehatan tiap instance.",
                "Ukur bottleneck nyata sebelum mempertimbangkan ekstraksi service terpisah.",
              ],
              commonMistakes: [
                "Mengadopsi microservices hanya karena tren padahal tim baru 1–5 orang.",
                "Menyimpan state sesi di RAM aplikasi lalu bingung kenapa user terus ter-logout saat pakai 2 server.",
              ],
              bestPractices: [
                "Terapkan batas modul via interface/service layer agar domain tidak saling query langsung ke tabel internal domain lain.",
                "Selalu aktifkan graceful shutdown (`SIGTERM`) agar request yang sedang berjalan diselesaikan sebelum container mati.",
              ],
              exercise: {
                prompt:
                  "Sebuah tim beranggotakan 3 developer membangun platform LMS dengan target 5.000 user aktif. Pilih arsitektur awal yang tepat dan jelaskan cara scaling-nya saat traffic ujian naik 5x.",
                hint: "Mulai dari Modular Monolith stateless + Load Balancer + Read Replica/Cache.",
                expectedOutcome:
                  "Modular Monolith stateless di belakang Load Balancer + Redis cache + connection pooling, tanpa overhead microservices.",
              },
              summary:
                "Mulailah dari Modular Monolith yang stateless di belakang Load Balancer dan API Gateway; pecah menjadi microservices hanya saat skala tim dan beban benar-benar menuntutnya.",
              furtherReading: [
                {
                  title: "NGINX Load Balancing Guide",
                  url: "https://nginx.org/en/docs/http/load_balancing.html",
                  note: "Dokumentasi resmi algoritma load balancing NGINX.",
                },
              ],
            },
          },
          {
            title: "Strategi Caching (CDN & Redis) & Database Scaling (Read Replicas & Pooling)",
            slug: "caching-cdn-database-scaling",
            summary:
              "Pola Cache-Aside, cache invalidation yang aman, pemanfaatan CDN di edge, connection pooling, dan read replicas.",
            estimatedMinutes: 25,
            sourceKeys: ["redis", "postgres"],
            content: {
              learningObjective:
                "Mampu menerapkan caching berlapis (Browser -> CDN -> Redis -> DB) dan memilih teknik database scaling yang tepat dari indexing hingga read replicas.",
              introduction:
                "Database relasional hampir selalu menjadi bottleneck pertama saat traffic melonjak. Kabar baiknya, 80%+ beban aplikasi web umumnya berupa operasi baca (*read-heavy*) yang bisa diakselerasi drastis.",
              mainExplanation:
                "Gunakan caching secara berlapis: aset statis dan halaman publik dilayani dari **CDN Edge** (`Cache-Control: public, s-maxage=60, stale-while-revalidate=300`), sedangkan hasil query berat disimpan di **Redis** memakai pola **Cache-Aside** (cek cache -> jika miss query DB -> simpan ke Redis dengan TTL -> kembalikan hasil). Saat data berubah, segera hapus key terkait (*explicit invalidation*) dan selalu pasang TTL agar data basi tidak bertahan selamanya. Di sisi database, ikuti tangga scaling berurutan: (1) perbaiki query N+1 & pasang B-Tree Index, (2) aktifkan **Connection Pooling** (PgBouncer/pool), (3) tambah **Read Replicas** untuk memisahkan query baca laporan dari transaksi tulis, baru terakhir (4) partitioning/sharding bila tabel mencapai ratusan juta baris.",
              conceptBreakdown: [
                {
                  title: "Cache-Aside + TTL + Jitter",
                  detail:
                    "Tambahkan sedikit acakan waktu (jitter) pada TTL agar ribuan key tidak expire di detik yang persis sama (*cache stampede*).",
                },
                {
                  title: "Connection Pooling",
                  detail:
                    "Membuka koneksi PostgreSQL baru memakan RAM & CPU; pooler mendaur ulang puluhan koneksi DB untuk melayani ribuan request HTTP.",
                },
              ],
              practicalExample:
                "Katalog kursus dibaca ribuan kali per menit tetapi hanya diupdate beberapa kali per hari — cache di Redis dengan TTL 5 menit + invalidasi saat admin publish memangkas beban DB hingga 95%.",
              codeExample: {
                language: "typescript",
                filename: "cache-aside.ts",
                code: `export async function getOrSetCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>,
  store: Map<string, { value: T; expiresAt: number }>
): Promise<{ data: T; hit: boolean }> {
  const now = Date.now();
  const cached = store.get(key);
  if (cached && cached.expiresAt > now) {
    return { data: cached.value, hit: true };
  }
  const fresh = await fetcher();
  const jitterMs = Math.floor(Math.random() * 5000);
  store.set(key, { value: fresh, expiresAt: now + ttlSeconds * 1000 + jitterMs });
  return { data: fresh, hit: false };
}`,
                explanation:
                  "Pola Cache-Aside dengan jitter mencegah cache stampede; di produksi ganti `Map` dengan klien Redis (`GET` / `SETEX`).",
              },
              stepByStep: [
                "Audit query lambat terlebih dahulu dengan `EXPLAIN ANALYZE` dan tambahkan index yang tepat.",
                "Pasang CDN dengan header `Cache-Control` untuk aset statis dan respons publik.",
                "Terapkan Cache-Aside di Redis untuk data read-heavy yang mahal dihitung.",
                "Gunakan Connection Pool dan pertimbangkan Read Replica bila traffic baca analitik mengganggu transaksi tulis.",
              ],
              commonMistakes: [
                "Memasang caching tanpa TTL sehingga data lama terjebak selamanya jika invalidasi terlewat.",
                "Meng-cache halaman berisi data privat user di CDN publik (`public` alih-alih `private, no-store`).",
                "Melakukan sharding database terlalu dini sebelum mencoba indexing, pooling, dan caching.",
              ],
              bestPractices: [
                "Jangan pernah meng-cache respons yang mengandung cookie/data sensitif di shared CDN.",
                "Catat metrik cache hit ratio — targetkan >80% untuk key yang memang layak di-cache.",
              ],
              exercise: {
                prompt:
                  "Urutkan langkah optimasi saat halaman katalog yang melakukan 3 JOIN mulai lambat (1,5 detik) di 200 user serentak.",
                hint: "Mulai dari perbaikan termurah dan berdampak paling besar sebelum menambah server DB.",
                expectedOutcome:
                  "1) EXPLAIN ANALYZE + Index kolom filter/JOIN, 2) Hilangkan N+1 & batasi kolom SELECT, 3) Connection pooling, 4) Redis Cache-Aside dengan TTL & invalidasi.",
              },
              summary:
                "Optimasi berurutan: Index & query bersih dulu, lalu Connection Pooling, Caching berlapis (CDN + Redis Cache-Aside), dan Read Replicas saat beban baca terus tumbuh.",
              furtherReading: [
                {
                  title: "Redis Caching Best Practices",
                  url: "https://redis.io/docs/latest/",
                  note: "Panduan strategi cache, eviction policy, dan TTL di Redis.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Modul 2: Queue Asinkron, Reliability & Observability Produksi",
        description: "Menangani beban puncak dengan antrean pesan dan menjaga kesehatan sistem 24/7.",
        lessons: [
          {
            title: "Message Queues, Background Workers, Retry & Circuit Breaker",
            slug: "message-queues-event-driven-reliability",
            summary:
              "Memisahkan tugas berat (email, PDF, AI, video) ke worker antrean agar respons API tetap di bawah 200ms.",
            estimatedMinutes: 25,
            sourceKeys: ["redis", "nodejs"],
            content: {
              learningObjective:
                "Mampu merancang alur asynchronous worker memakai Message Queue (BullMQ/RabbitMQ/SQS), Dead-Letter Queue (DLQ), retry exponential backoff, dan Circuit Breaker.",
              introduction:
                "Jika endpoint `POST /api/orders` ikut menunggu proses kirim email SMTP, generate invoice PDF, dan memanggil API pihak ketiga secara sinkron, satu layanan eksternal yang lemot akan membuat seluruh aplikasi ikut hang.",
              mainExplanation:
                "**Message Queue** (BullMQ di Redis, RabbitMQ, AWS SQS) memutus ketergantungan tersebut: API cukup menyimpan pesanan ke database, mendorong job ringan `{ orderId }` ke queue, lalu langsung membalas `202 Accepted` / `201 Created` dalam <100ms. **Worker terpisah** mengambil job sesuai kapasitas (*load leveling*), mengulang otomatis dengan **Exponential Backoff** jika gagal sementara, dan memindahkan job yang tetap gagal setelah N kali percobaan ke **Dead-Letter Queue (DLQ)** untuk diinvestigasi tanpa menyumbat antrean utama. Tambahkan **Circuit Breaker** saat memanggil API eksternal agar kegagalan vendor tidak memicu *cascading failure* di server kamu.",
              conceptBreakdown: [
                {
                  title: "Idempotent Worker + DLQ",
                  detail:
                    "Queue modern umumnya bersifat *at-least-once delivery*, sehingga worker wajib idempoten; job yang selalu gagal masuk DLQ agar bisa di-replay setelah bug diperbaiki.",
                },
                {
                  title: "Circuit Breaker Pattern",
                  detail:
                    "Jika API eksternal gagal berturut-turut, sirkuit 'terbuka' (langsung fail-fast/fallback) selama beberapa detik sebelum menguji kembali (*half-open*).",
                },
              ],
              practicalExample:
                "Saat user ekspor laporan 50.000 baris ke Excel/PDF, API membuat record job berstatus `queued`, worker memproses di belakang layar, lalu mengunggah hasil ke S3 dan mengirim notifikasi selesai.",
              codeExample: {
                language: "typescript",
                filename: "retry-backoff.ts",
                code: `export async function withExponentialBackoff<T>(
  fn: () => Promise<T>,
  maxAttempts = 4,
  baseDelayMs = 200
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === maxAttempts) break;
      const delay = baseDelayMs * 2 ** (attempt - 1) + Math.floor(Math.random() * 100);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastError;
}`,
                explanation:
                  "Retry dengan exponential backoff + jitter memberi ruang napas bagi layanan eksternal yang sedang padat agar pulih tanpa dibanjiri retry serentak.",
              },
              stepByStep: [
                "Identifikasi proses lambat (>500ms) atau bergantung API pihak ketiga (email, PDF, resize gambar, AI).",
                "Pindahkan eksekusi ke queue worker dengan payload minimal (cukup ID record, bukan seluruh objek besar).",
                "Pastikan handler worker idempoten dan pasang batas `attempts` + `backoff` + Dead-Letter Queue.",
                "Pasang timeout ketat pada setiap HTTP request keluar dan Circuit Breaker untuk vendor kritis.",
              ],
              commonMistakes: [
                "Melakukan retry tanpa batas (`infinite retry`) untuk error permanen seperti `400 Bad Request`.",
                "Tidak memasang timeout pada `fetch()` ke API eksternal sehingga worker terkunci selamanya.",
              ],
              bestPractices: [
                "Hanya retry error transien (`429`, `502`, `503`, `504`, network timeout), langsung fail untuk `400`/`401`/`403`.",
                "Sertakan `correlationId` dari HTTP request sampai ke log worker agar mudah ditelusuri.",
              ],
              exercise: {
                prompt:
                  "Rancang alur pendaftaran user yang harus mengirim email verifikasi tanpa membuat tombol Register lemot jika server SMTP sedang lambat 8 detik.",
                hint: "Simpan user di DB -> push job `send-verification-email` ke queue -> balas 201 cepat.",
                expectedOutcome:
                  "Response register selesai <150ms; worker mengirim email dengan max 3 retry backoff dan mencatat kegagalan ke DLQ.",
              },
              summary:
                "Message Queue + Exponential Backoff + DLQ + Circuit Breaker adalah kombinasi kunci reliability agar aplikasi tetap responsif saat beban melonjak atau vendor bermasalah.",
              furtherReading: [
                {
                  title: "Redis Queues & Streams Documentation",
                  url: "https://redis.io/docs/latest/",
                  note: "Pola antrean pesan dan consumer group modern.",
                },
              ],
            },
          },
          {
            title: "Observability (Logs, Metrics, Traces), Postmortem & ISO 14764 Maintenance",
            slug: "observability-postmortem-iso-maintenance",
            summary:
              "Mendeteksi error sebelum user komplain memakai 3 pilar Observability dan mengelola 4 fase Software Maintenance.",
            estimatedMinutes: 20,
            sourceKeys: ["nodejs", "owasp"],
            content: {
              learningObjective:
                "Mampu menerapkan 3 pilar Observability (Structured Logs, Metrics, Traces), menyusun blameless postmortem, dan merencanakan 4 kategori maintenance ISO/IEC 14764.",
              introduction:
                "Tanpa observability, tim baru tahu aplikasi error setelah klien marah di WhatsApp — lalu menghabiskan berjam-jam menebak-nebak penyebabnya karena log hanya berisi `console.log('error')`.",
              mainExplanation:
                "**Observability** bertumpu pada 3 pilar: **Structured Logs** (JSON lengkap `timestamp`, `level`, `requestId`, `route`, `durationMs` — tanpa pernah mencetak password/token!), **Metrics** (angka agregat seperti Request Rate, Error Rate, Latency P95/P99, CPU/RAM yang dipantau di Prometheus/Grafana), dan **Distributed Traces** (jejak satu request dari frontend -> API -> query SQL -> Redis via OpenTelemetry). Untuk kelangsungan jangka panjang, ikuti standar **ISO/IEC 14764** yang membagi maintenance menjadi 4 kerja nyata: **Corrective** (fix bug & incident postmortem), **Adaptive** (upgrade Node/React/Laravel sebelum EOL & penyesuaian API vendor), **Perfective** (tuning index, cache, UX polish), dan **Preventive** (patch CVE keamanan, rotasi secret, refactor tech debt).",
              conceptBreakdown: [
                {
                  title: "RED Metrics untuk API",
                  detail:
                    "Pantau 3 metrik emas di setiap endpoint: **Rate** (req/detik), **Errors** (% 5xx), dan **Duration** (latency P95/P99, bukan cuma rata-rata).",
                },
                {
                  title: "Blameless Incident Postmortem",
                  detail:
                    "Fokus mencari akar masalah sistem & perbaikan proses (misal tambah alert atau migration check), bukan menyalahkan individu.",
                },
              ],
              practicalExample:
                "Alert otomatis mengirim pesan saat Error Rate 5xx > 1% atau Latency P95 > 800ms selama 3 menit, lengkap dengan link ke trace Sentry/Grafana dan `requestId` terkait.",
              codeExample: {
                language: "typescript",
                filename: "structured-logger.ts",
                code: `const REDACT_KEYS = new Set(["password", "token", "authorization", "cookie", "secret"]);

export function logJson(level: "info" | "warn" | "error", event: string, meta: Record<string, unknown>) {
  const safeMeta = Object.fromEntries(
    Object.entries(meta).map(([k, v]) => [k, REDACT_KEYS.has(k.toLowerCase()) ? "[REDACTED]" : v])
  );
  console.log(JSON.stringify({ ts: new Date().toISOString(), level, event, ...safeMeta }));
}`,
                explanation:
                  "Logger JSON terstruktur menyensor otomatis field rahasia (`password`, `token`, `cookie`) agar aman dikirim ke aggregator log seperti Loki/Grafana.",
              },
              stepByStep: [
                "Ganti `console.log` teks bebas menjadi structured JSON log lengkap `requestId` dan redaction secret.",
                "Pasang error tracking (Sentry) dan pantau metrik RED (Rate, Errors, P95 Duration).",
                "Jadwalkan sprint rutin untuk Adaptive & Preventive maintenance (update dependency & patch CVE).",
                "Tulis blameless postmortem singkat setiap terjadi insiden produksi lengkap dengan action items konkret.",
              ],
              commonMistakes: [
                "Mencetak seluruh `req.headers` atau `req.body` ke log sehingga password & JWT ikut terekam plain text.",
                "Hanya memantau latency rata-rata (average) yang menyembunyikan kelambatan parah pada P95/P99 user.",
              ],
              bestPractices: [
                "Pasang SLO sederhana dulu: misal 99.5% request sukses dan P95 < 400ms.",
                "Uji alert secara berkala agar yakin notifikasi benar-benar masuk saat darurat.",
              ],
              exercise: {
                prompt:
                  "Klasifikasikan 4 pekerjaan berikut ke kategori ISO/IEC 14764: (a) Patch CVE Express, (b) Upgrade Node 20 -> 24 sebelum EOL, (c) Tambah index SQL agar katalog 3x lebih cepat, (d) Hotfix crash checkout.",
                hint: "Ingat 4 tipe: Corrective, Adaptive, Perfective, Preventive.",
                expectedOutcome:
                  "(a) Preventive, (b) Adaptive, (c) Perfective, (d) Corrective.",
              },
              summary:
                "Structured Logs + RED Metrics + Traces membuat sistem transparan, sementara disiplin 4 tipe maintenance ISO 14764 menjaga aplikasi tetap sehat bertahun-tahun.",
              furtherReading: [
                {
                  title: "OWASP Logging Cheat Sheet",
                  url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
                  note: "Standar logging aman tanpa kebocoran kredensial.",
                },
              ],
            },
          },
        ],
      },
    ],
  },

  // COURSE 17 (TRACK 09): CLOUD AWS, MONITORING & IAC (TERRAFORM & ANSIBLE)
  {
    categorySlug: "devops-deployment",
    title: "Cloud AWS, Server Monitoring & Infrastructure as Code (Terraform & Ansible)",
    slug: "cloud-aws-terraform-ansible-monitoring",
    summary:
      "Lengkapi seluruh tahap akhir roadmap.sh Full Stack: AWS (IAM, VPC, EC2, S3, Route53, SES), Monitoring (Monit, Prometheus, Grafana), Backup 3-2-1, Terraform & Ansible.",
    description:
      "Dirancang langsung mengikuti tahap Cloud & DevOps pada roadmap.sh Full Stack: mengelola layanan inti AWS secara aman dan hemat biaya, memantau kesehatan server 24/7, menerapkan strategi Backup 3-2-1 anti-panik, serta mengotomatisasi infrastruktur dengan Terraform dan Ansible.",
    thumbnailStyle: "cloud-iac",
    difficulty: "advanced",
    prerequisites: [
      "DevOps, Linux, Docker, NGINX, CI/CD & OWASP Security",
    ],
    outcomes: [
      "Merancang jaringan dasar AWS (IAM Least Privilege, VPC Public/Private Subnet, Security Group, EC2) lengkap dengan Billing Alarm.",
      "Mengonfigurasi S3 + CloudFront CDN, DNS Route53, serta pengiriman email transaksional memakai AWS SES (SPF/DKIM/DMARC).",
      "Membangun pemantauan server dengan Monit, Prometheus + Grafana, dan otomasi Backup 3-2-1.",
      "Menulis konfigurasi dasar Terraform (IaC deklaratif) dan Ansible Playbook idempoten untuk setup server otomatis.",
    ],
    stack: ["AWS", "EC2 & VPC", "S3 & Route53", "SES", "Monit / Grafana", "Terraform", "Ansible"],
    tags: ["AWS", "Terraform", "Ansible", "Monitoring", "Backup 3-2-1", "Cloud"],
    finalProjectSummary:
      "Membuat blueprint infrastruktur cloud reproducible menggunakan Terraform + Ansible Playbook, lengkap dengan cron Backup 3-2-1 dan konfigurasi monitoring Monit/Prometheus.",
    modules: [
      {
        title: "Modul 1: Layanan Inti AWS untuk Fullstack Engineer",
        description: "Menguasai 5 layanan inti AWS pada roadmap.sh (EC2, VPC, S3, Route53, SES) plus keamanan IAM.",
        lessons: [
          {
            title: "AWS Cloud Fundamental: IAM Least Privilege, VPC Networking & Deploy EC2",
            slug: "aws-iam-vpc-ec2-fundamentals",
            summary:
              "Cara aman memakai AWS tanpa kebobolan tagihan: IAM non-root, VPC subnet publik/privat, Security Group, dan EC2.",
            estimatedMinutes: 25,
            isPreview: true,
            sourceKeys: ["aws", "owasp"],
            content: {
              learningObjective:
                "Mampu mengamankan akun AWS sejak hari pertama (IAM + MFA + Billing Alarm) dan memetakan arsitektur VPC, Security Group, serta EC2.",
              introduction:
                "Dua ketakutan terbesar pemula saat menyentuh AWS adalah salah konfigurasi jaringan sampai server tidak bisa diakses, atau API key bocor hingga tagihan cloud membengkak puluhan juta rupiah.",
              mainExplanation:
                "Aturan nomor satu di AWS: jangan pernah memakai **Root Account** untuk kerja harian — aktifkan MFA, pasang **AWS Budgets / Billing Alarm**, lalu buat user/role **IAM** dengan prinsip *Least Privilege*. Untuk arsitektur jaringan di dalam **VPC (Virtual Private Cloud)**: taruh server aplikasi/Load Balancer di **Public Subnet** (punya rute ke Internet Gateway) dan taruh Database (RDS/PostgreSQL) di **Private Subnet** yang mustahil diakses langsung dari internet publik. Kendalikan lalu lintas masuk/keluar tiap instance **EC2** lewat **Security Group** (hanya buka port 80/443 untuk publik, dan port 22 SSH khusus IP kantor/VPN atau gunakan AWS SSM Session Manager tanpa membuka port 22 sama sekali).",
              conceptBreakdown: [
                {
                  title: "Public vs Private Subnet di VPC",
                  detail:
                    "Web server/Reverse Proxy boleh berada di Public Subnet, sedangkan database produksi wajib berada di Private Subnet agar port 5432/3306 tidak terbuka ke internet.",
                },
                {
                  title: "IAM Role > Static Access Key",
                  detail:
                    "Pasang IAM Instance Profile langsung ke EC2 agar aplikasi bisa mengakses S3/SES memakai kredensial sementara otomatis tanpa file `.env` berisi static AWS key.",
                },
              ],
              practicalExample:
                "EC2 Ubuntu menjalankan Docker + NGINX di Public Subnet (port 80/443 terbuka), berkomunikasi ke RDS PostgreSQL di Private Subnet yang hanya menerima port 5432 dari Security Group EC2 tersebut.",
              codeExample: {
                language: "json",
                filename: "iam-least-privilege-s3.json",
                code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowUploadReadSingleBucketOnly",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::stackcraft-uploads-prod/*"
    }
  ]
}`,
                explanation:
                  "Policy IAM ini hanya mengizinkan baca/tulis pada satu bucket spesifik — tidak pernah menggunakan `Action: \"*\"` atau `Resource: \"*\"`.",
              },
              stepByStep: [
                "Aktifkan MFA di Root Account dan buat AWS Budget Alert (misal batas $5/bulan untuk akun belajar).",
                "Buat IAM user/role khusus dengan izin minimal sesuai kebutuhan proyek.",
                "Rancang Security Group ketat: buka 80/443 dari `0.0.0.0/0`, tutup port DB dari publik, dan batasi SSH.",
                "Deploy aplikasi container di EC2 di balik NGINX TLS dan uji restart instance untuk memverifikasi auto-start.",
              ],
              commonMistakes: [
                "Meng-commit `AWS_SECRET_ACCESS_KEY` ke GitHub publik (bot pemindai akan menyalahgunakannya dalam hitungan detik).",
                "Membuka port `5432` (Postgres) atau `3306` (MySQL) ke `0.0.0.0/0` di Security Group.",
                "Lupa mematikan instance percobaan atau NAT Gateway sehingga kena tagihan tak terduga.",
              ],
              bestPractices: [
                "Gunakan AWS SSM Session Manager atau Tailscale untuk akses admin server tanpa membuka port 22 ke publik.",
                "Selalu beri tag (`Environment=dev`, `Project=stackcraft`) pada setiap resource AWS agar biaya mudah dilacak.",
              ],
              exercise: {
                prompt:
                  "Sebuah Security Group untuk database RDS mengizinkan Inbound TCP 5432 dari `0.0.0.0/0`. Apa risikonya dan bagaimana aturan Inbound yang benar?",
                hint: "Izinkan hanya Security Group milik server aplikasi (`sg-app-prod`).",
                expectedOutcome:
                  "Membuka 5432 ke dunia rentan brute-force & exploit DB; ubah source Inbound menjadi Security Group aplikasi saja di dalam VPC.",
              },
              summary:
                "Keamanan AWS dimulai dari IAM Least Privilege + Billing Alarm, isolasi DB di Private Subnet VPC, dan Security Group super ketat di EC2.",
              furtherReading: [
                {
                  title: "AWS Well-Architected Security Pillar",
                  url: "https://docs.aws.amazon.com/",
                  note: "Panduan resmi arsitektur cloud aman di AWS.",
                },
              ],
            },
          },
          {
            title: "AWS S3, CloudFront CDN, Route53 DNS & SES Transactional Email",
            slug: "aws-s3-cloudfront-route53-ses",
            summary:
              "Menghubungkan domain kustom, hosting aset cepat lewat CDN, dan mengirim email verifikasi agar tidak masuk folder Spam.",
            estimatedMinutes: 20,
            sourceKeys: ["aws", "mdn"],
            content: {
              learningObjective:
                "Mampu memetakan peran S3 + CloudFront, DNS records Route53 (A, AAAA, CNAME, ALIAS, MX, TXT), dan autentikasi email SES (SPF, DKIM, DMARC).",
              introduction:
                "Aplikasi web produksi membutuhkan 3 layanan penunjang utama selain server compute: penyimpanan file (S3), pengaturan domain (Route53), dan pengiriman email transaksional yang tepercaya (SES).",
              mainExplanation:
                "**Amazon S3** menyimpan aset & backup dengan durabilitas sangat tinggi; pasang **CloudFront CDN** di depannya dengan Origin Access Control (OAC) agar file disajikan dari edge terdekat user sambil menjaga bucket tetap privat. **Route53** mengelola DNS domain melalui Hosted Zone — gunakan record **ALIAS** pada apex domain (`example.com`) untuk menunjuk langsung ke CloudFront/Load Balancer (hal yang tidak bisa dilakukan CNAME standar). Untuk email reset password atau invoice, gunakan **Amazon SES** ketimbang SMTP server gratisan: verifikasi domain dengan record DNS **SPF**, **DKIM**, dan **DMARC** agar reputasi pengirim tinggi dan email mendarat di Inbox utama, bukan Spam.",
              conceptBreakdown: [
                {
                  title: "Record DNS Esensial (Route53)",
                  detail:
                    "`A/AAAA` (domain -> IP), `CNAME` (subdomain -> domain lain), `ALIAS` (root domain -> resource AWS), `MX` (penerima email), `TXT` (verifikasi SPF/DKIM/DMARC).",
                },
                {
                  title: "SPF, DKIM & DMARC di SES",
                  detail:
                    "SPF menentukan server pengirim sah, DKIM menandatangani kriptografis isi email, dan DMARC memberi instruksi kebijakan jika email gagal lolos verifikasi.",
                },
              ],
              practicalExample:
                "Domain `app.domainmu.com` diarahkan di Route53 ke Load Balancer, `cdn.domainmu.com` diarahkan ke CloudFront + S3, dan email verifikasi dikirim via AWS SES dengan DKIM aktif.",
              codeExample: {
                language: "text",
                filename: "dns-records-checklist.txt",
                code: `# Contoh DNS Records Produksi (Route53 / Cloudflare DNS)
@     ALIAS  d111111abcdef8.cloudfront.net   # Root domain -> CloudFront / ALB
api   A      203.0.113.25                    # Subdomain API -> IP Server
@     TXT    "v=spf1 include:amazonses.com ~all"
_dmarc TXT   "v=DMARC1; p=quarantine; rua=mailto:dmarc@domainmu.com"`,
                explanation:
                  "Kombinasi record DNS ini menghubungkan web/API ke pengguna sekaligus mengesahkan reputasi pengiriman email transaksional.",
              },
              stepByStep: [
                "Buat bucket S3 dengan 'Block all public access' aktif lalu hubungkan ke CloudFront via OAC.",
                "Tambahkan DNS record A/ALIAS untuk domain utama dan sertifikat TLS gratis via AWS ACM / Let's Encrypt.",
                "Verifikasi domain pengirim di AWS SES dengan menempelkan 3 CNAME DKIM + record TXT SPF & DMARC.",
                "Pantau bounce rate & complaint rate SES agar akun tetap keluar dari sandbox dengan reputasi bersih.",
              ],
              commonMistakes: [
                "Mengirim email produksi memakai akun Gmail personal yang langsung terkena limit dan masuk Spam.",
                "Mengubah DNS tanpa menurunkan TTL sebelumnya sehingga propagasi saat migrasi server berlangsung lambat.",
              ],
              bestPractices: [
                "Aktifkan S3 Versioning + Lifecycle Policy untuk mencegah penghapusan tidak sengaja dan menghemat biaya storage lama.",
                "Selalu kirim email transaksional melalui queue worker, bukan secara sinkron di dalam HTTP request.",
              ],
              exercise: {
                prompt:
                  "Email reset password dari aplikasimu terus masuk ke folder Spam Gmail. Sebutkan 3 DNS record autentikasi email yang wajib diperiksa dan dikonfigurasi.",
                hint: "Ketiganya berbasis record TXT/CNAME di DNS domain pengirim.",
                expectedOutcome:
                  "SPF (daftar server pengirim sah), DKIM (tanda tangan kriptografis), dan DMARC (kebijakan penanganan kegagalan autentikasi).",
              },
              summary:
                "S3 + CloudFront mempercepat aset global, Route53 mengatur DNS/ALIAS dengan rapi, dan AWS SES + SPF/DKIM/DMARC memastikan email penting sampai di Inbox.",
              furtherReading: [
                {
                  title: "AWS S3, Route53 & SES Documentation",
                  url: "https://docs.aws.amazon.com/",
                  note: "Panduan resmi penyimpanan, DNS, dan email transaksional AWS.",
                },
              ],
            },
          },
        ],
      },
      {
        title: "Modul 2: Monitoring Server, Backup 3-2-1 & Automasi IaC (Terraform/Ansible)",
        description: "Menjaga server tetap hidup otomatis dan membangun infrastruktur yang bisa direplikasi lewat kode.",
        lessons: [
          {
            title: "Server Monitoring (Monit, Prometheus & Grafana) + Strategi Backup 3-2-1",
            slug: "server-monitoring-monit-prometheus-backup321",
            summary:
              "Auto-restart service Linux dengan Monit, pantau CPU/RAM/API lewat Prometheus & Grafana, serta otomasi Backup 3-2-1.",
            estimatedMinutes: 25,
            sourceKeys: ["docker", "postgres"],
            content: {
              learningObjective:
                "Mampu memasang watchdog proses dengan Monit, memahami stack Prometheus + Grafana, dan menerapkan strategi Backup 3-2-1 lengkap dengan uji restore.",
              introduction:
                "Server produksi yang dibiarkan tanpa monitoring dan tanpa backup teruji hanyalah bom waktu — saat disk penuh atau provider cloud down, tim IT bisa begadang berhari-hari tanpa kepastian data kembali.",
              mainExplanation:
                "Di level VPS tunggal, **Monit** sangat ringan dan praktis: ia mengawasi proses (`nginx`, `postgresql`, `node`), penggunaan disk/RAM, serta merestart service secara otomatis sambil mengirim alert jika layanan macet. Saat sistem tumbuh ke beberapa server/container, gunakan **Prometheus** (mengumpulkan metrik lewat exporter seperti `node_exporter`) dan **Grafana** (visualisasi grafik + aturan alert ke Telegram/Slack/Email). Untuk perlindungan data mutlak, terapkan **Backup 3-2-1**: simpan **3** salinan data (1 utama + 2 backup), pada **2** media/layanan berbeda, dan minimal **1** salinan **off-site** di vendor/region berbeda (misal `pg_dump` terkompresi yang diunggah otomatis setiap malam ke S3/Cloudflare R2). Backup belum dianggap valid sebelum kamu pernah menguji **restore**-nya ke database uji!",
              conceptBreakdown: [
                {
                  title: "Monit vs Prometheus + Grafana",
                  detail:
                    "Monit ideal sebagai watchdog ringan yang bisa *auto-heal/restart* service di VPS; Prometheus + Grafana ideal untuk metrik historis, SLA, dan observability multi-node.",
                },
                {
                  title: "Aturan Emas Backup 3-2-1",
                  detail:
                    "Jangan simpan file backup hanya di disk VPS yang sama — jika VPS mati atau kena ransomware, data utama dan backup ikut hilang bersamaan.",
                },
              ],
              practicalExample:
                "Cron job malam menjalankan `pg_dump` -> gzip -> upload ke Cloudflare R2 (vendor berbeda dari VPS aplikasi) dengan retensi 30 hari, plus script bulanan yang mengetes restore otomatis ke container staging.",
              codeExample: {
                language: "bash",
                filename: "monit-and-backup.sh",
                code: `# 1) Contoh rule /etc/monit/conf.d/app.conf
# check process stackcraft with matching "next-server"
#   start program = "/usr/bin/systemctl start stackcraft"
#   if failed port 3005 protocol http request "/api/health" then restart

# 2) Script Backup 3-2-1 PostgreSQL harian (jalankan via cron 02:00 WIB)
set -euo pipefail
STAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="/var/backups/db_\${STAMP}.sql.gz"
pg_dump "$DATABASE_URL" | gzip > "$BACKUP_FILE"
# Salin off-site ke Object Storage vendor berbeda (S3 / Cloudflare R2):
aws s3 cp "$BACKUP_FILE" "s3://offsite-backups-prod/pg/db_\${STAMP}.sql.gz"
find /var/backups -name "db_*.sql.gz" -mtime +7 -delete`,
                explanation:
                  "Monit menjaga aplikasi otomatis pulih jika crash, sementara script backup terkompresi menyalin dump DB ke storage off-site beda vendor.",
              },
              stepByStep: [
                "Pasang Monit atau systemd `Restart=always` untuk mengawasi service web, NGINX, dan database + alert disk >80%.",
                "Pasang Prometheus + `node_exporter` + Grafana (atau Uptime Kuma untuk cek endpoint publik gratis).",
                "Buat cron backup database harian yang menyimpan salinan lokal DAN salinan terenkripsi off-site (beda provider).",
                "Jadwalkan tes restore minimal 1x per bulan ke database sementara untuk memverifikasi file backup tidak corrupt.",
              ],
              commonMistakes: [
                "Menyimpan backup hanya di folder `/home/backup` pada VPS yang sama dengan database.",
                "Membiarkan log aplikasi tumbuh tanpa logrotate sampai disk 100% penuh dan database crash.",
                "Tidak pernah mengetes file `.sql.gz` hasil backup sampai insiden benar-benar terjadi.",
              ],
              bestPractices: [
                "Pasang alert disk usage pada ambang 75% dan 85% — jangan tunggu 100%.",
                "Enkripsi backup off-site dan batasi izin IAM token backup hanya `s3:PutObject` (append-only, tanpa `DeleteObject` agar kebal ransomware).",
              ],
              exercise: {
                prompt:
                  "Sebuah tim menyimpan backup database setiap malam di disk kedua pada server VPS yang sama. Apakah ini sudah memenuhi aturan Backup 3-2-1? Jelaskan kekurangannya.",
                hint: "Periksa kriteria angka '1' (off-site) pada 3-2-1.",
                expectedOutcome:
                  "Belum — karena jika provider VPS mengalami outage besar atau server terkena ransomware/kebakaran datacenter, seluruh salinan ikut hilang. Wajib tambah minimal 1 salinan off-site di vendor/region lain.",
              },
              summary:
                "Monitoring (Monit/Prometheus/Grafana) mendeteksi masalah sejak dini, sedangkan Backup 3-2-1 teruji restore adalah asuransi paling murah menyelamatkan seluruh sistem.",
              furtherReading: [
                {
                  title: "PostgreSQL Backup & Restore Official Docs",
                  url: "https://www.postgresql.org/docs/current/backup.html",
                  note: "Panduan resmi `pg_dump`, `pg_restore`, dan Point-in-Time Recovery.",
                },
              ],
            },
          },
          {
            title: "Infrastructure as Code (Terraform) & Automasi Server (Ansible)",
            slug: "iac-terraform-ansible-automation",
            summary:
              "Berhenti klik-klik konsol cloud manual: bangun server reproducible lewat Terraform dan konfigurasikan serentak lewat Ansible.",
            estimatedMinutes: 25,
            sourceKeys: ["terraform", "aws"],
            content: {
              learningObjective:
                "Mampu membedakan peran Terraform (provisioning infrastruktur) vs Ansible (konfigurasi di dalam server) serta membaca alur plan/apply dan playbook idempoten.",
              introduction:
                "Menyiapkan server produksi lewat klik manual di dashboard AWS (*ClickOps*) membuat konfigurasi sulit didokumentasikan, mustahil direplikasi persis untuk staging, dan rawan human error.",
              mainExplanation:
                "**Terraform** adalah tool *Infrastructure as Code (IaC)* deklaratif untuk **membuat dan mengelola resource infrastruktur** (VPC, Subnet, Security Group, EC2, S3, RDS) lewat file `.tf` yang disimpan di Git dan di-review lewat Pull Request. Alur kerjanya selalu deterministik: `terraform init` -> `terraform plan` (pratinjau perubahan sebelum dieksekusi) -> `terraform apply`. Setelah mesin/VM tersedia, **Ansible** bertugas melakukan **Configuration Management** di dalam server lewat SSH tanpa perlu menginstall agent khusus — menjalankan Playbook YAML yang **idempoten** (aman dijalankan berkali-kali dengan hasil akhir sama) untuk memasang Docker, NGINX, firewall UFW, dan hardening SSH secara serentak di puluhan server.",
              conceptBreakdown: [
                {
                  title: "Terraform (Provisioning) vs Ansible (Config)",
                  detail:
                    "Terraform membangun rumah & jaringannya (VPC, EC2, S3, DB); Ansible menata perabotan di dalam rumah (install paket, konfigurasi NGINX/SSH, deploy service).",
                },
                {
                  title: "Remote State & Idempotency",
                  detail:
                    "Simpan `terraform.tfstate` secara aman di remote backend (mis. S3 + state locking) — jangan pernah commit file state ke Git karena bisa mengandung secret.",
                },
              ],
              practicalExample:
                "Dengan 1 file `main.tf` dan 1 `playbook.yml`, environment `staging` dan `production` punya konfigurasi identik 100% dan bisa dibuat ulang dalam 5 menit jika terjadi bencana.",
              codeExample: {
                language: "hcl",
                filename: "main.tf",
                code: `resource "aws_s3_bucket" "app_uploads" {
  bucket = "stackcraft-uploads-prod-2026"
  tags   = { Project = "stackcraft", ManagedBy = "terraform" }
}

resource "aws_s3_bucket_public_access_block" "app_uploads_private" {
  bucket                  = aws_s3_bucket.app_uploads.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}`,
                explanation:
                  "Deklarasi Terraform mendefinisikan bucket S3 sekaligus memaksa blokir akses publik secara konsisten di setiap environment.",
              },
              stepByStep: [
                "Tulis definisi resource infrastruktur di file `.tf` dan simpan dalam repositori Git.",
                "Selalu jalankan `terraform plan` (bahkan otomatis di GitHub Actions PR) sebelum `terraform apply`.",
                "Simpan `terraform.tfstate` di remote backend terenkripsi + locking, dan masukkan `*.tfstate` ke `.gitignore`.",
                "Gunakan Ansible Playbook (YAML) untuk memastikan seluruh VPS memiliki konfigurasi firewall, SSH, dan Docker yang seragam.",
              ],
              commonMistakes: [
                "Meng-commit `terraform.tfstate` atau `terraform.tfvars` yang berisi password DB ke Git.",
                "Mengubah resource cloud secara manual di dashboard setelah dibuat Terraform (*configuration drift*).",
                "Menulis task shell di Ansible yang tidak idempoten sehingga gagal jika playbook dijalankan kedua kalinya.",
              ],
              bestPractices: [
                "Pisahkan state Terraform untuk environment `dev`, `staging`, dan `prod` agar perubahan uji coba tidak menyentuh produksi.",
                "Gunakan modul Ansible bawaan (`apt`, `template`, `ufw`, `service`) ketimbang raw `shell` command agar otomatis idempoten.",
              ],
              exercise: {
                prompt:
                  "Jelaskan perbedaan tugas antara Terraform dan Ansible ketika kamu ingin menyiapkan 3 VPS Ubuntu baru di AWS lengkap dengan Docker dan NGINX.",
                hint: "Pisahkan tahap pembuatan mesin/jaringan vs tahap instalasi software di dalam OS.",
                expectedOutcome:
                  "Terraform melakukan provisioning VPC, Security Group, dan 3 instance EC2 Ubuntu; Ansible masuk lewat SSH menjalankan playbook idempoten untuk install Docker, NGINX, dan aturan firewall UFW.",
              },
              summary:
                "Terraform (provisioning infrastruktur) + Ansible (konfigurasi OS idempoten) mengubah server dari 'hewan peliharaan rapuh' menjadi infrastruktur berbasis kode yang aman dan reproducible.",
              furtherReading: [
                {
                  title: "HashiCorp Terraform Official Docs",
                  url: "https://developer.hashicorp.com/terraform/docs",
                  note: "Panduan resmi sintaks HCL, providers, modules, dan remote state.",
                },
              ],
            },
          },
        ],
      },
    ],
  },
];

/**
 * 8 Targeted Gap-Closing Lessons appended as clean new modules onto existing core courses
 * (50 original + 12 from 3 new courses + 8 here = 70 complete 12-section lessons!).
 */
export const EXTRA_COURSE_MODULES: Record<string, SeedModuleInput[]> = {
  "html-semantik-modern-css-tailwind": [
    {
      title: "Modul 3: Modern CSS 2026 — Subgrid, Container Queries & Animasi GPU-Safe",
      description: "Fitur CSS modern standar semua browser 2026 untuk layout komponen adaptif dan interaksi halus.",
      lessons: [
        {
          title: "CSS Subgrid, Container Queries (@container), :has() & Animasi GPU-Safe",
          slug: "modern-css-subgrid-container-queries-animations",
          summary:
            "Membuat komponen yang beradaptasi terhadap ukuran wadahnya sendiri, menyelaraskan kartu lintas kolom, dan animasi 60fps tanpa layout thrashing.",
          estimatedMinutes: 22,
          sourceKeys: ["mdn", "webdev"],
          content: {
            learningObjective:
              "Mampu memanfaatkan `@container`, `subgrid`, selektor `:has()`, serta animasi GPU-safe (`transform`/`opacity`) yang menghormati `prefers-reduced-motion`.",
            introduction:
              "Media query (`@media`) hanya membaca lebar layar keseluruhan, padahal komponen kartu yang sama sering muncul di sidebar sempit sekaligus di grid utama yang lebar.",
            mainExplanation:
              "CSS modern 2025–2026 membawa tiga senjata besar yang kini stabil di semua browser: **Container Queries (`@container`)** agar komponen menata ulang layout berdasarkan lebar container induknya sendiri, **CSS `subgrid`** agar judul, isi, dan footer antar kartu di satu baris otomatis sejajar rapi tanpa hack tinggi tetap, serta **`:has()`** sebagai parent selector murni CSS tanpa JavaScript (misal menyorot kartu otomatis jika checkbox di dalamnya dicentang). Untuk animasi UI, selalu animasikan hanya **`transform`** dan **`opacity`** (berjalan di GPU Composite layer) dan matikan gerak berlebih saat `prefers-reduced-motion: reduce` aktif.",
            conceptBreakdown: [
              {
                title: "Container Queries (`@container`)",
                detail:
                  "Tandai elemen induk dengan `container-type: inline-size`, lalu ubah layout anak berdasarkan ukuran induknya — bukan ukuran layar.",
              },
              {
                title: "Animasi GPU-Safe",
                detail:
                  "Hindari menganimasikan `width`, `height`, `top`, `left` (memicu Reflow/Layout ulang tiap frame); pakai `transform: translateY()` dan `opacity`.",
              },
            ],
            practicalExample:
              "Komponen `CourseCard` tampil vertikal saat diletakkan di sidebar 300px dan otomatis berubah horizontal saat diletakkan di area utama 650px menggunakan satu `@container (min-width: 520px)`.",
            codeExample: {
              language: "css",
              filename: "modern-css-2026.css",
              code: `.card-slot { container-type: inline-size; }

.card {
  display: grid;
  gap: 0.75rem;
  transition: transform 180ms ease, opacity 180ms ease;
}
.card:has(input[type="checkbox"]:checked) {
  border-color: #0f766e;
  background: #e6f4f1;
}
@container (min-width: 480px) {
  .card { grid-template-columns: 160px 1fr; align-items: center; }
}
@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}`,
              explanation:
                "Satu komponen adaptif memanfaatkan `@container`, `:has()`, dan guard `prefers-reduced-motion` murni dengan CSS modern.",
            },
            stepByStep: [
              "Pasang `container-type: inline-size` pada wrapper slot tempat komponen akan dipasang.",
              "Gunakan `grid-template-rows: subgrid` saat menyelaraskan kartu dalam satu baris grid.",
              "Manfaatkan `:has()` untuk styling state parent (misal form invalid atau checkbox aktif) tanpa JS tambahan.",
              "Pastikan setiap transisi hanya menyentuh `transform`/`opacity` dan menghormati `prefers-reduced-motion`.",
            ],
            commonMistakes: [
              "Menaruh `container-type: inline-size` di elemen yang sama dengan yang di-query di `@container` (harus di elemen parent-nya).",
              "Menganimasikan `margin-top` atau `height` yang membuat animasi patah-patah di HP kelas menengah.",
            ],
            bestPractices: [
              "Di Tailwind CSS v4, gunakan `@container` dan prefix `@md:` bawaan tanpa perlu plugin tambahan.",
              "Gunakan durasi transisi mikro 150–220ms agar UI terasa responsif dan tidak lamban.",
            ],
            exercise: {
              prompt:
                "Buat aturan CSS agar elemen `.task-card` berubah warna border menjadi hijau saat checkbox di dalamnya dicentang, tanpa menulis satu baris JavaScript pun.",
              hint: "Gunakan pseudo-class `:has(input:checked)`.",
              expectedOutcome:
                "`.task-card:has(input[type='checkbox']:checked) { border-color: #15803d; }` bekerja instan di semua browser modern.",
            },
            summary:
              "Container Queries, Subgrid, `:has()`, dan animasi GPU-safe membuat CSS modern jauh lebih modular, cepat, dan minim kode JavaScript tambahan.",
            furtherReading: [
              {
                title: "web.dev — Container Queries & Modern CSS",
                url: "https://web.dev/",
                note: "Panduan resmi Google Developers tentang fitur CSS modern.",
              },
            ],
          },
        },
      ],
    },
  ],

  "javascript-modern-dom-async": [
    {
      title: "Modul 3: Ekosistem Tooling — ES Modules, npm, Vite & Code Quality",
      description: "Menghubungkan pengetahuan JS murni ke workflow proyek modern (npm, package.json, Vite, ESLint).",
      lessons: [
        {
          title: "ES Modules, npm / package.json, SemVer, Vite Bundler & ESLint/Prettier",
          slug: "es-modules-npm-vite-tooling",
          summary:
            "Memahami cara kerja ekosistem paket JavaScript modern dari `import/export` hingga build cepat dengan Vite.",
          estimatedMinutes: 22,
          sourceKeys: ["vite", "mdn", "nodejs"],
          content: {
            learningObjective:
              "Mampu mengelola dependensi di `package.json` (SemVer + lockfile), membedakan `dependencies` vs `devDependencies`, serta menggunakan ES Modules dan Vite.",
            introduction:
              "Salah satu hambatan terbesar setelah belajar JS dasar adalah kebingungan saat melihat `package.json`, `package-lock.json`, `^1.2.3`, `import/export`, dan kenapa butuh bundler seperti Vite.",
            mainExplanation:
              "**ES Modules (`import`/`export`)** memecah kode JS ke file modular dengan scope terisolasi. **npm** (atau `pnpm`) mengelola paket eksternal melalui **`package.json`** (`dependencies` untuk kode yang ikut berjalan di produksi, `devDependencies` untuk alat build/lint/test seperti TypeScript, Vite, ESLint) serta **`package-lock.json`** yang wajib di-commit agar seluruh mesin mendapat versi paket identik. Pahami **Semantic Versioning (`MAJOR.MINOR.PATCH`)**: `^1.4.2` mengizinkan update minor/patch otomatis, sedangkan `~1.4.2` hanya patch. **Vite** memanfaatkan ES Modules native browser saat development (startup instan dalam milidetik) dan mem-bundle + tree-shaking kode saat `npm run build` agar ukuran JS produksi sekecil mungkin.",
            conceptBreakdown: [
              {
                title: "dependencies vs devDependencies & Lockfile",
                detail:
                  "Commit `package-lock.json` ke Git, jangan pernah commit `node_modules/`. Di CI/CD gunakan `npm ci` agar instalasi 100% deterministik.",
              },
              {
                title: "Tree-Shaking di Vite",
                detail:
                  "Named exports (`export function formatRupiah`) memungkinkan bundler membuang fungsi tak terpakai secara otomatis saat build produksi.",
              },
            ],
            practicalExample:
              "Menjalankan `npm run typecheck && npm run lint && npm run build` sebagai gerbang kualitas sebelum commit agar typo, unused variable, dan format berantakan tertangkap otomatis.",
            codeExample: {
              language: "json",
              filename: "package.json",
              code: `{
  "name": "my-fullstack-client",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "lint": "eslint src",
    "audit:sec": "npm audit --omit=dev"
  },
  "dependencies": { "lucide-react": "^0.460.0" },
  "devDependencies": { "vite": "^6.0.0", "typescript": "^5.7.0" }
}`,
              explanation:
                "Struktur `package.json` modern memakai `\"type\": \"module\"`, memisahkan runtime vs dev dependencies, dan merangkai script verifikasi kualitas.",
            },
            stepByStep: [
              "Gunakan named export untuk utility agar tree-shaking berjalan optimal.",
              "Pasang paket runtime dengan `npm install <pkg>` dan alat dev dengan `npm install -D <pkg>`.",
              "Commit `package-lock.json` dan pastikan `node_modules/` ada di `.gitignore`.",
              "Jalankan `npm audit` berkala untuk mendeteksi celah keamanan pada dependensi pihak ketiga.",
            ],
            commonMistakes: [
              "Meng-commit folder `node_modules/` puluhan ribu file ke Git.",
              "Mengedit `package.json` tanpa tahu arti tanda `^` vs `~` atau lupa menjalankan `npm ci` di CI.",
              "Menginstall library besar (seperti moment.js/lodash penuh) hanya untuk 1 fungsi kecil yang sudah ada di JS native (`Intl.DateTimeFormat`).",
            ],
            bestPractices: [
              "Gunakan `Intl.NumberFormat` & `Intl.DateTimeFormat` bawaan browser ketimbang library format tanggal/mata uang berat.",
              "Konfigurasikan ESLint + Prettier agar gaya kode konsisten tanpa perdebatan spasi saat code review.",
            ],
            exercise: {
              prompt:
                "Jika sebuah library berada di versi `2.3.1`, versi mana saja yang boleh terpasang otomatis oleh `^2.3.1` vs `~2.3.1`?",
              hint: "`^` mengunci angka MAJOR (2.x.x); `~` mengunci MAJOR.MINOR (2.3.x).",
              expectedOutcome:
                "`^2.3.1` mengizinkan `>=2.3.1 <3.0.0`; `~2.3.1` hanya mengizinkan `>=2.3.1 <2.4.0`.",
            },
            summary:
              "Menguasai ES Modules, `package.json`/SemVer/lockfile, Vite, dan linter mengubahmu dari penulis skrip lepas menjadi engineer yang siap bekerja di codebase profesional.",
            furtherReading: [
              {
                title: "Vite Official Guide",
                url: "https://vite.dev/guide/",
                note: "Dokumentasi resmi bundler frontend modern.",
              },
            ],
          },
        },
      ],
    },
  ],

  "frontend-react-nextjs-app-router": [
    {
      title: "Modul 3: State Management Skala Besar & Optimasi Performa Frontend",
      description: "Memisahkan Server State vs Client State, anti race-condition, dan menembus Core Web Vitals hijau.",
      lessons: [
        {
          title: "State Management (Zustand/Context), TanStack Query & Fix Race Condition (AbortController)",
          slug: "state-management-tanstack-query-abortcontroller",
          summary:
            "Memisahkan client UI state dari server cache dan membasmi bug data tertukar tanpa pernah memakai hack `setTimeout`.",
          estimatedMinutes: 25,
          sourceKeys: ["react", "mdn"],
          content: {
            learningObjective:
              "Mampu membedakan Server State vs Client UI State, memilih Context/Zustand/TanStack Query secara tepat, dan mencegah race condition fetch dengan `AbortController`.",
            introduction:
              "Sebagian besar keruwetan Redux/state management di proyek pemula muncul karena mencampurkan data hasil API (*Server State*) ke dalam store global client secara manual.",
            mainExplanation:
              "Klasifikasikan state frontend menjadi 4 jenis: **URL State** (filter/pencarian/halaman di query string `?q=...&page=2` agar bisa di-bookmark dan di-refresh), **Local State** (`useState` untuk input/modal lokal), **Client Global State** (tema gelap, keranjang belanja, sidebar — cukup pakai Context ringan atau **Zustand**), dan **Server State** (data dari database/API yang butuh caching, deduplikasi, background refetch, dan optimistic update — tangani dengan Server Components di Next.js atau **TanStack Query** di SPA). Saat menulis efek fetch manual di client, **jangan pernah memperbaiki race condition dengan `setTimeout`** — gunakan **`AbortController`** di cleanup `useEffect` agar respons request lama otomatis dibatalkan saat user mengetik kata kunci baru.",
            conceptBreakdown: [
              {
                title: "URL sebagai State Utama Filter",
                detail:
                  "Menaruh filter pencarian & pagination di URL query params membuat halaman shareable dan tombol Back browser bekerja natural.",
              },
              {
                title: "AbortController Anti Race Condition",
                detail:
                  "Jika user mengetik 're' lalu 'react', request 're' yang selesai belakangan tidak boleh menimpa hasil 'react' — batalkan langsung via `controller.abort()`.",
              },
            ],
            practicalExample:
              "Kotak pencarian katalog di StackCraft menyimpan filter ke URL + membatalkan fetch sebelumnya via `AbortController`, sedangkan tema gelap & ukuran teks disimpan di state client + `localStorage`.",
            codeExample: {
              language: "typescript",
              filename: "use-safe-search.ts",
              code: `useEffect(() => {
  const controller = new AbortController();
  setLoading(true);
  fetch(\`/api/courses?q=\${encodeURIComponent(query)}\`, { signal: controller.signal })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status))))
    .then((data) => setItems(data.items))
    .catch((err) => {
      if (err?.name !== "AbortError") setError("Gagal memuat data.");
    })
    .finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
  return () => controller.abort();
}, [query]);`,
              explanation:
                "Cleanup `controller.abort()` menjamin respons request lama yang lambat tidak akan pernah menimpa hasil pencarian terbaru.",
            },
            stepByStep: [
              "Simpan filter, sort, dan halaman aktif di URL searchParams terlebih dahulu.",
              "Gunakan Server Components (Next.js) atau TanStack Query untuk data dari API; hindari menumpuk data API di store global manual.",
              "Gunakan Zustand/Context khusus untuk state UI global yang benar-benar lintas banyak komponen.",
              "Selalu pasang `AbortController` di setiap `fetch()` yang dipicu oleh perubahan input di `useEffect`.",
            ],
            commonMistakes: [
              "Memakai `setTimeout` untuk menambal race condition — hanya menyembunyikan bug sampai koneksi user melambat.",
              "Menaruh semua state termasuk input form sementara ke global store sehingga memicu re-render satu aplikasi.",
            ],
            bestPractices: [
              "Tambahkan debounce 250–300ms pada search input PLUS `AbortController` untuk hemat bandwidth sekaligus bebas race condition.",
              "Terapkan optimistic UI pada aksi cepat (bookmark/like) dengan rollback otomatis jika request API gagal.",
            ],
            exercise: {
              prompt:
                "User mengetik 'sql' (request 1 lambat 900ms) lalu langsung menggantinya jadi 'react' (request 2 cepat 120ms). Apa yang terjadi tanpa `AbortController`, dan bagaimana `AbortController` mencegahnya?",
              hint: "Perhatikan urutan kedatangan respons, bukan urutan pengiriman request.",
              expectedOutcome:
                "Tanpa AbortController, hasil 'sql' datang belakangan dan menimpa layar padahal kotak input bertuliskan 'react'. Dengan AbortController, request 1 langsung dibatalkan saat query berubah.",
            },
            summary:
              "Pisahkan URL State, Client UI State (Zustand/Context), dan Server State (RSC/TanStack Query), lalu selalu lindungi fetch reaktif dengan `AbortController`.",
            furtherReading: [
              {
                title: "React Docs — Synchronizing with Effects & Cleanup",
                url: "https://react.dev/learn/synchronizing-with-effects",
                note: "Panduan resmi mencegah race condition di React.",
              },
            ],
          },
        },
        {
          title: "Optimasi Performa Frontend: Core Web Vitals (LCP, INP, CLS) & Bundle Hygiene",
          slug: "frontend-performance-core-web-vitals",
          summary:
            "Mengukur dan mempercepat waktu muat nyata user: LCP < 2.5s, INP < 200ms, CLS < 0.1, code splitting, dan optimasi gambar/font.",
          estimatedMinutes: 22,
          sourceKeys: ["webdev", "nextjs"],
          content: {
            learningObjective:
              "Mampu mendiagnosis dan memperbaiki 3 metrik Core Web Vitals (LCP, INP, CLS) serta memangkas ukuran bundle JavaScript di React/Next.js.",
            introduction:
              "Aplikasi yang terasa cepat di laptop developer ber-RAM 16GB sering terasa lemot dan melompat-lompat di HP 4G. Optimasi performa yang baik selalu berbasis pengukuran nyata, bukan tebakan.",
            mainExplanation:
              "Fokus pada 3 metrik utama **Core Web Vitals**: **LCP (Largest Contentful Paint <= 2.5s)** — seberapa cepat elemen hero utama tampil (optimalkan dengan preload gambar hero, format WebP/AVIF, SSR, dan hindari blocking script); **INP (Interaction to Next Paint <= 200ms)** — seberapa responsif halaman saat tombol diklik atau input diketik (pecah pekerjaan JS berat, hindari re-render tak perlu, gunakan lazy loading untuk editor berat seperti CodeMirror/Chart); dan **CLS (Cumulative Layout Shift <= 0.1)** — cegah tampilan bergeser mendadak dengan selalu menentukan `width`/`height` atau `aspect-ratio` pada gambar, iframe, dan skeleton loading. Di Next.js App Router, biarkan komponen statis tetap menjadi **Server Component** agar 0 KB JS dikirim ke browser.",
            conceptBreakdown: [
              {
                title: "LCP, INP & CLS",
                detail:
                  "LCP = kecepatan tampil utama; INP = kecepatan respons interaksi; CLS = kestabilan posisi layout saat loading.",
              },
              {
                title: "Code Splitting & Dynamic Import",
                detail:
                  "Muat modul berat (CodeMirror, library PDF, chart besar) hanya di halaman yang memakainya lewat `next/dynamic` atau `React.lazy`.",
              },
            ],
            practicalExample:
              "Di StackCraft, halaman `/courses` hanya memuat ~112 KB First Load JS, sedangkan CodeMirror 6 hanya diunduh saat user benar-benar membuka `/learn/...` atau `/playground`.",
            codeExample: {
              language: "tsx",
              filename: "lazy-heavy-editor.tsx",
              code: `import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("@/components/AnalyticsChart"), {
  ssr: false,
  loading: () => <div className="h-[320px] rounded-xl bg-slate-100 animate-pulse" />,
});

// Selalu beri dimensi/aspect-ratio agar CLS = 0:
export function HeroBanner() {
  return <img src="/banner.webp" alt="Banner" width={1200} height={630} fetchPriority="high" />;
}`,
              explanation:
                "Dynamic import menahan library berat di luar bundle awal, dan skeleton setinggi persis komponen mencegah layout shift (CLS = 0).",
            },
            stepByStep: [
              "Ukur dulu memakai Chrome DevTools Lighthouse & Network tab (throttling Slow 4G).",
              "Pastikan gambar di bawah lipatan memakai `loading=\"lazy\"` dan gambar hero memakai `fetchPriority=\"high\"` + dimensi eksplisit.",
              "Gunakan `next/dynamic` untuk library berat dan cek hasil `First Load JS` setiap `npm run build`.",
              "Pertahankan komponen non-interaktif sebagai Server Component agar bundle client tetap ramping.",
            ],
            commonMistakes: [
              "Menaruh `'use client'` di root layout atau membungkus seluruh halaman padahal cuma 1 tombol yang interaktif.",
              "Memuat gambar 4 MB asli dari kamera tanpa kompresi WebP dan tanpa `width`/`height`.",
              "Memakai `useMemo`/`useCallback` di mana-mana tanpa profiling (optimasi prematur yang bikin kode rumit).",
            ],
            bestPractices: [
              "Selalu gunakan `font-display: swap` pada webfont agar teks langsung terbaca tanpa FOIT.",
              "Pantau tabel ukuran bundle Next.js setiap selesai menambah dependency baru.",
            ],
            exercise: {
              prompt:
                "Sebuah halaman blog memiliki skor CLS buruk (0.38) karena banner gambar dan iklan muncul terlambat lalu mendorong teks ke bawah. Bagaimana cara menurunkannya di bawah 0.1?",
              hint: "Pesan ruang tinggi wadah sejak render pertama sebelum gambar selesai diunduh.",
              expectedOutcome:
                "Tetapkan `width`/`height` atau `aspect-video` pada gambar dan tinggi minimum tetap (`min-h-[...]`) pada slot dinamis sehingga teks tidak bergeser.",
            },
            summary:
              "Ukur dengan Core Web Vitals (LCP, INP, CLS), pertahankan Server Components, lazy-load modul berat, dan selalu kunci dimensi media agar pengalaman web terasa instan.",
            furtherReading: [
              {
                title: "web.dev — Core Web Vitals",
                url: "https://web.dev/articles/vitals",
                note: "Dokumentasi resmi Google tentang LCP, INP, dan CLS.",
              },
            ],
          },
        },
      ],
    },
  ],

  "database-engineering-sql-postgresql": [
    {
      title: "Modul 3: ORM Modern (Prisma/Drizzle), Migrations & MongoDB NoSQL",
      description: "Mengelola evolusi skema SQL secara aman di tim serta memahami pemodelan dokumen MongoDB.",
      lessons: [
        {
          title: "Type-Safe ORM (Prisma / Drizzle), Schema Migrations & Connection Pooling",
          slug: "orm-prisma-drizzle-migrations-pooling",
          summary:
            "Mengelola perubahan tabel produksi tanpa kehilangan data memakai migration versioned dan ORM bertipe aman.",
          estimatedMinutes: 25,
          sourceKeys: ["prisma", "postgres"],
          content: {
            learningObjective:
              "Mampu menjelaskan cara kerja Schema Migration (expand-and-contract), membedakan Prisma vs Drizzle vs Raw SQL, dan menghindari jebakan N+1 pada ORM.",
            introduction:
              "Mengubah kolom tabel langsung secara manual di phpMyAdmin/pgAdmin produksi adalah resep bencana: server staging dan produksi jadi tidak sinkron dan deployment berikutnya mudah crash.",
            mainExplanation:
              "Setiap perubahan struktur tabel wajib dicatat sebagai **versioned migration file** di Git (`001_init.sql`, `002_add_user_phone.sql`) agar semua environment berkembang secara deterministik. Di ekosistem TypeScript modern, **Prisma** dan **Drizzle ORM** menghasilkan tipe TypeScript otomatis dari skema database sehingga typo nama kolom langsung tertangkap saat compile. Untuk perubahan skema tanpa downtime di produksi, terapkan pola **Expand-and-Contract** (tambah kolom baru opsional dulu -> deploy kode yang menulis ke kedua kolom -> migrasi data lama -> baru hapus kolom lama di rilis terpisah). Ingat pula: ORM bukan alasan lupa SQL — selalu inspeksi query yang dihasilkan ORM agar tidak terjebak N+1 query atau kehilangan index.",
            conceptBreakdown: [
              {
                title: "Expand-and-Contract Migration",
                detail:
                  "Jangan langsung `DROP COLUMN` atau `RENAME COLUMN` di produksi saat kode lama masih jalan; tambah kolom baru dulu, backfill, baru bersihkan di rilis berikutnya.",
              },
              {
                title: "Prisma vs Drizzle vs SQL Murni",
                detail:
                  "Prisma unggul di DX skema deklaratif & Studio; Drizzle super ringan & sangat dekat dengan sintaks SQL asli; SQL murni tetap penting untuk laporan analitik/window functions kompleks.",
              },
            ],
            practicalExample:
              "Saat menambah fitur `youtube_url` di tabel `lessons`, StackCraft memakai migrasi non-destruktif (`ALTER TABLE ... ADD COLUMN ... DEFAULT ''`) sehingga seluruh data progress user lama tetap aman 100%.",
            codeExample: {
              language: "sql",
              filename: "002_safe_migration.sql",
              code: `-- Migrasi AMAN (non-destruktif, zero downtime):
-- 1. Tambah kolom baru dengan DEFAULT atau NULLABLE
ALTER TABLE enrollments
  ADD COLUMN certificate_code TEXT;

-- 2. Buat index tanpa mengunci tabel tulis di PostgreSQL
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_enrollments_cert
  ON enrollments (certificate_code);`,
              explanation:
                "Penambahan kolom nullable/default dan `CREATE INDEX CONCURRENTLY` memungkinkan migrasi berjalan aman tanpa memblokir transaksi pengguna.",
            },
            stepByStep: [
              "Simpan seluruh perubahan DDL dalam file migrasi berurutan di repositori Git.",
              "Uji migrasi di salinan database staging sebelum menyentuh produksi.",
              "Gunakan `include`/eager loading pada ORM dan aktifkan query logging di dev untuk mendeteksi N+1.",
              "Pasang connection pool (mis. PgBouncer / Prisma Accelerate) saat memakai lingkungan serverless.",
            ],
            commonMistakes: [
              "Menjalankan `prisma db push --force-reset` atau `migrate:fresh` di database produksi (menghapus seluruh data!).",
              "Mengubah kolom menjadi `NOT NULL` tanpa nilai `DEFAULT` pada tabel yang sudah berisi jutaan baris.",
            ],
            bestPractices: [
              "Selalu ambil backup/snapshot database sesaat sebelum menjalankan migrasi besar di produksi.",
              "Pisahkan skrip `seed` (idempoten) dari file migrasi struktur tabel.",
            ],
            exercise: {
              prompt:
                "Kamu ingin mengganti nama kolom `full_name` menjadi `display_name` di tabel `users` produksi yang sedang dipakai aktif tanpa membuat aplikasi error 500 saat deploy. Jelaskan tahap amannya.",
              hint: "Gunakan pola Expand-and-Contract dalam 2–3 rilis kecil.",
              expectedOutcome:
                "1) Tambah `display_name` nullable + update kode agar baca `display_name ?? full_name` dan tulis ke keduanya, 2) Backfill baris lama, 3) Hapus `full_name` setelah kode lama mati semua.",
            },
            summary:
              "ORM bertipe aman mempercepat pengembangan, tetapi keandalan database tetap ditentukan oleh migrasi versioned non-destruktif, connection pooling, dan kewaspadaan terhadap query SQL di balik layar.",
            furtherReading: [
              {
                title: "Prisma ORM & Migrations Documentation",
                url: "https://www.prisma.io/docs",
                note: "Dokumentasi resmi pemodelan skema dan migrasi Prisma.",
              },
            ],
          },
        },
        {
          title: "MongoDB Document Modeling: Embedding vs Referencing & Kapan Pilih NoSQL",
          slug: "mongodb-document-modeling-nosql",
          summary:
            "Memodelkan data dokumen JSON secara benar di MongoDB dan mengambil keputusan objektif antara PostgreSQL vs MongoDB.",
          estimatedMinutes: 22,
          sourceKeys: ["mongodb", "postgres"],
          content: {
            learningObjective:
              "Mampu menentukan kapan menggunakan Embedding vs Referencing di MongoDB serta memilih secara objektif antara SQL (PostgreSQL) dan Document NoSQL (MongoDB).",
            introduction:
              "Banyak pemula menganggap MongoDB berarti 'tanpa desain skema' lalu menumpuk semua array tak terbatas di dalam satu dokumen hingga menyentuh batas 16 MB dan performa query anjlok.",
            mainExplanation:
              "Prinsip emas pemodelan dokumen di **MongoDB** adalah: *data yang selalu dibaca bersamaan, simpan bersamaan (**Embedding**)* — misalnya objek `address` atau daftar kecil `tags` di dalam dokumen `order`. Sebaliknya, gunakan **Referencing** (menyimpan `ObjectId` seperti foreign key) untuk relasi *unbounded* (array yang tumbuh terus tanpa batas seperti jutaan komentar atau log transaksi) serta relasi *many-to-many* yang sering diupdate terpisah. Kapan memilih **PostgreSQL vs MongoDB**? Jadikan **PostgreSQL** sebagai default untuk aplikasi bisnis dengan relasi kuat, transaksi keuangan ACID, dan pelaporan analitik SQL (apalagi Postgres punya tipe `JSONB` yang bisa di-index!). Pilih **MongoDB** untuk katalog produk dengan atribut super heterogen, CMS dokumen fleksibel, atau ingestion event log bervolume besar.",
            conceptBreakdown: [
              {
                title: "Embedding vs Referencing",
                detail:
                  "Embed untuk hubungan 1-ke-sedikit yang dibaca bareng (item di 1 invoice); Reference untuk 1-ke-jutaan (komentar/log) agar dokumen tidak meledak melebihi limit 16 MB.",
              },
              {
                title: "PostgreSQL JSONB Hybrid",
                detail:
                  "Jika 90% datamu relasional dan hanya 10% butuh kolom fleksibel (metadata pengaturan), PostgreSQL + kolom `JSONB` sering lebih sederhana daripada memelihara 2 jenis database.",
              },
            ],
            practicalExample:
              "Dokumen `order` di e-commerce meng-embed snapshot `items[]` (nama & harga produk saat dibeli agar riwayat invoice tidak berubah walau harga katalog naik), namun me-reference `userId`.",
            codeExample: {
              language: "json",
              filename: "order-document-model.json",
              code: `{
  "_id": "ord_2026_001",
  "userId": "usr_42",
  "status": "paid",
  "shippingAddress": { "city": "Bekasi", "postalCode": "17530" },
  "items": [
    { "productId": "prd_9", "titleSnapshot": "Keyboard Mechanical", "qty": 1, "unitPrice": 650000 }
  ],
  "totalAmount": 650000
}`,
              explanation:
                "Snapshot item & alamat di-embed karena jumlahnya terbatas dan selalu dibaca bersama invoice, sementara `userId` di-reference.",
            },
            stepByStep: [
              "Petakan dulu pola baca/tulis aplikasi (*access patterns*) sebelum mendesain koleksi MongoDB.",
              "Gunakan Embedding hanya jika jumlah sub-dokumen terbatas (ratusan, bukan jutaan) dan dibaca bersama induknya.",
              "Pasang JSON Schema Validation di koleksi MongoDB dan buat compound index sesuai query filter + sort.",
              "Pilih PostgreSQL sebagai default jika sistem sarat relasi transaksi finansial dan JOIN analitik.",
            ],
            commonMistakes: [
              "Memasukkan array `logs[]` atau `comments[]` tanpa batas ke dalam satu dokumen induk hingga menembus batas 16 MB.",
              "Memakai MongoDB lalu meniru pola JOIN berat 6 tabel pakai `$lookup` berulang — tanda kuat datanya sebenarnya relasional.",
            ],
            bestPractices: [
              "Terapkan pola *Subset Pattern* (simpan 10 review terbaru di dokumen produk, sisanya di koleksi `reviews` terpisah).",
              "Periksa selalu rencana query MongoDB memakai `.explain('executionStats')` untuk memastikan `IXSCAN`, bukan `COLLSCAN`.",
            ],
            exercise: {
              prompt:
                "Untuk sebuah aplikasi media sosial, apakah daftar `followers` (bisa jutaan user) sebaiknya di-embed di dokumen `user` atau dipisah ke koleksi `follows` (referencing)?",
              hint: "Pertimbangkan batas ukuran dokumen 16 MB dan frekuensi update array.",
              expectedOutcome:
                "Wajib dipisah ke koleksi `follows` (referencing) karena jumlahnya tidak terbatas (*unbounded*); cukup simpan counter `followersCount` di dokumen `user`.",
            },
            summary:
              "MongoDB tetap membutuhkan desain skema ketat berbasis access pattern (Embedding untuk data terbatas, Referencing untuk data tak terbatas), sementara PostgreSQL tetap menjadi default terkuat untuk sistem relasional.",
            furtherReading: [
              {
                title: "MongoDB Data Modeling Guides",
                url: "https://www.mongodb.com/docs/manual/data-modeling/",
                note: "Dokumentasi resmi pola desain dokumen MongoDB.",
              },
            ],
          },
        },
      ],
    },
  ],

  "software-engineering-git-clean-code-testing": [
    {
      title: "Modul 3: Spec-Driven Development, Design Patterns & Blameless Code Review",
      description: "Disiplin rekayasa software modern untuk kolaborasi tim manusia dan AI coding agent.",
      lessons: [
        {
          title: "Spec-Driven Development, Design Patterns Praktis & Blameless Code Review",
          slug: "spec-driven-development-design-patterns",
          summary:
            "Menulis spesifikasi ala PRD sebelum coding, menerapkan Dependency Injection/Repository Pattern secukupnya, dan melakukan code review profesional.",
          estimatedMinutes: 22,
          sourceKeys: ["github", "progit"],
          content: {
            learningObjective:
              "Mampu menyusun spesifikasi fitur ringkas sebelum coding (Spec-Driven Development), memakai 3 design pattern paling berguna di fullstack, dan menulis komentar code review yang konstruktif.",
            introduction:
              "Banyak proyek gagal bukan karena developer tidak bisa menulis sintaks, melainkan karena langsung ngoding tanpa spesifikasi jelas, kode saling mengunci tanpa batas modul, dan budaya review yang penuh ego.",
            mainExplanation:
              "**Spec-Driven Development** (populer kembali di era AI coding lewat pendekatan seperti GitHub Spec Kit) meminta tim menuliskan kontrak singkat sebelum menulis kode: tujuan fitur, alur user, skema data/API, edge case, dan kriteria lulus (*acceptance criteria*). Di tingkat arsitektur kode, kamu tidak perlu menghafal 23 pola Gang of Four — cukup kuasai 3 pola yang paling sering menyelamatkan proyek fullstack: **Dependency Injection** (menyuntikkan service/database sebagai parameter agar mudah di-unit-test), **Repository / Service Layer** (memisahkan query SQL dari HTTP controller), dan **Strategy Pattern** (mengganti metode pembayaran/notifikasi tanpa `if-else` raksasa). Saat mereview Pull Request orang lain, terapkan **Blameless Code Review**: bahas kode, dampak bug, dan saran perbaikan secara objektif tanpa pernah merendahkan penulisnya.",
            conceptBreakdown: [
              {
                title: "Spec-Driven + Acceptance Criteria",
                detail:
                  "Spesifikasi 1 halaman sebelum coding memangkas revisi bolak-balik hingga 70%, baik saat bekerja bersama tim maupun AI coding agent.",
              },
              {
                title: "Dependency Injection (DI)",
                detail:
                  "Mengirim dependency (`emailSender`, `db`) lewat constructor/parameter membuat fungsi bisa dites dalam milidetik tanpa memanggil server eksternal sungguhan.",
              },
            ],
            practicalExample:
              "Sebelum membangun fitur voucher diskon, engineer menulis spec berisi batas kuota, kadaluarsa, dan rule tidak boleh minus; lalu memisahkan kalkulasi diskon ke fungsi murni yang mudah dites.",
            codeExample: {
              language: "typescript",
              filename: "strategy-di.ts",
              code: `export interface PaymentStrategy {
  charge(amountIdr: number): Promise<{ txId: string }>;
}

// Dependency Injection: OrderService tidak terkunci pada 1 provider bayar
export class OrderService {
  constructor(private readonly payment: PaymentStrategy) {}

  async checkout(amountIdr: number) {
    if (amountIdr <= 0) throw new Error("Total harus lebih dari 0");
    return this.payment.charge(amountIdr);
  }
}`,
              explanation:
                "Dengan Strategy + Dependency Injection, menukar gateway pembayaran atau menyuntikkan mock saat unit test cukup mengganti argumen constructor.",
            },
            stepByStep: [
              "Tulis Mini-Spec (Tujuan, API/Schema, Edge Cases, Acceptance Criteria) sebelum membuka editor kode.",
              "Pisahkan HTTP handler, business logic (service), dan akses database (repository).",
              "Gunakan Dependency Injection untuk layanan eksternal (email, payment, storage) agar unit test tetap cepat.",
              "Tulis komentar PR berbasis bukti (misal: 'Nit:', 'Suggestion:', 'Blocker: potensi XSS di baris 42').",
            ],
            commonMistakes: [
              "Menerapkan terlalu banyak lapisan abstraksi/Factory Pattern pada fitur CRUD sederhana (*over-engineering*).",
              "Menulis komentar review sarkastik ('kode siapa nih?') alih-alih memberi alternatif konkret.",
            ],
            bestPractices: [
              "Bedakan komentar review antara **Blocker** (bug/security) dan **Nit** (gaya bahasa opsional).",
              "Jaga Pull Request kecil (<400 baris) agar reviewer benar-benar teliti membaca detailnya.",
            ],
            exercise: {
              prompt:
                "Ubah komentar review agresif ini menjadi Blameless Code Review: 'Parah banget API key ditaruh di frontend, emang ga pernah belajar security ya?'",
              hint: "Sebutkan fakta, risiko teknis, dan saran solusi spesifik.",
              expectedOutcome:
                "'Blocker (Security): Saya melihat API key masih ter-hardcode di komponen frontend sehingga bisa dibaca publik lewat DevTools. Saran saya pindahkan key ke environment variable server dan panggil lewat route handler `/api/...`.'",
            },
            summary:
              "Spec-Driven Development menjaga arah fitur, 3 design pattern inti menjaga kode tetap modular & testable, dan Blameless Code Review membangun tim engineering yang kuat.",
            furtherReading: [
              {
                title: "GitHub Spec Kit & Engineering Best Practices",
                url: "https://github.com/github/spec-kit",
                note: "Toolkit open source untuk alur Spec-Driven Development.",
              },
            ],
          },
        },
      ],
    },
  ],

  "capstone-fullstack-production": [
    {
      title: "Modul 3: Monetisasi, Payment Webhook & Post-Launch Operations",
      description: "Membawa proyek capstone melewati garis finish: integrasi pembayaran, monitoring live, dan maintenance.",
      lessons: [
        {
          title: "Integrasi Payment Webhook, Monitoring Produksi & Post-Launch Maintenance",
          slug: "fullstack-payment-deployment-launch",
          summary:
            "Checklist akhir membawa produk fullstack ke pengguna nyata: transaksi aman, uptime monitoring, backup otomatis, dan iterasi berbasis feedback.",
          estimatedMinutes: 25,
          sourceKeys: ["nextjs", "owasp", "github"],
          content: {
            learningObjective:
              "Mampu mengintegrasikan alur pembayaran end-to-end yang aman, memasang uptime & error monitoring produksi, dan menjalankan siklus rilis pasca-peluncuran.",
            introduction:
              "Hari peluncuran (*launch day*) bukan akhir proyek — justru hari pertama software benar-benar bertemu pengguna, jaringan lambat, input aneh, dan transaksi uang nyata.",
            mainExplanation:
              "Untuk membawa proyek Fullstack ke level siap produksi/portofolio unggulan: (1) bangun alur **checkout + webhook terverifikasi HMAC & idempoten** dengan status mesin jelas (`pending -> paid -> fulfilled / expired / refunded`), (2) pastikan semua variabel rahasia terisolasi di environment production (`APP_DEBUG=false`, secure cookies, CORS ketat), (3) pasang **uptime check** ke `/api/health`, error alert (Sentry), dan cron **Backup 3-2-1** database, serta (4) lengkapi repositori dengan arsitektur README, ERD, screenshot desktop & mobile `375px`, serta bukti tes otomatis yang hijau di GitHub Actions.",
            conceptBreakdown: [
              {
                title: "State Machine Status Pesanan",
                detail:
                  "Cegah transisi status ilegal (misal `refunded` balik jadi `paid`) dengan memvalidasi transisi yang sah di server dalam transaksi database.",
              },
              {
                title: "Day-2 Production Readiness",
                detail:
                  "Aplikasi siap rilis wajib punya 4 hal: health endpoint, error monitoring, backup + rencana rollback, dan dokumentasi setup <= 3 perintah.",
              },
            ],
            practicalExample:
              "Proyek SaaS portofolio menampilkan demo live dengan mode sandbox payment gateway, pipeline GitHub Actions CI hijau, dan halaman `/api/health` yang dipantau setiap 5 menit.",
            codeExample: {
              language: "typescript",
              filename: "order-state-machine.ts",
              code: `type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled" | "refunded";

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["paid", "cancelled"],
  paid: ["fulfilled", "refunded"],
  fulfilled: ["refunded"],
  cancelled: [],
  refunded: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}`,
              explanation:
                "State machine eksplisit mencegah bug status pesanan lompat atau terproses mundur akibat webhook yang datang terlambat.",
            },
            stepByStep: [
              "Validasi seluruh transisi status bisnis (order/subscription) dengan state machine eksplisit di backend.",
              "Verifikasi mode produksi: debug mati, HTTPS aktif, rate limiter aktif, dan backup database terjadwal.",
              "Jalankan smoke test end-to-end (register -> aksi inti -> reload F5 -> verifikasi data tersimpan) di HP 375px & desktop.",
              "Publikasikan studi kasus portofolio berisi masalah bisnis, keputusan arsitektur, dan trade-off yang kamu ambil.",
            ],
            commonMistakes: [
              "Mengubah status pesanan menjadi `paid` langsung dari callback frontend tanpa verifikasi webhook server-to-server.",
              "Deploy ke server lalu melupakannya tanpa alert error dan tanpa backup database otomatis.",
            ],
            bestPractices: [
              "Gunakan mode sandbox resmi payment gateway (Midtrans/Xendit/Stripe Test Mode) untuk demo portofolio yang bisa diuji recruiter.",
              "Siapkan langkah rollback satu-perintah jika rilis baru memicu lonjakan error 5xx.",
            ],
            exercise: {
              prompt:
                "Periksa apakah transisi `cancelled -> paid` diperbolehkan pada state machine pesanan standar, dan apa yang harus dilakukan jika webhook `paid` terlambat datang setelah pesanan kedaluwarsa?",
              hint: "Jangan langsung memaksa pesanan aktif kembali tanpa pemeriksaan stok/refund otomatis.",
              expectedOutcome:
                "Transisi `cancelled -> paid` ditolak; catat insiden ke tabel audit/alert untuk memicu proses refund atau konfirmasi admin manual.",
            },
            summary:
              "Produk fullstack matang memadukan state machine bisnis yang ketat, webhook aman, monitoring produksi, backup 3-2-1, dan dokumentasi portofolio yang memikat.",
            furtherReading: [
              {
                title: "Next.js Production Checklist",
                url: "https://nextjs.org/docs/app/guides/production-checklist",
                note: "Daftar periksa resmi sebelum meluncurkan aplikasi Next.js ke produksi.",
              },
            ],
          },
        },
      ],
    },
  ],
};
