import type { WorkbenchConfig } from "@/components/FullstackCodeWorkbench";

export interface BedahCourseMeta {
  id: string;
  videoId: string;
  youtubeUrl: string;
  title: string;
  channel: string;
  channelUrl: string;
  publishedAt: string;
  totalDurationLabel: string;
  totalSeconds: number;
  githubUrl: string;
  playlistUrl: string;
  summary: string;
}

export interface BedahModule {
  id: string;
  order: number;
  badge: string;
  title: string;
  rangeLabel: string;
  durationLabel: string;
  description: string;
}

export interface BedahChapter {
  chapterNumber: number;
  slug: string;
  moduleId: string;
  title: string;
  indonesianSubtitle: string;
  startLabel: string;
  endLabel: string;
  startSeconds: number;
  endSeconds: number;
  durationLabel: string;
  estimatedMinutes: number;
  studySessions: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  learningGoal: string;
  intuition: string;
  keyPoints: string[];
  relevance2026: string;
  miniGlossary: Array<{ term: string; meaning: string }>;
  commonMistakes: string[];
  codeExample: {
    filename: string;
    language: string;
    code: string;
  };
  workbench: WorkbenchConfig;
  officialDocs: Array<{ label: string; url: string }>;
}

export const BEDAH_REACT19_META: BedahCourseMeta = {
  id: "huxn-react19-monster-class",
  videoId: "M9O5AjEFzKw",
  youtubeUrl: "https://www.youtube.com/watch?v=M9O5AjEFzKw",
  title: "50+ HOURS REACT.JS 19 MONSTER CLASS",
  channel: "HuXn WebDev",
  channelUrl: "https://www.youtube.com/@huxnwebdev",
  publishedAt: "20 Januari 2025",
  totalDurationLabel: "50 jam 33 menit 15 detik",
  totalSeconds: 181995,
  githubUrl: "https://github.com/huxn-webdev",
  playlistUrl:
    "https://www.youtube.com/playlist?list=PLSDeUiTMfxW6VChKWb26Z_mPR4f6fAmMV",
  summary:
    "Satu video monster sepanjang 50+ jam dipecah rapi menjadi 6 Modul dan 24 Bab sesuai timestamp asli YouTube — lengkap dengan analogi Bahasa Indonesia, checklist praktik, catatan relevansi 2026, Live Code Workbench, dan pelacak menit terakhir biar nyaman dicicil 1–4 jam/hari.",
};

export const BEDAH_REACT19_MODULES: BedahModule[] = [
  {
    id: "mod-1-core",
    order: 1,
    badge: "Modul 01",
    title: "Fondasi React, Hooks & Proyek Pemula",
    rangeLabel: "00:00 – 06:43:39",
    durationLabel: "6 jam 44 menit",
    description:
      "Membangun mental model komponen React dari nol, menguasai Hooks inti, lalu langsung mengubah teori jadi proyek nyata pertama.",
  },
  {
    id: "mod-2-ts-ui",
    order: 2,
    badge: "Modul 02",
    title: "TypeScript Complete, React + TS & Form",
    rangeLabel: "06:43:39 – 12:13:17",
    durationLabel: "5 jam 30 menit",
    description:
      "Menguasai TypeScript penuh dari dasar sampai generics, mengetik komponen React dengan aman, memakai UI library populer, dan React Hook Form.",
  },
  {
    id: "mod-3-r19-state",
    order: 3,
    badge: "Modul 03",
    title: "Fitur React 19, Framer Motion & State Global",
    rangeLabel: "12:13:17 – 27:25:58",
    durationLabel: "15 jam 13 menit",
    description:
      "Mendalami fitur baru React 19, animasi interaktif modern dengan Framer Motion, hingga manajemen state global pakai Zustand & Redux Toolkit.",
  },
  {
    id: "mod-4-arch-test",
    order: 4,
    badge: "Modul 04",
    title: "Design Patterns, TanStack Query & Testing",
    rangeLabel: "27:25:58 – 37:10:25",
    durationLabel: "9 jam 44 menit",
    description:
      "Naik kelas dari sekadar 'asal jalan' menjadi arsitektur React rapi: pola komponen skalabel, server-state caching, serta Unit & React Testing.",
  },
  {
    id: "mod-5-design-sys",
    order: 5,
    badge: "Modul 05",
    title: "Design System, Storybook & Monorepo Perusahaan",
    rangeLabel: "37:10:25 – 43:22:40",
    durationLabel: "6 jam 12 menit",
    description:
      "Cara tim engineering skala perusahaan membangun Design System, dokumentasi Storybook, paket Component Library reusable, dan arsitektur Monorepo.",
  },
  {
    id: "mod-6-capstone",
    order: 6,
    badge: "Modul 06",
    title: "FullStack Capstone Project (7+ Jam) & Penutup",
    rangeLabel: "43:22:40 – 50:33:15",
    durationLabel: "7 jam 10 menit",
    description:
      "Menggabungkan seluruh ekosistem React 19 + TypeScript + State + Backend dalam satu aplikasi FullStack utuh dari awal hingga selesai.",
  },
];

export const BEDAH_REACT19_CHAPTERS: BedahChapter[] = [
  // =========================================================================
  // MODUL 01 — FONDASI REACT, HOOKS & PROYEK PEMULA
  // =========================================================================
  {
    chapterNumber: 1,
    slug: "01-intro",
    moduleId: "mod-1-core",
    title: "Intro",
    indonesianSubtitle: "Peta besar 50 jam, setup environment & strategi belajar agar tidak burnout",
    startLabel: "00:00",
    endLabel: "04:31",
    startSeconds: 0,
    endSeconds: 271,
    durationLabel: "5 mnt",
    estimatedMinutes: 5,
    studySessions: "1 sesi cepat (5 mnt)",
    difficulty: "Beginner",
    learningGoal:
      "Memahami peta besar materi 50+ jam React 19 dan menyiapkan strategi mencicil per modul tanpa terjebak tutorial hell.",
    intuition:
      "Video 50 jam bukan buat ditonton maraton dalam 3 hari. Anggap video ini seperti buku teks kuliah 1 semester yang semua babnya disatukan dalam satu file. Dengan memecahnya per bab + praktik langsung setelah setiap sesi 1–2 jam, otakmu benar-benar menyerap polanya.",
    keyPoints: [
      "Kenali alur perjalanan dari React dasar → TypeScript → React 19 → State/Query → Testing → Design System → FullStack.",
      "Siapkan Node.js LTS terbaru, VS Code, dan satu folder latihan khusus (misal `latihan-react19/`) yang di-commit rutin ke Git.",
      "Gunakan fitur 'Menit Terakhir Saya' di bawah video setiap kali selesai sesi 1–4 jam agar besok langsung lanjut tanpa lupa posisi.",
      "Aturan emas: setiap selesai 1 sub-topik, jeda video dan tulis ulang kode dengan kasusmu sendiri.",
    ],
    relevance2026:
      "100% relevan di 2026 — video ini rilis Januari 2025 dengan target langsung React 19 + Vite, bukan Create React App yang sudah deprecated.",
    miniGlossary: [
      { term: "Vite", meaning: "Build tool & dev server super cepat berbasis ES Modules, standar proyek React SPA modern." },
      { term: "SPA", meaning: "Single Page Application — navigasi halaman terasa instan karena DOM diperbarui lewat JavaScript tanpa reload penuh." },
      { term: "React 19", meaning: "Versi major terbaru React yang membawa Actions, `use()`, `useActionState`, dan peningkatan performa compiler." },
    ],
    commonMistakes: [
      "Mencoba menonton berjam-jam tanpa mengetik satu baris kode pun.",
      "Memakai `create-react-app` yang sudah tidak dirawat—selalu pakai `npm create vite@latest`.",
    ],
    codeExample: {
      filename: "terminal-setup.sh",
      language: "bash",
      code: `# Buat proyek latihan React 19 + Vite + TypeScript
npm create vite@latest latihan-react19 -- --template react-ts
cd latihan-react19
npm install
npm run dev`,
    },
    workbench: {
      mode: "js",
      title: "Kalkulator Rencana Tamat 50,5 Jam",
      instructions:
        "Ubah `jamPerHari` sesuai ritme belajarmu (1, 2, atau 4 jam/hari) lalu klik **Jalankan** untuk melihat estimasi hari tamat + target bab per minggu.",
      starterCode: `const totalJam = 50.55;
const jamPerHari = 2; // Coba ubah jadi 1, 2, 3, atau 4

const estimasiHari = Math.ceil(totalJam / jamPerHari);
const estimasiMinggu = (estimasiHari / 7).toFixed(1);

console.log("Target belajar:", jamPerHari, "jam/hari");
console.log("Estimasi tamat:", estimasiHari, "hari (~" + estimasiMinggu + " minggu)");
console.log("Status: Siap mulai Bab 2 (React Fundamentals)!");`,
      solutionCode: `const totalJam = 50.55;
const jamPerHari = 2;
console.log("Estimasi tamat:", Math.ceil(totalJam / jamPerHari), "hari");`,
      expectedChecks: ["Estimasi tamat:"],
    },
    officialDocs: [
      { label: "React Official Docs (react.dev)", url: "https://react.dev/learn" },
      { label: "Vite Getting Started", url: "https://vite.dev/guide/" },
    ],
  },

  {
    chapterNumber: 2,
    slug: "02-react-fundamentals",
    moduleId: "mod-1-core",
    title: "React Fundamentals",
    indonesianSubtitle: "JSX, Komponen, Props, Conditional Rendering, List Key, Event & State Dasar",
    startLabel: "04:31",
    endLabel: "2:45:30",
    startSeconds: 271,
    endSeconds: 9930,
    durationLabel: "2j 41m",
    estimatedMinutes: 161,
    studySessions: "2 sesi × ~1,5 jam",
    difficulty: "Beginner",
    learningGoal:
      "Memahami cara React memecah UI menjadi komponen reusable, mengalirkan data lewat Props, me-render daftar dengan Key unik, dan memperbarui layar lewat State.",
    intuition:
      "Bayangkan UI website seperti LEGO: daripada menulis satu halaman HTML 2.000 baris yang berulang, kamu bikin balok kecil bernama **Komponen** (Navbar, Card, Button). **Props** adalah warna/tulisan yang dikirim dari induk ke anak, sedangkan **State** adalah ingatan internal komponen yang saat berubah otomatis menyuruh React menggambar ulang tampilan.",
    keyPoints: [
      "Pahami aturan JSX: satu root element (`<>...</>`), `className` bukan `class`, ekspresi `{}` untuk JS di dalam markup.",
      "Bedakan **Props** (read-only dari parent ke child) vs **State** (mutable lewat setter `setState` di dalam komponen).",
      "Render list dengan `.map()` dan selalu beri `key` berupa ID stabil (hindari index array saat list bisa ditambah/dihapus).",
      "Kuasi Conditional Rendering (`&&`, ternary `? :`, early return) dan Event Handling (`onClick`, `onChange`, `onSubmit`).",
    ],
    relevance2026:
      "100% Evergreen — fondasi JSX, Props, List Rendering, dan State adalah DNA React yang tidak berubah dari React 18 ke React 19+.",
    miniGlossary: [
      { term: "JSX", meaning: "Sintaks ekstensi JavaScript yang mirip HTML untuk mendeskripsikan struktur UI React secara deklaratif." },
      { term: "Props", meaning: "Objek parameter yang dikirim dari komponen induk ke komponen anak (aliran data satu arah / one-way data flow)." },
      { term: "Reconciliation", meaning: "Proses React membandingkan pohon UI lama dan baru untuk memperbarui bagian DOM yang benar-benar berubah saja." },
    ],
    commonMistakes: [
      "Memodifikasi state secara langsung (`items.push(baru)`) alih-alih membuat salinan immutable (`setItems([...items, baru])`).",
      "Memanggil fungsi langsung di event (`onClick={hapus(id)}`) alih-alih membungkus arrow function (`onClick={() => hapus(id)}`).",
    ],
    codeExample: {
      filename: "CourseListCard.jsx",
      language: "jsx",
      code: `function Badge({ label }) {
  return <span className="badge">{label}</span>;
}

export function CourseList({ courses, onSelect }) {
  if (courses.length === 0) return <p>Belum ada kursus.</p>;

  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          <strong>{course.title}</strong>
          <Badge label={course.level} />
          <button onClick={() => onSelect(course.id)}>Pilih</button>
        </li>
      ))}
    </ul>
  );
}`,
    },
    workbench: {
      mode: "js",
      title: "Latihan Immutable State & List Rendering",
      instructions:
        "Di React, update state array harus immutable (pakai `.map`, `.filter`, atau spread `...`). Lengkapi fungsi `toggleDone` agar mengembalikan array baru tanpa mengubah `initialTasks` aslinya, lalu klik **Jalankan**.",
      starterCode: `const initialTasks = [
  { id: 1, title: "Pahami JSX & Props", done: true },
  { id: 2, title: "Latihan List & Key", done: false },
  { id: 3, title: "Event Handling", done: false },
];

function toggleDone(tasks, targetId) {
  return tasks.map((item) =>
    item.id === targetId ? { ...item, done: !item.done } : item
  );
}

const updated = toggleDone(initialTasks, 2);
console.log("Asli id=2 done:", initialTasks[1].done);
console.log("Baru id=2 done:", updated[1].done);
console.log("Selesai:", updated.filter((t) => t.done).length, "dari", updated.length);`,
      solutionCode: `function toggleDone(tasks, targetId) {
  return tasks.map((item) =>
    item.id === targetId ? { ...item, done: !item.done } : item
  );
}`,
      expectedChecks: ["Asli id=2 done: false", "Baru id=2 done: true"],
    },
    officialDocs: [
      { label: "Describing the UI — react.dev", url: "https://react.dev/learn/describing-the-ui" },
      { label: "Adding Interactivity — react.dev", url: "https://react.dev/learn/adding-interactivity" },
    ],
  },

  {
    chapterNumber: 3,
    slug: "03-react-hooks",
    moduleId: "mod-1-core",
    title: "React Hooks",
    indonesianSubtitle: "useState, useEffect, Context API, useReducer, useRef & Custom Hooks",
    startLabel: "2:45:30",
    endLabel: "4:00:22",
    startSeconds: 9930,
    endSeconds: 14422,
    durationLabel: "1j 15m",
    estimatedMinutes: 75,
    studySessions: "1 sesi fokus (1–1,5 jam)",
    difficulty: "Beginner",
    learningGoal:
      "Menguasai seluruh Hooks inti React untuk mengelola state lokal, side effects, referensi DOM, state lintas komponen, dan mengekstrak logika ke Custom Hook.",
    intuition:
      "Hooks adalah 'colokan listrik' bagi function component agar bisa tersambung ke fitur inti React. `useState` untuk memori lokal, `useEffect` untuk sinkronisasi ke dunia luar (API, timer, event listener), `useRef` untuk menyimpan nilai/elemen DOM tanpa memicu re-render, dan **Custom Hook** untuk membungkus logika berulang supaya komponen tetap bersih.",
    keyPoints: [
      "Pahami dependency array `useEffect`: tanpa array (tiap render), `[]` (sekali saat mount), `[id]` (tiap `id` berubah) + wajib cleanup function.",
      "Gunakan `useContext` untuk menghindari *prop drilling* berlapis-lapis pada data seperti theme atau user session.",
      "Pakai `useReducer` saat transisi state punya banyak aksi kompleks (seperti keranjang belanja atau wizard form).",
      "Buat Custom Hook berawalan `use...` (misal `useLocalStorage` atau `useFetch`) untuk berbagi stateful logic antar komponen.",
    ],
    relevance2026:
      "100% relevan — catatan penting 2026: jangan menyalahgunakan `useEffect` untuk menghitung state turunan (derived state) atau fetching data produksi (nanti diganti TanStack Query di Bab 14).",
    miniGlossary: [
      { term: "Side Effect", meaning: "Operasi di luar kalkulasi render murni, seperti fetch API, `setInterval`, atau `localStorage`." },
      { term: "Cleanup Function", meaning: "Fungsi yang di-return dari `useEffect` untuk membatalkan timer/listener/fetch agar tidak terjadi memory leak." },
      { term: "Custom Hook", meaning: "Fungsi JavaScript berawalan `use` yang memanggil Hooks lain agar logika stateful bisa dipakai ulang." },
    ],
    commonMistakes: [
      "Lupa memasukkan variabel yang dipakai di dalam `useEffect` ke dependency array sehingga menghasilkan stale closure.",
      "Menyimpan state turunan (misal `fullName` padahal sudah punya `firstName` dan `lastName`) di `useState` + `useEffect`.",
    ],
    codeExample: {
      filename: "useFetchWithCleanup.js",
      language: "javascript",
      code: `import { useEffect, useState } from "react";

export function useFetchWithCleanup(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort(); // Cleanup anti race-condition!
  }, [url]);

  return { data, loading };
}`,
    },
    workbench: {
      mode: "js",
      title: "Simulasi Pola useReducer (Cart State Machine)",
      instructions:
        "Pelajari cara `cartReducer` menangani aksi `ADD`, `INC`, dan `REMOVE` secara pure function (mudah dites!). Tambahkan aksi `CLEAR` atau jalankan langsung untuk melihat output state.",
      starterCode: `function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find((i) => i.id === action.item.id);
      if (exists) {
        return state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...state, { ...action.item, qty: 1 }];
    }
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    default:
      return state;
  }
}

let cart = [];
cart = cartReducer(cart, { type: "ADD", item: { id: "r19", name: "React 19 Kit", price: 150000 } });
cart = cartReducer(cart, { type: "ADD", item: { id: "r19", name: "React 19 Kit", price: 150000 } });
cart = cartReducer(cart, { type: "ADD", item: { id: "ts", name: "TS Handbook", price: 95000 } });

const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
console.log("Isi cart:", JSON.stringify(cart));
console.log("Total belanja: Rp", total);`,
      solutionCode: `// Pure reducer selalu mengembalikan objek/array baru tanpa mutasi state lama`,
      expectedChecks: ["Total belanja: Rp 395000"],
    },
    officialDocs: [
      { label: "Built-in React Hooks — react.dev", url: "https://react.dev/reference/react/hooks" },
      { label: "You Might Not Need an Effect", url: "https://react.dev/learn/you-might-not-need-an-effect" },
    ],
  },

  {
    chapterNumber: 4,
    slug: "04-react-projects-beginners",
    moduleId: "mod-1-core",
    title: "React Projects For Beginners",
    indonesianSubtitle: "10 Mini-Proyek Praktis (Counter, Todo, Meals API, Calculator, Filter E-Commerce)",
    startLabel: "4:00:22",
    endLabel: "6:43:39",
    startSeconds: 14422,
    endSeconds: 24219,
    durationLabel: "2j 43m",
    estimatedMinutes: 163,
    studySessions: "2–3 sesi × 1 jam (3–4 proyek/sesi)",
    difficulty: "Beginner",
    learningGoal:
      "Mengubah pemahaman teori komponen & Hooks menjadi otot ngoding lewat rangkaian mini-proyek interaktif termasuk filter produk multi-kriteria.",
    intuition:
      "Membaca buku resep tidak bikin kamu bisa masak—bab inilah dapur pertamamu. Proyek kecil seperti Todo, Search Filter, Accordion, hingga E-Commerce Filtering melatih otakmu memecah fitur UI menjadi kombinasi State + Derived Data + Event Handler.",
    keyPoints: [
      "Jangan copy-paste mentah: tonton demo hasilnya dulu, jeda video, coba bangun versimu sendiri selama 15 menit, baru bandingkan.",
      "Perhatikan proyek **E-Commerce Advanced Filtering** — pola menggabungkan search + kategori + harga + warna adalah pola yang hampir selalu muncul di tes kerja frontend.",
      "Latih memisahkan komponen UI kecil (Sidebar Filter, Product Card, Search Input) agar kode mudah dibaca.",
      "Biasakan menangani state kosong (*empty state*), misal saat hasil filter tidak menemukan produk.",
    ],
    relevance2026:
      "Sangat relevan — latihan filter produk, form terkontrol, dan fetch API publik adalah fondasi abadi frontend development.",
    miniGlossary: [
      { term: "Derived State", meaning: "Data hasil hitungan dari state yang sudah ada (misal `filteredProducts`), cukup dihitung saat render tanpa `useState` tambahan." },
      { term: "Controlled Input", meaning: "Elemen `<input>` yang nilainya dikendalikan penuh oleh state React (`value={query}` + `onChange`)." },
      { term: "Lifting State Up", meaning: "Memindahkan state ke komponen induk terdekat saat dua komponen saudara perlu berbagi data yang sama." },
    ],
    commonMistakes: [
      "Menyimpan hasil filter ke state terpisah lalu repot menyinkronkannya dengan `useEffect` (padahal cukup `const filtered = products.filter(...)`).",
      "Langsung lompat ke proyek besar tanpa menyelesaikan minimal 3 mini-proyek di bab ini.",
    ],
    codeExample: {
      filename: "productFilter.js",
      language: "javascript",
      code: `function filterProducts(products, { query, category, maxPrice }) {
  const q = query.trim().toLowerCase();
  return products.filter((p) => {
    const matchQuery = !q || p.name.toLowerCase().includes(q);
    const matchCat = category === "all" || p.category === category;
    const matchPrice = !maxPrice || p.price <= maxPrice;
    return matchQuery && matchCat && matchPrice;
  });
}`,
    },
    workbench: {
      mode: "web",
      title: "Mini-Proyek Live: Filter Katalog Produk Real-Time",
      instructions:
        "Uji pola multi-filter langsung di Live Preview! Coba ubah kategori atau ketik kata kunci di kotak pencarian, lalu coba tambahkan 1 produk baru di array `PRODUCTS` pada tab JS.",
      starterCode: `<div class="app">
  <h3>Mini Katalog Filter</h3>
  <div class="controls">
    <input id="q" placeholder="Cari produk..." />
    <select id="cat">
      <option value="all">Semua Kategori</option>
      <option value="keyboard">Keyboard</option>
      <option value="audio">Audio</option>
    </select>
  </div>
  <div id="list" class="grid"></div>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 14px; background: #f8fafc; color: #0f172a; }
.controls { display: flex; gap: 8px; margin-bottom: 12px; }
input, select { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 10px; }
.card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 10px; }
.price { color: #0f766e; font-weight: 700; font-size: 13px; }`,
      starterJs: `const PRODUCTS = [
  { name: "Mechanical Key 75%", cat: "keyboard", price: 650000 },
  { name: "Low-Profile Wireless", cat: "keyboard", price: 890000 },
  { name: "Studio Monitor IEM", cat: "audio", price: 420000 },
  { name: "USB Podcast Mic", cat: "audio", price: 540000 },
];
const qEl = document.getElementById("q");
const catEl = document.getElementById("cat");
const listEl = document.getElementById("list");
function render() {
  const q = qEl.value.toLowerCase();
  const cat = catEl.value;
  const rows = PRODUCTS.filter(p => (cat === "all" || p.cat === cat) && p.name.toLowerCase().includes(q));
  listEl.innerHTML = rows.length
    ? rows.map(p => '<div class="card"><strong>' + p.name + '</strong><div class="price">Rp ' + p.price.toLocaleString("id-ID") + '</div></div>').join("")
    : "<p>Tidak ada produk cocok.</p>";
}
qEl.oninput = render;
catEl.onchange = render;
render();`,
      solutionCode: `// Filter selalu dihitung ulang dari state sumber (derived state) agar tidak pernah tidak sinkron`,
    },
    officialDocs: [
      { label: "Thinking in React — react.dev", url: "https://react.dev/learn/thinking-in-react" },
    ],
  },

  // =========================================================================
  // MODUL 02 — TYPESCRIPT COMPLETE, REACT + TS & FORM
  // =========================================================================
  {
    chapterNumber: 5,
    slug: "05-typescript-complete",
    moduleId: "mod-2-ts-ui",
    title: "TypeScript Complete Course",
    indonesianSubtitle: "Kursus Penuh TypeScript: Type Annotations, Unions, Interfaces, Generics & Narrowing",
    startLabel: "6:43:39",
    endLabel: "10:12:04",
    startSeconds: 24219,
    endSeconds: 36724,
    durationLabel: "3j 28m",
    estimatedMinutes: 208,
    studySessions: "2–3 sesi × 1,5 jam",
    difficulty: "Intermediate",
    learningGoal:
      "Menguasai sistem tipe TypeScript secara menyeluruh mulai dari primitif, object types, union/intersection, enums/literal unions, interfaces, hingga Generics & Type Narrowing.",
    intuition:
      "JavaScript itu seperti menyetir mobil tanpa sabuk pengaman dan tanpa rambu: cepat di awal, tapi tabrakan (`Cannot read properties of undefined`) baru ketahuan pas user sudah memakai aplikasimu. TypeScript adalah sistem sensor & rem otomatis yang menangkap salah ketik properti dan salah tipe data **sebelum** kode dijalankan.",
    keyPoints: [
      "Pahami type inference vs explicit annotations: biarkan TS menebak variabel sederhana, beri tipe eksplisit pada parameter fungsi & respons API.",
      "Bedakan `type` vs `interface`, serta pahami **Discriminated Unions** (`status: 'loading' | 'success' | 'error'`) yang super penting di React.",
      "Kuasai **Generics (`<T>`)** untuk membuat fungsi/komponen reusable tanpa mengorbankan type-safety (`ApiResponse<User>`).",
      "Terapkan Type Narrowing (`typeof`, `in`, `instanceof`) dan hindari memakai `any` (pakai `unknown` lalu persempit tipenya).",
    ],
    relevance2026:
      "Wajib standar industri 2026 — hampir seluruh lowongan Frontend & Fullstack React/Next.js mensyaratkan TypeScript strict. Tips 2026: lebih banyak tim memilih `as const` + union types dibanding `enum` tradisional agar kompatibel dengan native type-stripping Node.js 22+.",
    miniGlossary: [
      { term: "Generics (<T>)", meaning: "Variabel tipe yang memungkinkan satu fungsi/struktur data bekerja untuk berbagai tipe secara aman." },
      { term: "Discriminated Union", meaning: "Gabungan beberapa tipe objek yang dibedakan lewat satu field literal (seperti `status`) agar `switch` bisa dicek lengkap oleh compiler." },
      { term: "Type Narrowing", meaning: "Proses mempersempit tipe union (misal `string | null`) menjadi tipe spesifik lewat pengecekan runtime." },
    ],
    commonMistakes: [
      "Menulis `as any` setiap kali muncul garis merah — itu mematikan seluruh manfaat TypeScript.",
      "Memakai `Object` atau `{}` sebagai tipe parameter alih-alih mendefinisikan `interface` atau `Record<string, unknown>`.",
    ],
    codeExample: {
      filename: "apiResponse.ts",
      language: "typescript",
      code: `type ApiResult<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

interface User {
  id: number;
  name: string;
  role: "student" | "admin";
}

function renderSummary(res: ApiResult<User>): string {
  switch (res.status) {
    case "loading":
      return "Memuat profil...";
    case "error":
      return "Gagal: " + res.message;
    case "success":
      return \`Halo, \${res.data.name} (\${res.data.role})\`;
  }
}`,
    },
    workbench: {
      mode: "js",
      title: "Pola Type Narrowing & Discriminated Union di Runtime",
      instructions:
        "Jalankan pola Discriminated Union (`loading` / `success` / `error`) berikut dan uji penambahan kasus `error` untuk memastikan semua cabang state tertangani bersih.",
      starterCode: `function formatStatus(result) {
  switch (result.status) {
    case "loading":
      return "[LOADING] Mengambil data...";
    case "success":
      return "[OK] " + result.data.title + " (" + result.data.hours + " jam)";
    case "error":
      return "[ERROR] " + result.message;
    default:
      return "[UNKNOWN]";
  }
}

console.log(formatStatus({ status: "loading" }));
console.log(formatStatus({ status: "success", data: { title: "React 19", hours: 50 } }));
console.log(formatStatus({ status: "error", message: "Timeout 5000ms" }));`,
      solutionCode: `// Discriminated union mencegah state mustahil seperti { loading: true, error: "Gagal", data: [...] }`,
      expectedChecks: ["[OK] React 19 (50 jam)", "[ERROR] Timeout 5000ms"],
    },
    officialDocs: [
      { label: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
    ],
  },

  {
    chapterNumber: 6,
    slug: "06-react-with-typescript",
    moduleId: "mod-2-ts-ui",
    title: "React With TypeScript",
    indonesianSubtitle: "Typing Props, Children, Events, useState, useRef, useReducer & Context dengan TS",
    startLabel: "10:12:04",
    endLabel: "11:38:02",
    startSeconds: 36724,
    endSeconds: 41882,
    durationLabel: "1j 26m",
    estimatedMinutes: 86,
    studySessions: "1 sesi (1,5 jam)",
    difficulty: "Intermediate",
    learningGoal:
      "Menulis komponen React yang 100% type-safe: mengetik Props, `ReactNode`, Event Handler (`ChangeEvent`, `FormEvent`), Hooks, dan Generic Components.",
    intuition:
      "Kalau TypeScript adalah sabuk pengaman, maka **React + TypeScript** adalah autocomplete super sakti: begitu kamu mengetik `<Button `, editor langsung membisikkan props apa saja yang wajib, mana yang opsional, dan langsung merah kalau kamu salah kirim tipe data.",
    keyPoints: [
      "Gunakan `React.ReactNode` untuk prop `children` dan `React.ComponentProps<'button'>` saat membungkus elemen HTML native.",
      "Beri tipe eksplisit pada `useState<User | null>(null)` dan `useRef<HTMLInputElement>(null)`.",
      "Ketik event secara akurat (`React.ChangeEvent<HTMLInputElement>`, `React.FormEvent<HTMLFormElement>`).",
      "Gunakan Discriminated Union untuk action `useReducer` agar payload tiap aksi dicek otomatis.",
    ],
    relevance2026:
      "100% relevan — catatan React 19: `useRef<HTMLInputElement>(null)` di React 19 mewajibkan initial argument, dan `React.FC` makin jarang dipakai (cukup tulis function biasa dengan typed props).",
    miniGlossary: [
      { term: "ReactNode", meaning: "Tipe paling fleksibel untuk apa pun yang bisa di-render React (JSX, string, number, array, null)." },
      { term: "ComponentProps", meaning: "Utility type bawaan React untuk mewarisi seluruh atribut HTML native seperti `disabled`, `onClick`, `aria-*`." },
      { term: "Typed Context", meaning: "Membungkus `useContext` dalam custom hook yang langsung melempar error bila dipakai di luar Provider, sehingga return value tidak pernah `null`." },
    ],
    commonMistakes: [
      "Menulis `useState([])` tanpa tipe generik sehingga TypeScript menganggapnya `never[]`.",
      "Meneruskan `e: any` di event handler padahal hover di VS Code langsung memperlihatkan tipe event persisnya.",
    ],
    codeExample: {
      filename: "Button.tsx",
      language: "tsx",
      code: `import type { ComponentPropsWithoutRef, ReactNode } from "react";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "ghost";
  children: ReactNode;
}

export function Button({ variant = "primary", children, ...rest }: ButtonProps) {
  return (
    <button data-variant={variant} {...rest}>
      {children}
    </button>
  );
}`,
    },
    workbench: {
      mode: "code",
      title: "Pattern Review: Generic Select Component di React + TS",
      instructions:
        "Pelajari pola komponen generik `<Select<T>>` yang menjaga tipe `value` dan `onChange` tetap 100% sinkron untuk objek apa pun (Course, User, atau Country).",
      starterCode: `interface SelectProps<T> {
  items: T[];
  getKey: (item: T) => string;
  getLabel: (item: T) => string;
  onSelect: (item: T) => void;
}

export function SelectList<T>({ items, getKey, getLabel, onSelect }: SelectProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)}>
          <button type="button" onClick={() => onSelect(item)}>
            {getLabel(item)}
          </button>
        </li>
      ))}
    </ul>
  );
}`,
      solutionCode: `// Dengan Generic <T>, pemanggil otomatis mendapat autocomplete item di callback onSelect(item)!`,
    },
    officialDocs: [
      { label: "Using TypeScript — react.dev", url: "https://react.dev/learn/typescript" },
    ],
  },

  {
    chapterNumber: 7,
    slug: "07-popular-component-libraries",
    moduleId: "mod-2-ts-ui",
    title: "Popular Component Libraries",
    indonesianSubtitle: "Memilih UI Library tepat guna: Tailwind CSS, DaisyUI, Radix UI & shadcn/ui",
    startLabel: "11:38:02",
    endLabel: "11:51:08",
    startSeconds: 41882,
    endSeconds: 42668,
    durationLabel: "13 mnt",
    estimatedMinutes: 13,
    studySessions: "1 sesi ringan (15 mnt)",
    difficulty: "Beginner",
    learningGoal:
      "Memahami trade-off antara styled component library, headless primitives (Radix/Ark), dan copy-paste ownership seperti shadcn/ui agar tidak salah pilih library di proyek nyata.",
    intuition:
      "Di dunia kerja kamu jarang menulis aksesibilitas keyboard Modal, Combobox, dan Dropdown dari nol—terlalu rawan bug aksesibilitas. Pahami bedanya **library siap pakai** (cepat tapi susah dikustomisasi dalam) vs **headless + Tailwind / shadcn/ui** (aksesibilitas sudah diurus, tampilan 100% milikmu).",
    keyPoints: [
      "Pahami 3 mazhab UI React: Styled Kit (MUI/Ant Design/Chakra), Utility Kit (Tailwind + DaisyUI), dan Headless Primitives (Radix UI + shadcn/ui).",
      "Jangan menumpuk 2–3 UI library sekaligus di satu proyek—bikin bundle bengkak dan style saling tabrakan.",
      "Pastikan komponen interaktif (Modal, Tabs, Dialog, Select) sudah mendukung navigasi keyboard & `aria-*`.",
    ],
    relevance2026:
      "Sangat relevan di 2026 — kombinasi **Tailwind CSS v4 + Radix UI / Base UI + shadcn/ui** kini jadi standar de-facto startup modern.",
    miniGlossary: [
      { term: "Headless UI", meaning: "Komponen yang menyediakan logika interaksi & aksesibilitas tanpa memaksakan gaya CSS tertentu." },
      { term: "shadcn/ui", meaning: "Koleksi komponen berbasis Radix + Tailwind yang kodenya disalin langsung ke repo kamu agar bebas diubah." },
      { term: "Focus Trap", meaning: "Mekanisme aksesibilitas yang menjaga tombol Tab tetap berada di dalam Modal/Dialog saat sedang terbuka." },
    ],
    commonMistakes: [
      "Menginstal 3 library UI berbeda dalam satu app sehingga konsistensi desain hancur dan ukuran JS meledak.",
      "Membuat dropdown atau modal pakai `<div>` biasa tanpa keyboard Escape & focus management.",
    ],
    codeExample: {
      filename: "ui-decision-matrix.ts",
      language: "typescript",
      code: `export const UI_STACK_GUIDE = {
  dashboardInternalCepat: "Ant Design / MUI (banyak tabel & datepicker siap pakai)",
  produkStartupKustom: "Tailwind CSS v4 + Radix UI / shadcn/ui (kontrol penuh)",
  designSystemPerusahaan: "Headless Primitives + Design Tokens + Storybook (lihat Modul 5)",
} as const;`,
    },
    workbench: {
      mode: "js",
      title: "Decision Helper: Pilih UI Library Sesuai Kebutuhan Proyek",
      instructions:
        "Ubah parameter `needCustomBrand` dan `teamSize` lalu klik **Jalankan** untuk melihat rekomendasi arsitektur UI yang sehat.",
      starterCode: `function recommendUI({ needCustomBrand, isInternalAdmin, teamSize }) {
  if (isInternalAdmin && !needCustomBrand) {
    return "MUI atau Ant Design — cepat jadi untuk CRUD & Data Grid internal.";
  }
  if (teamSize >= 10 && needCustomBrand) {
    return "Headless Primitives (Radix/Base UI) + Design Tokens + Storybook di Monorepo.";
  }
  return "Tailwind CSS v4 + shadcn/ui — seimbang antara kecepatan dan kontrol desain.";
}

console.log("Startup SaaS:", recommendUI({ needCustomBrand: true, isInternalAdmin: false, teamSize: 4 }));
console.log("ERP Internal:", recommendUI({ needCustomBrand: false, isInternalAdmin: true, teamSize: 3 }));
console.log("Enterprise:", recommendUI({ needCustomBrand: true, isInternalAdmin: false, teamSize: 15 }));`,
      solutionCode: `// Pilih library berdasarkan kebutuhan ownership desain & aksesibilitas, bukan ikut-ikutan tren`,
      expectedChecks: ["Tailwind CSS v4 + shadcn/ui", "MUI atau Ant Design"],
    },
    officialDocs: [
      { label: "shadcn/ui Docs", url: "https://ui.shadcn.com/docs" },
      { label: "Radix Primitives", url: "https://www.radix-ui.com/primitives" },
    ],
  },

  {
    chapterNumber: 8,
    slug: "08-react-hook-form",
    moduleId: "mod-2-ts-ui",
    title: "React Hook Form",
    indonesianSubtitle: "Form Performa Tinggi (Minimal Re-Render), Validasi Skema & Handling Error Bersih",
    startLabel: "11:51:08",
    endLabel: "12:13:17",
    startSeconds: 42668,
    endSeconds: 43997,
    durationLabel: "22 mnt",
    estimatedMinutes: 22,
    studySessions: "1 sesi cepat (30 mnt)",
    difficulty: "Intermediate",
    learningGoal:
      "Membangun form kompleks tanpa lag re-render memakai `useForm`, `register`, `handleSubmit`, `formState.errors`, serta validasi yang rapi.",
    intuition:
      "Kalau kamu bikin form 15 input memakai `useState` manual, setiap ketikan 1 huruf me-render ulang seluruh halaman form. **React Hook Form** memanfaatkan `ref` (uncontrolled inputs) sehingga mengetik super mulus, validasi terpusat, dan status `isSubmitting` / `errors` sudah disediakan otomatis.",
    keyPoints: [
      "Pahami 3 fungsi utama: `register('email', rules)`, `handleSubmit(onValid)`, dan `formState: { errors, isSubmitting }`.",
      "Tampilkan pesan error spesifik tepat di bawah field yang bermasalah + hubungkan `aria-invalid`.",
      "Untuk aplikasi produksi TypeScript, padukan React Hook Form dengan **Zod** (`@hookform/resolvers/zod`) agar skema validasi frontend & backend bisa seragam.",
      "Selalu matikan tombol submit saat `isSubmitting` true untuk mencegah double-submit.",
    ],
    relevance2026:
      "100% standar industri 2026 — React Hook Form + Zod masih jadi pasangan paling populer untuk form kompleks di samping React 19 `useActionState` untuk form server sederhana.",
    miniGlossary: [
      { term: "Uncontrolled Input", meaning: "Input yang nilainya dikelola langsung oleh DOM dan dibaca lewat `ref` saat dibutuhkan sehingga menghindari re-render tiap ketikan." },
      { term: "Schema Validation", meaning: "Mendefinisikan aturan validasi seluruh form dalam satu objek skema (seperti Zod) alih-alih `if/else` tersebar." },
      { term: "Double Submit", meaning: "Bug klasik saat user mengklik tombol Kirim 2x cepat dan memicu dua request POST identik." },
    ],
    commonMistakes: [
      "Lupa menampilkan status `isSubmitting` sehingga user mengklik tombol submit berkali-kali.",
      "Hanya memvalidasi di frontend—ingat validasi frontend untuk UX, validasi backend wajib untuk keamanan!",
    ],
    codeExample: {
      filename: "SignupForm.tsx",
      language: "tsx",
      code: `import { useForm } from "react-hook-form";

interface FormValues {
  name: string;
  email: string;
}

export function SignupForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    console.log("Kirim ke API:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name", { required: "Nama wajib diisi" })} />
      {errors.name && <p>{errors.name.message}</p>}
      <input {...register("email", { required: "Email wajib", pattern: { value: /\\S+@\\S+\\.\\S+/, message: "Format email salah" } })} />
      {errors.email && <p>{errors.email.message}</p>}
      <button disabled={isSubmitting}>{isSubmitting ? "Mengirim..." : "Daftar"}</button>
    </form>
  );
}`,
    },
    workbench: {
      mode: "js",
      title: "Simulator Validator Form Deklaratif",
      instructions:
        "Uji logika validator berbasis rules (cara kerja di balik skema React Hook Form) pada input invalid dan valid, lalu klik **Jalankan**.",
      starterCode: `function validateForm(values) {
  const errors = {};
  if (!values.name || values.name.trim().length < 3) {
    errors.name = "Nama minimal 3 karakter";
  }
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email || "")) {
    errors.email = "Format email tidak valid";
  }
  if (!values.password || values.password.length < 8) {
    errors.password = "Password minimal 8 karakter";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

console.log("Tes 1 (Invalid):", JSON.stringify(validateForm({ name: "Al", email: "salah", password: "123" })));
console.log("Tes 2 (Valid):", JSON.stringify(validateForm({ name: "Fahmi", email: "dev@stackcraft.id", password: "Password123!" })));`,
      solutionCode: `// Validasi terpusat mengembalikan map { fieldName: errorMessage } agar mudah dirender di bawah tiap input`,
      expectedChecks: ['"valid":false', '"valid":true'],
    },
    officialDocs: [
      { label: "React Hook Form Docs", url: "https://react-hook-form.com/get-started" },
    ],
  },

  // =========================================================================
  // MODUL 03 — FITUR REACT 19, FRAMER MOTION & STATE GLOBAL
  // =========================================================================
  {
    chapterNumber: 9,
    slug: "09-react-19-features",
    moduleId: "mod-3-r19-state",
    title: "React 19 Features",
    indonesianSubtitle: "Hook `use()`, Form Actions, `useFormStatus`, `useActionState`, `useOptimistic` & Ref Baru",
    startLabel: "12:13:17",
    endLabel: "16:17:25",
    startSeconds: 43997,
    endSeconds: 58645,
    durationLabel: "4j 04m",
    estimatedMinutes: 244,
    studySessions: "3 sesi × ~1,5 jam",
    difficulty: "Intermediate",
    learningGoal:
      "Menguasai seluruh fitur unggulan React 19: membaca Promise/Context dengan `use()`, mutasi data bersih via Actions, `useActionState`, `useFormStatus`, `useOptimistic`, `useTransition`, dan `ref` sebagai prop biasa.",
    intuition:
      "Di React 18 kamu harus menulis banyak state boilerplate manual (`isLoading`, `error`, `optimisticItems`, `forwardRef`). React 19 merapikan semuanya menjadi primitif bawaan: klik tombol Like bisa langsung berubah hijau secara instan pakai `useOptimistic` sambil menunggu server, dan status loading form otomatis terbaca via `useFormStatus`.",
    keyPoints: [
      "Pahami API `use(promise)` (dipadukan dengan `<Suspense>`) & `use(Context)` yang boleh dipanggil di dalam `if`.",
      "Gunakan `<form action={...}>` + `useActionState` untuk menggantikan pola `onSubmit` + `setLoading` + `setError` manual.",
      "Pakai `useFormStatus()` di komponen tombol anak agar tombol otomatis `disabled` saat form sedang memproses.",
      "Terapkan `useOptimistic` untuk UI responsif instan (seperti tombol like, checklist, atau komentar) dengan rollback otomatis bila gagal.",
      "Tidak perlu lagi `forwardRef` — di React 19 `ref` langsung dikirim sebagai prop biasa!",
    ],
    relevance2026:
      "INTI REACT 2026! Fitur-fitur di bab 4 jam ini adalah standar kerja React 19 & Next.js 15/16 saat ini (termasuk dukungan React Compiler yang mengurangi kebutuhan `useMemo`/`useCallback` manual).",
    miniGlossary: [
      { term: "Actions", meaning: "Fungsi async yang berjalan di dalam Transition sehingga React otomatis melacak status pending, error, dan optimistic update." },
      { term: "useOptimistic", meaning: "Hook React 19 untuk menampilkan hasil akhir di layar secara instan sebelum respons server datang." },
      { term: "useActionState", meaning: "Hook React 19 untuk mengelola state hasil eksekusi form action lengkap dengan flag `isPending`." },
    ],
    commonMistakes: [
      "Memanggil `useFormStatus()` di komponen yang sama dengan `<form>` — padahal `useFormStatus` HARUS dipanggil di dalam komponen anak di dalam `<form>`.",
      "Membuat Promise baru langsung di dalam render untuk `use(fetch(...))` tanpa caching/Suspense sehingga memicu infinite loop.",
    ],
    codeExample: {
      filename: "CommentActionForm.tsx",
      language: "tsx",
      code: `import { useActionState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Menyimpan..." : "Kirim Komentar"}</button>;
}

export function CommentForm({ onSave }: { onSave: (text: string) => Promise<void> }) {
  const [error, submitAction] = useActionState(async (_prev: string | null, formData: FormData) => {
    const text = String(formData.get("comment") || "").trim();
    if (text.length < 3) return "Komentar minimal 3 karakter.";
    await onSave(text);
    return null;
  }, null);

  return (
    <form action={submitAction}>
      <input name="comment" placeholder="Tulis catatan..." />
      {error && <p>{error}</p>}
      <SubmitButton />
    </form>
  );
}`,
    },
    workbench: {
      mode: "js",
      title: "Simulasi Pola Optimistic UI + Rollback (React 19)",
      instructions:
        "Lihat cara kerja `useOptimistic` di balik layar: UI langsung berubah sebelum server selesai, dan otomatis rollback kalau request gagal. Ubah `serverShouldFail` menjadi `true` lalu jalankan lagi!",
      starterCode: `let realLikes = 41;
const serverShouldFail = false; // Coba ubah ke true untuk melihat rollback!

function simulateOptimisticLike() {
  const optimisticLikes = realLikes + 1;
  console.log("1. Layar langsung tampil (Optimistic):", optimisticLikes);

  if (serverShouldFail) {
    console.log("2. Server gagal -> UI otomatis rollback ke:", realLikes);
  } else {
    realLikes = optimisticLikes;
    console.log("2. Server sukses -> State permanen:", realLikes);
  }
}

simulateOptimisticLike();`,
      solutionCode: `// Optimistic UI memberi rasa instan (<16ms) sambil tetap jujur rollback bila server menolak`,
      expectedChecks: ["1. Layar langsung tampil (Optimistic): 42"],
    },
    officialDocs: [
      { label: "React 19 Official Release Guide", url: "https://react.dev/blog/2024/12/05/react-19" },
      { label: "useActionState Reference", url: "https://react.dev/reference/react/useActionState" },
    ],
  },

  {
    chapterNumber: 10,
    slug: "10-framer-motion",
    moduleId: "mod-3-r19-state",
    title: "Framer Motion",
    indonesianSubtitle: "Animasi Interaktif, Variants, Gesture, Scroll-Linked Motion & Layout Transitions",
    startLabel: "16:17:25",
    endLabel: "21:37:27",
    startSeconds: 58645,
    endSeconds: 77847,
    durationLabel: "5j 20m",
    estimatedMinutes: 320,
    studySessions: "3–4 sesi × 1,5 jam",
    difficulty: "Intermediate",
    learningGoal:
      "Menciptakan micro-interaction dan transisi UI yang halus serta ramah GPU (60fps) menggunakan Motion/Framer Motion: keyframes, variants, gestures, `AnimatePresence`, dan scroll animations.",
    intuition:
      "Animasi yang bagus bukan pamer efek muter-muter, tapi memberi petunjuk fisik ke mata user (misal tab berpindah halus, modal muncul alami, tombol terasa empuk saat ditekan). Motion/Framer Motion memungkinkan animasi fisika pegas (*spring physics*) dan transisi keluar-masuk komponen React dengan beberapa baris deklaratif.",
    keyPoints: [
      "Pahami 4 prop inti: `initial`, `animate`, `exit` (di dalam `<AnimatePresence>`), dan `transition` (`spring` vs `tween`).",
      "Gunakan `variants` + `staggerChildren` untuk menganimasikan daftar kartu secara berirama tanpa menulis delay manual.",
      "Pakai `whileHover`, `whileTap`, `drag`, serta `useScroll` + `useTransform` untuk efek parallax/scroll progress.",
      "Selalu prioritaskan properti GPU-safe (`transform` & `opacity`) dan hormati aksesibilitas `prefers-reduced-motion`.",
    ],
    relevance2026:
      "Catatan update 2026: library `framer-motion` kini secara resmi juga didistribusikan di npm dengan nama baru **`motion`** (`import { motion } from 'motion/react'`), dengan API yang hampir 100% identik dengan video ini!",
    miniGlossary: [
      { term: "AnimatePresence", meaning: "Wrapper khusus untuk menganimasikan komponen saat akan dihapus (unmount) dari pohon DOM React." },
      { term: "Spring Physics", meaning: "Animasi berbasis fisika pegas (`stiffness`, `damping`) yang terasa jauh lebih natural daripada durasi linier." },
      { term: "layoutId", meaning: "Prop sakti untuk memindahkan indikator aktif (misal pill tab navbar) mulus antar elemen berbeda." },
    ],
    commonMistakes: [
      "Menganimasikan properti berat seperti `width`, `height`, atau `top/left` secara terus-menerus yang memicu layout thrashing (patah-patah di HP).",
      "Berlebihan memakai animasi di setiap elemen sehingga aplikasi terasa lambat saat dipakai kerja setiap hari.",
    ],
    codeExample: {
      filename: "MotionCard.tsx",
      language: "tsx",
      code: `import { motion } from "motion/react"; // (atau "framer-motion")

export function MotionCard({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
    >
      <h3>{title}</h3>
    </motion.div>
  );
}`,
    },
    workbench: {
      mode: "web",
      title: "Live Lab: GPU-Safe Micro-Interaction & Spring Easing",
      instructions:
        "Klik kartu di preview untuk merasakan transisi `transform` + `opacity` 60fps yang halus, lalu coba ubah nilai `cubic-bezier` di tab CSS.",
      starterCode: `<div class="wrap">
  <button id="toggle" class="btn">Toggle Kartu</button>
  <div id="card" class="card show">
    <h4>Micro-Interaction GPU-Safe</h4>
    <p>Hanya menganimasikan <code>transform</code> dan <code>opacity</code> agar tetap 60fps di HP.</p>
  </div>
</div>`,
      starterCss: `body { font-family: system-ui, sans-serif; padding: 16px; background: #f8fafc; }
.btn { background: #0f766e; color: #fff; border: 0; border-radius: 10px; padding: 8px 14px; font-weight: 700; cursor: pointer; transition: transform 140ms ease; }
.btn:active { transform: scale(0.96); }
.card { margin-top: 14px; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 14px; opacity: 0; transform: translateY(14px) scale(0.98); transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease; }
.card.show { opacity: 1; transform: translateY(0) scale(1); }`,
      starterJs: `const btn = document.getElementById("toggle");
const card = document.getElementById("card");
btn.onclick = () => card.classList.toggle("show");`,
      solutionCode: `/* Selalu hormati @media (prefers-reduced-motion: reduce) di produksi */`,
    },
    officialDocs: [
      { label: "Motion for React Docs (motion.dev)", url: "https://motion.dev/docs/react-quick-start" },
    ],
  },

  {
    chapterNumber: 11,
    slug: "11-zustand",
    moduleId: "mod-3-r19-state",
    title: "Zustand",
    indonesianSubtitle: "State Management Global Ringan, Tanpa Boilerplate & Proyek Praktis",
    startLabel: "21:37:27",
    endLabel: "26:08:14",
    startSeconds: 77847,
    endSeconds: 94094,
    durationLabel: "4j 31m",
    estimatedMinutes: 271,
    studySessions: "3 sesi × 1,5 jam",
    difficulty: "Intermediate",
    learningGoal:
      "Mengelola client state global secara minimalis, type-safe, dan bebas re-render tidak perlu menggunakan Zustand (termasuk selector, persist middleware, dan proyek nyata).",
    intuition:
      "Kalau Context API membuat semua konsumennya ikut re-render saat satu properti berubah, **Zustand** seperti papan skor pusat yang pintar: komponen A bisa berlangganan *hanya* ke `cartCount`, sehingga saat `theme` berubah, komponen A tidak perlu re-render sama sekali—tanpa `<Provider>` berlapis!",
    keyPoints: [
      "Buat store sederhana dengan `create<StoreState>()((set) => ({ ... }))` — tanpa action types berbelit.",
      "Selalu gunakan **atomic selector** (`useStore((s) => s.count)`) agar komponen hanya re-render saat potongan state yang dipakai berubah.",
      "Gunakan middleware `persist` untuk otomatis menyimpan state (seperti cart/preferensi) ke `localStorage`.",
      "Pisahkan *Client UI State* (Zustand: modal, filter, draft, cart) vs *Server Cache State* (TanStack Query di Bab 14).",
    ],
    relevance2026:
      "Pilihan #1 di 2026 untuk client global state pada proyek React & Next.js baru (Zustand v5 ringan, kompatibel penuh dengan React 19).",
    miniGlossary: [
      { term: "Atomic Selector", meaning: "Mengambil hanya satu properti spesifik dari store (`s => s.sidebarOpen`) guna mencegah re-render berlebih." },
      { term: "Middleware persist", meaning: "Fitur bawaan Zustand untuk menyinkronkan store secara otomatis ke `localStorage` atau `sessionStorage`." },
      { term: "Client vs Server State", meaning: "Pemisahan tegas antara data milik UI lokal (modal/theme) vs data hasil fetch database di server." },
    ],
    commonMistakes: [
      "Mengambil seluruh store (`const store = useStore()`) di banyak komponen—itu membatalkan optimasi selector Zustand.",
      "Menumpuk seluruh data API server ke Zustand padahal lebih cocok dikelola TanStack Query.",
    ],
    codeExample: {
      filename: "useStudyStore.ts",
      language: "typescript",
      code: `import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StudyStore {
  completedIds: string[];
  toggleChapter: (id: string) => void;
}

export const useStudyStore = create<StudyStore>()(
  persist(
    (set) => ({
      completedIds: [],
      toggleChapter: (id) =>
        set((state) => ({
          completedIds: state.completedIds.includes(id)
            ? state.completedIds.filter((x) => x !== id)
            : [...state.completedIds, id],
        })),
    }),
    { name: "study-progress-v1" }
  )
);`,
    },
    workbench: {
      mode: "js",
      title: "Bedah Cara Kerja Mini-Zustand dalam 20 Baris JS",
      instructions:
        "Buktikan sendiri betapa simpelnya arsitektur di balik Zustand! Jalankan kode mini-store pub/sub ini untuk melihat bagaimana subscriber hanya dipanggil saat state berubah.",
      starterCode: `function createStore(initializer) {
  let state;
  const listeners = new Set();
  const setState = (partial) => {
    const next = typeof partial === "function" ? partial(state) : partial;
    state = { ...state, ...next };
    listeners.forEach((fn) => fn(state));
  };
  const getState = () => state;
  state = initializer(setState, getState);
  return {
    getState,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
  };
}

const studyStore = createStore((set) => ({
  done: 0,
  completeOne: () => set((s) => ({ done: s.done + 1 })),
}));

studyStore.subscribe((s) => console.log("Subscriber notified -> done:", s.done));
studyStore.getState().completeOne();
studyStore.getState().completeOne();`,
      solutionCode: `// Di React, Zustand menghubungkan subscribe() ini ke hook bawaan React: useSyncExternalStore`,
      expectedChecks: ["Subscriber notified -> done: 1", "Subscriber notified -> done: 2"],
    },
    officialDocs: [
      { label: "Zustand Documentation", url: "https://zustand.docs.pmnd.rs/getting-started/introduction" },
    ],
  },

  {
    chapterNumber: 12,
    slug: "12-redux-toolkit",
    moduleId: "mod-3-r19-state",
    title: "Redux Toolkit",
    indonesianSubtitle: "Slice, Store, Immer Immutable Updates & RTK Query untuk Codebase Enterprise",
    startLabel: "26:08:14",
    endLabel: "27:25:58",
    startSeconds: 94094,
    endSeconds: 98758,
    durationLabel: "1j 18m",
    estimatedMinutes: 78,
    studySessions: "1 sesi fokus (1,5 jam)",
    difficulty: "Intermediate",
    learningGoal:
      "Menguasai Redux Toolkit (RTK) modern (`configureStore`, `createSlice`, `createAsyncThunk`, dan RTK Query) yang masih banyak digunakan di perusahaan skala menengah-besar.",
    intuition:
      "Jika Zustand adalah motor lincah untuk startup, **Redux Toolkit** adalah truk kontainer dengan catatan log perjalanan super ketat (Redux DevTools *time-travel debugging*). Banyak codebase perusahaan besar di Indonesia memakai RTK, jadi paham pola `slice` + `dispatch` + `selector` bikin kamu siap kerja di tim enterprise.",
    keyPoints: [
      "Gunakan `createSlice` — berkat **Immer** di balik layar, kamu bisa menulis `state.items.push(...)` dengan aman karena otomatis dikonversi jadi update immutable.",
      "Pahami aliran searah Redux: `UI Event` → `dispatch(action)` → `Reducer di Slice` → `Store terbarui` → `useSelector`.",
      "Kenali **RTK Query** untuk caching API langsung di dalam ekosistem Redux tanpa menulis thunk manual.",
      "Pahami kapan memilih Zustand (ringkas, cepat) vs Redux Toolkit (tim besar, butuh standar ketat & Redux DevTools).",
    ],
    relevance2026:
      "Relevan untuk dunia kerja 2026 — proyek baru memang lebih sering memilih Zustand + TanStack Query, tapi memahami Redux Toolkit adalah nilai plus besar saat melamar ke perusahaan yang punya codebase mature.",
    miniGlossary: [
      { term: "Slice", meaning: "Satu modul fitur di Redux Toolkit yang menggabungkan initial state, reducers, dan action creators dalam satu tempat." },
      { term: "Immer", meaning: "Library di dalam RTK yang mengubah kode 'mutasi' di dalam reducer menjadi pembaruan state immutable yang aman." },
      { term: "RTK Query", meaning: "Data fetching & caching engine resmi bawaan Redux Toolkit." },
    ],
    commonMistakes: [
      "Masih belajar Redux lama (switch-case + action constants terpisah) — selalu gunakan Redux Toolkit (`@reduxjs/toolkit`).",
      "Menaruh fungsi non-serializable (seperti Promise atau class instance) ke dalam Redux Store.",
    ],
    codeExample: {
      filename: "bookmarkSlice.ts",
      language: "typescript",
      code: `import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface BookmarkState {
  ids: string[];
}

const bookmarkSlice = createSlice({
  name: "bookmarks",
  initialState: { ids: [] } as BookmarkState,
  reducers: {
    toggleBookmark(state, action: PayloadAction<string>) {
      const idx = state.ids.indexOf(action.payload);
      if (idx >= 0) state.ids.splice(idx, 1); // Aman karena Immer!
      else state.ids.push(action.payload);
    },
  },
});

export const { toggleBookmark } = bookmarkSlice.actions;
export default bookmarkSlice.reducer;`,
    },
    workbench: {
      mode: "js",
      title: "Latihan Aliran Action -> Dispatch -> Reducer",
      instructions:
        "Jalankan mini Redux flow berikut dan perhatikan bagaimana setiap action tercatat rapi sebagai log audit (prinsip Redux DevTools).",
      starterCode: `function reducer(state, action) {
  switch (action.type) {
    case "bookmarks/add":
      return { ...state, ids: [...state.ids, action.payload] };
    case "bookmarks/remove":
      return { ...state, ids: state.ids.filter((id) => id !== action.payload) };
    default:
      return state;
  }
}

let storeState = { ids: [] };
const history = [];
function dispatch(action) {
  storeState = reducer(storeState, action);
  history.push({ action: action.type, snapshot: [...storeState.ids] });
}

dispatch({ type: "bookmarks/add", payload: "ch-09" });
dispatch({ type: "bookmarks/add", payload: "ch-14" });
dispatch({ type: "bookmarks/remove", payload: "ch-09" });

console.log("Final state:", JSON.stringify(storeState));
console.log("Audit log:", JSON.stringify(history));`,
      solutionCode: `// Keunggulan utama Redux adalah prediktabilitas & riwayat transisi state yang mudah dilacak`,
      expectedChecks: ['"ids":["ch-14"]'],
    },
    officialDocs: [
      { label: "Redux Toolkit Quick Start", url: "https://redux-toolkit.js.org/tutorials/quick-start" },
    ],
  },

  // =========================================================================
  // MODUL 04 — ARSITEKTUR, DATA FETCHING & TESTING
  // =========================================================================
  {
    chapterNumber: 13,
    slug: "13-react-design-patterns",
    moduleId: "mod-4-arch-test",
    title: "React Design Patterns",
    indonesianSubtitle: "Layout Components, Container/Presentational, Compound Components, Render Props & HOC",
    startLabel: "27:25:58",
    endLabel: "32:02:11",
    startSeconds: 98758,
    endSeconds: 115331,
    durationLabel: "4j 36m",
    estimatedMinutes: 276,
    studySessions: "3 sesi × 1,5 jam",
    difficulty: "Advanced",
    learningGoal:
      "Merancang arsitektur komponen React yang bersih, mudah dikembangkan oleh tim besar, dan tahan perubahan menggunakan Design Patterns modern.",
    intuition:
      "Beda utama programmer pemula dan engineer mid-level ada di bab ini: pemula membuat satu komponen `<Modal>` dengan 25 boolean props (`showHeader`, `hasFooter`, `isCentered`, `hideClose...`) yang cepat membusuk. Engineer memakai **Compound Components** (`<Modal><Modal.Header/><Modal.Body/></Modal>`) dan **Custom Hooks Pattern** agar komponen fleksibel tanpa meledak kompleksitasnya.",
    keyPoints: [
      "Kuasai **Compound Components** (komponen induk & anak berbagi state diam-diam lewat Context — pola di balik Radix/shadcn).",
      "Pisahkan logika bisnis/fetching (Custom Hooks / Container) dari tampilan visual murni (Presentational Components).",
      "Pahami **Controlled vs Uncontrolled Component Pattern** saat merancang komponen reusable.",
      "Kenali HOC & Render Props agar paham saat membaca codebase lama, namun prioritaskan Custom Hooks & Composition untuk kode baru.",
    ],
    relevance2026:
      "Sangat bernilai tinggi di 2026 — pola Composition, Compound Components, dan Custom Hooks adalah materi favorit wawancara teknis Mid–Senior Frontend.",
    miniGlossary: [
      { term: "Compound Component", meaning: "Sekelompok komponen yang dirancang bekerja bersama (`<Tabs>`, `<Tabs.List>`, `<Tabs.Panel>`) dengan API sangat ekspresif." },
      { term: "Prop Explosion", meaning: "Anti-pattern saat satu komponen punya puluhan props boolean sehingga susah dirawat." },
      { term: "Composition", meaning: "Merakit UI kompleks dengan menyisipkan komponen lewat `children` atau slot, bukan pewarisan kaku." },
    ],
    commonMistakes: [
      "Memaksakan semua pola sekaligus (over-engineering) pada komponen sederhana yang cuma dipakai sekali.",
      "Menumpuk terlalu banyak props konfigurasi daripada memakai `children` composition.",
    ],
    codeExample: {
      filename: "AccordionCompound.tsx",
      language: "tsx",
      code: `// Contoh API Compound Component yang bersih & fleksibel:
<Accordion defaultValue="modul-1">
  <Accordion.Item value="modul-1">
    <Accordion.Trigger>Modul 1: React Fundamentals</Accordion.Trigger>
    <Accordion.Content>Isi materi bebas ditaruh di sini...</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
    },
    workbench: {
      mode: "code",
      title: "Refactor Anti-Pattern Prop Explosion -> Composition",
      instructions:
        "Bandingkan versi komponen `<Card>` penuh props kaku vs versi **Composition** yang fleksibel dan bebas prop drilling.",
      starterCode: `// ❌ KAKU (Prop Explosion): tiap butuh tombol baru harus tambah prop baru
function RigidCard({ title, subtitle, showBadge, badgeText, footerBtnText, onFooterClick }) {
  // sulit di-maintain ketika desain berubah!
}

// ✅ BERSIH (Composition / Compound Pattern):
function Card({ children }) {
  return <article className="surface-card">{children}</article>;
}
Card.Header = function CardHeader({ children }) {
  return <header className="card-header">{children}</header>;
};
Card.Body = function CardBody({ children }) {
  return <div className="card-body">{children}</div>;
};`,
      solutionCode: `// Composition membuat komponen terbuka untuk ekstensi tanpa terus-menerus mengubah kode inti komponen`,
    },
    officialDocs: [
      { label: "Patterns.dev — React Patterns", url: "https://www.patterns.dev/react" },
    ],
  },

  {
    chapterNumber: 14,
    slug: "14-tanstack-query",
    moduleId: "mod-4-arch-test",
    title: "TanStack Query",
    indonesianSubtitle: "Server-State Caching, Stale-While-Revalidate, Mutations, Invalidation & Pagination",
    startLabel: "32:02:11",
    endLabel: "33:13:19",
    startSeconds: 115331,
    endSeconds: 119599,
    durationLabel: "1j 11m",
    estimatedMinutes: 71,
    studySessions: "1 sesi fokus (1,5 jam)",
    difficulty: "Intermediate",
    learningGoal:
      "Menggantikan pola `useEffect` + `fetch` manual yang rapuh dengan TanStack Query v5 untuk caching otomatis, deduplikasi request, background refetch, dan mutasi data yang sinkron.",
    intuition:
      "Fetching manual di `useEffect` itu seperti setiap kali haus kamu harus pergi menggali sumur baru: tidak ada cache, rawan *race condition*, dan pindah tab lalu balik lagi datanya sering basi. **TanStack Query** seperti kulkas pintar: data langsung disajikan dari cache (instan!), diam-diam dicek kesegarannya di belakang layar, dan otomatis diperbarui saat kamu melakukan mutasi.",
    keyPoints: [
      "Pahami `useQuery({ queryKey: ['courses', filter], queryFn })` — `queryKey` bertindak sebagai alamat unik cache.",
      "Bedakan `staleTime` (berapa lama data dianggap segar) vs `gcTime` (berapa lama data tidak terpakai disimpan di memori).",
      "Gunakan `useMutation` + `queryClient.invalidateQueries({ queryKey })` agar daftar data otomatis segar kembali setelah POST/PATCH/DELETE.",
      "Manfaatkan fitur bawaan: retry otomatis saat jaringan kedip, pagination halus (`placeholderData: keepPreviousData`), dan infinite scroll.",
    ],
    relevance2026:
      "100% STANDAR INDUSTRI 2026 — TanStack Query v5 adalah library wajib untuk hampir semua aplikasi React SPA dan bagian client-interactive Next.js.",
    miniGlossary: [
      { term: "Query Key", meaning: "Array identitas unik (`['users', userId]`) yang menentukan penyimpanan & invalidasi cache." },
      { term: "Stale-While-Revalidate", meaning: "Strategi menampilkan data cache seketika sambil diam-diam mengambil data terbaru di belakang layar." },
      { term: "Cache Invalidation", meaning: "Menandai cache tertentu sebagai basi setelah mutasi berhasil agar layar otomatis mengambil data segar." },
    ],
    commonMistakes: [
      "Lupa memasukkan parameter filter/halaman ke dalam `queryKey` sehingga cache antar halaman saling tertukar.",
      "Menyalin hasil `useQuery` ke dalam `useState` lokal (membuat dua sumber kebenaran yang tidak sinkron).",
    ],
    codeExample: {
      filename: "useCoursesQuery.ts",
      language: "typescript",
      code: `import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCourses(category: string) {
  return useQuery({
    queryKey: ["courses", category],
    queryFn: async () => {
      const res = await fetch(\`/api/courses?category=\${encodeURIComponent(category)}\`);
      if (!res.ok) throw new Error("Gagal memuat kursus");
      return res.json();
    },
    staleTime: 60_000, // 1 menit dianggap segar
  });
}

export function useEnrollCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (courseId: number) =>
      fetch("/api/enroll", { method: "POST", body: JSON.stringify({ courseId }) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}`,
    },
    workbench: {
      mode: "js",
      title: "Simulasi Cache Stale-While-Revalidate (TanStack Query)",
      instructions:
        "Jalankan simulasi cache dengan `staleTime` ini untuk memahami mengapa panggilan kedua dengan `queryKey` yang sama langsung HIT cache (0ms).",
      starterCode: `const cache = new Map();

function fetchWithCache(key, staleTimeMs, nowMs, serverValue) {
  const entry = cache.get(key);
  if (entry && nowMs - entry.updatedAt < staleTimeMs) {
    return { source: "CACHE_FRESH", data: entry.data };
  }
  cache.set(key, { data: serverValue, updatedAt: nowMs });
  return { source: entry ? "REVALIDATED" : "NETWORK_MISS", data: serverValue };
}

console.log("t=0ms:", JSON.stringify(fetchWithCache("courses:react", 60000, 0, ["React 19"])));
console.log("t=15000ms:", JSON.stringify(fetchWithCache("courses:react", 60000, 15000, ["React 19+"])));
console.log("t=70000ms:", JSON.stringify(fetchWithCache("courses:react", 60000, 70000, ["React 19.2"])));`,
      solutionCode: `// Saat t < staleTime, TanStack Query menghindari request jaringan yang tidak perlu`,
      expectedChecks: ['"source":"NETWORK_MISS"', '"source":"CACHE_FRESH"', '"source":"REVALIDATED"'],
    },
    officialDocs: [
      { label: "TanStack Query v5 Docs", url: "https://tanstack.com/query/latest/docs/framework/react/overview" },
    ],
  },

  {
    chapterNumber: 15,
    slug: "15-unit-testing",
    moduleId: "mod-4-arch-test",
    title: "Unit Testing",
    indonesianSubtitle: "Vitest, Assertions, AAA Pattern, Parameterized Tests, Edge Cases & Mocking",
    startLabel: "33:13:19",
    endLabel: "35:15:21",
    startSeconds: 119599,
    endSeconds: 126921,
    durationLabel: "2j 02m",
    estimatedMinutes: 122,
    studySessions: "2 sesi × 1 jam",
    difficulty: "Intermediate",
    learningGoal:
      "Menulis unit test otomatis yang cepat dan terpercaya dengan Vitest menggunakan pola Arrange–Act–Assert, boundary testing, dan mocking dependensi eksternal.",
    intuition:
      "Tanpa automated test, setiap kali kamu refactor fitur A, kamu deg-degan fitur B ikut rusak diam-diam. **Unit Testing** adalah jaring pengaman otomatis yang memverifikasi seluruh logika bisnismu (perhitungan diskon, validasi, parser, formatter) dalam hitungan milidetik setiap kali kamu push kode.",
    keyPoints: [
      "Terapkan pola **AAA (Arrange → Act → Assert)** agar setiap test mudah dibaca seperti spesifikasi bisnis.",
      "Uji bukan cuma *happy path*, tapi juga **boundary & edge cases** (input kosong, angka 0, negatif, null, nilai ekstrem).",
      "Gunakan `vi.fn()` / `vi.spyOn()` seperlunya untuk memutus ketergantungan ke jaringan/jam sistem, jangan over-mocking.",
      "Jalankan test otomatis di GitHub Actions CI sebelum kode bisa di-merge ke `main`.",
    ],
    relevance2026:
      "100% modern di 2026 — **Vitest** kini menggantikan Jest di mayoritas ekosistem Vite & TypeScript modern karena instan dan support ESM/TS native.",
    miniGlossary: [
      { term: "AAA Pattern", meaning: "Struktur penulisan test: Arrange (siapkan data), Act (jalankan fungsi), Assert (cek hasil)." },
      { term: "Boundary Value", meaning: "Nilai batas tepi (0, -1, panjang maksimum) tempat mayoritas bug logika bersembunyi." },
      { term: "Mock / Spy", meaning: "Objek tiruan untuk menggantikan panggilan eksternal (API/DB) agar unit test tetap cepat dan deterministik." },
    ],
    commonMistakes: [
      "Hanya mengetes jalur sukses dan melupakan kasus error/input aneh.",
      "Mengetes detail implementasi privat (nama variabel internal) alih-alih mengetes perilaku input → output.",
    ],
    codeExample: {
      filename: "discount.test.ts",
      language: "typescript",
      code: `import { describe, expect, it } from "vitest";
import { applyDiscount } from "./discount";

describe("applyDiscount", () => {
  it("menghitung diskon persentase valid dengan akurat", () => {
    expect(applyDiscount(100_000, 20)).toBe(80_000);
  });

  it("melempar error jika persentase di luar 0..100", () => {
    expect(() => applyDiscount(100_000, 150)).toThrow();
    expect(() => applyDiscount(100_000, -5)).toThrow();
  });
});`,
    },
    workbench: {
      mode: "js",
      title: "Tulis & Jalankan Mini Unit Test Runner Sendiri",
      instructions:
        "Perbaiki bug di fungsi `calcProgress` (pembagian dengan 0 menghasilkan `NaN`!) supaya seluruh 3 test case AAA berstatus **PASS**!",
      starterCode: `function calcProgress(done, total) {
  if (total <= 0) return 0; // Guard edge case total = 0
  return Math.min(100, Math.round((done / total) * 100));
}

function assertEq(name, actual, expected) {
  if (actual === expected) console.log("PASS:", name);
  else console.error("FAIL:", name, "| dapat:", actual, "harus:", expected);
}

assertEq("50% normal", calcProgress(12, 24), 50);
assertEq("Edge case total=0", calcProgress(0, 0), 0);
assertEq("Clamp maksimal 100%", calcProgress(30, 24), 100);`,
      solutionCode: `function calcProgress(done, total) {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((done / total) * 100));
}`,
      expectedChecks: ["PASS: 50% normal", "PASS: Edge case total=0", "PASS: Clamp maksimal 100%"],
    },
    officialDocs: [
      { label: "Vitest Official Guide", url: "https://vitest.dev/guide/" },
    ],
  },

  {
    chapterNumber: 16,
    slug: "16-react-testing",
    moduleId: "mod-4-arch-test",
    title: "React Testing",
    indonesianSubtitle: "React Testing Library, userEvent, Query Prioritas Aksesibilitas & Async UI Testing",
    startLabel: "35:15:21",
    endLabel: "37:10:25",
    startSeconds: 126921,
    endSeconds: 133825,
    durationLabel: "1j 55m",
    estimatedMinutes: 115,
    studySessions: "2 sesi × 1 jam",
    difficulty: "Intermediate",
    learningGoal:
      "Mengetes komponen React persis seperti cara manusia menggunakannya menggunakan React Testing Library + `@testing-library/user-event`.",
    intuition:
      "User tidak peduli nama state internalmu `isOpen` atau `modalVisible`—user cuma peduli saat tombol **'Buka Modal'** diklik, dialog muncul di layar. React Testing Library memaksamu mengetes lewat peran aksesibilitas (`getByRole('button', { name: /kirim/i })`), sehingga tesmu sekaligus mengecek aksesibilitas UI!",
    keyPoints: [
      "Ikuti urutan prioritas query: `getByRole` → `getByLabelText` → `getByText` (jadikan `getByTestId` pilihan paling akhir!).",
      "Pakai `userEvent.setup()` bukan `fireEvent` karena `userEvent` meniru seluruh urutan interaksi browser nyata (focus → keydown → input → blur).",
      "Gunakan `findBy...` (async) atau `waitFor` saat menunggu data hasil fetch muncul di layar.",
      "Padukan dengan **MSW (Mock Service Worker)** di proyek nyata agar tes memotong request di level jaringan tanpa merusak kode fetch asli.",
    ],
    relevance2026:
      "100% standar industri 2026 — Vitest + React Testing Library + Playwright E2E adalah kombinasi *Testing Trophy* paling sehat untuk frontend React.",
    miniGlossary: [
      { term: "getByRole", meaning: "Query utama RTL yang mencari elemen berdasarkan peran semantik ARIA/HTML (`button`, `textbox`, `heading`, `dialog`)." },
      { term: "userEvent", meaning: "Utilitas simulasi interaksi pengguna realistis (klik, ketik, tab keyboard) di React Testing Library." },
      { term: "Testing Trophy", meaning: "Strategi pengujian modern yang menekankan porsi terbesar pada Integration Tests ketimbang sekadar unit test terisolasi." },
    ],
    commonMistakes: [
      "Menempelkan `data-testid` di semua elemen padahal `<button>` dan `<label>` semantik langsung bisa dicari dengan `getByRole`.",
      "Menggunakan snapshot testing raksasa yang selalu di-update buta setiap kali ada perubahan CSS kecil.",
    ],
    codeExample: {
      filename: "Counter.test.tsx",
      language: "tsx",
      code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { Counter } from "./Counter";

test("menambah angka saat tombol Tambah diklik user", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole("button", { name: /tambah/i }));
  expect(screen.getByText(/total: 1/i)).toBeInTheDocument();
});`,
    },
    workbench: {
      mode: "code",
      title: "Checklist Query Priority React Testing Library",
      instructions:
        "Bandingkan query rapuh vs query semantik yang tahan refactor & ramah screen reader.",
      starterCode: `// ❌ RAPUH: rusak jika class CSS berubah atau urutan DOM digeser
const btnBad = container.querySelector(".btn-primary");

// ✅ TANGGUH & AKSESIBEL (Standar Industri RTL):
const btnGood = screen.getByRole("button", { name: /simpan catatan/i });
const emailInput = screen.getByLabelText(/alamat email/i);
const alertMsg = await screen.findByRole("alert");`,
      solutionCode: `// Jika kamu kesulitan mencari elemen dengan getByRole/getByLabelText, biasanya HTML komponenmu kurang aksesibel!`,
    },
    officialDocs: [
      { label: "React Testing Library Docs", url: "https://testing-library.com/docs/react-testing-library/intro/" },
    ],
  },

  // =========================================================================
  // MODUL 05 — DESIGN SYSTEM, STORYBOOK & MONOREPO PERUSAHAAN
  // =========================================================================
  {
    chapterNumber: 17,
    slug: "17-react-design-system",
    moduleId: "mod-5-design-sys",
    title: "React Design System",
    indonesianSubtitle: "Prinsip Design Tokens, Konsistensi Visual, Skala Tipografi & Fondasi Sistem UI",
    startLabel: "37:10:25",
    endLabel: "37:41:12",
    startSeconds: 133825,
    endSeconds: 135672,
    durationLabel: "31 mnt",
    estimatedMinutes: 31,
    studySessions: "1 sesi cepat (35 mnt)",
    difficulty: "Intermediate",
    learningGoal:
      "Memahami perbedaan antara sekadar UI Kit dan **Design System** yang menyatukan Design Tokens, aturan aksesibilitas, dan kontrak komponen antara Designer & Engineer.",
    intuition:
      "Bayangkan perusahaan punya 4 aplikasi berbeda (Web Utama, Dashboard Admin, Portal Mitra, Aplikasi Mobile). Tanpa **Design System**, tiap tim menebak sendiri warna biru, ukuran sudut tombol, dan jarak padding—akhirnya produk terlihat seperti buatan 4 perusahaan berbeda. Design Tokens menjadi kamus tunggal yang dipatuhi semua tim.",
    keyPoints: [
      "Pisahkan **Primitive Tokens** (`teal-700: #0f766e`) dari **Semantic Tokens** (`--accent-primary: var(--teal-700)`).",
      "Dokumentasikan skala spacing (kelipatan 4px/8px), radius, shadow, dan kontras warna WCAG AA (>= 4.5:1).",
      "StackCraft yang sedang kamu buka sekarang juga menerapkan prinsip semantic tokens di `globals.css` sehingga mode Terang/Gelap langsung seragam!",
    ],
    relevance2026:
      "Skill pembeda Mid → Senior Frontend di 2026 — sangat dicari perusahaan produk yang punya banyak squad.",
    miniGlossary: [
      { term: "Design Token", meaning: "Variabel bernama semantik (warna, jarak, font, radius) yang menyimpan keputusan desain lintas platform." },
      { term: "Semantic Alias", meaning: "Pemetaan token berdasarkan fungsinya (`--fg-danger`) bukan warna mentahnya (`--red-600`)." },
      { term: "WCAG AA", meaning: "Standar aksesibilitas internasional yang mensyaratkan kontras teks normal minimal 4.5:1." },
    ],
    commonMistakes: [
      "Hardcode warna hex mentah (`#0f766e`) di ratusan komponen sehingga implementasi Dark Mode atau rebranding jadi mimpi buruk.",
    ],
    codeExample: {
      filename: "tokens.css",
      language: "css",
      code: `:root {
  --surface-canvas: #f8fafc;
  --surface-card: #ffffff;
  --text-primary: #0f172a;
  --brand-accent: #0f766e;
  --radius-md: 12px;
}

[data-theme="dark"] {
  --surface-canvas: #0b1120;
  --surface-card: #111827;
  --text-primary: #f8fafc;
  --brand-accent: #2dd4bf;
}`,
    },
    workbench: {
      mode: "web",
      title: "Live Semantic Design Tokens Switcher",
      instructions:
        "Klik tombol **Ganti Tema** di preview untuk melihat bagaimana seluruh komponen berubah serentak hanya dengan mengganti atribut `data-theme`!",
      starterCode: `<div id="root" class="box">
  <button id="sw" class="btn">Ganti Tema (Light / Dark)</button>
  <div class="card">
    <h4>Semantic Token Card</h4>
    <p>Tidak ada warna hex yang di-hardcode di dalam komponen ini.</p>
  </div>
</div>`,
      starterCss: `:root { --bg: #f8fafc; --card: #ffffff; --fg: #0f172a; --accent: #0f766e; --border: #cbd5e1; }
[data-theme="dark"] { --bg: #0f172a; --card: #1e293b; --fg: #f8fafc; --accent: #2dd4bf; --border: #334155; }
body { margin: 0; font-family: system-ui, sans-serif; }
.box { min-height: 180px; padding: 16px; background: var(--bg); color: var(--fg); transition: background 200ms; }
.btn { background: var(--accent); color: #042f2e; font-weight: 700; border: 0; border-radius: 8px; padding: 8px 12px; cursor: pointer; }
.card { margin-top: 12px; background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 12px; }`,
      starterJs: `const root = document.getElementById("root");
document.getElementById("sw").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
};`,
      solutionCode: `/* Satu perubahan token semantik langsung menjamin konsistensi di seluruh aplikasi */`,
    },
    officialDocs: [
      { label: "W3C Design Tokens Format", url: "https://tr.designtokens.org/format/" },
    ],
  },

  {
    chapterNumber: 18,
    slug: "18-react-storybook",
    moduleId: "mod-5-design-sys",
    title: "React Storybook",
    indonesianSubtitle: "Isolasi Komponen, CSF Stories, Controls Interaktif, Docs Otomatis & Visual QA",
    startLabel: "37:41:12",
    endLabel: "38:51:49",
    startSeconds: 135672,
    endSeconds: 139909,
    durationLabel: "1j 11m",
    estimatedMinutes: 71,
    studySessions: "1 sesi fokus (1,5 jam)",
    difficulty: "Intermediate",
    learningGoal:
      "Membangun katalog komponen terisolasi menggunakan Storybook sehingga setiap variasi state (default, loading, disabled, error) bisa diuji tanpa harus menjalankan seluruh backend.",
    intuition:
      "Pernah kesal harus login, isi 4 halaman form, lalu mematikan internet cuma buat mengecek tampilan state *error* pada satu tombol kecil? **Storybook** adalah etalase laboratorium tempat kamu bisa membuka komponen `<Button>` atau `<CheckoutAlert>` sendirian dan mengutak-atik seluruh props-nya secara live.",
    keyPoints: [
      "Tulis file `Component.stories.tsx` dalam format **CSF 3 (Component Story Format)** dengan `meta` + berbagai named export (`Primary`, `Disabled`, `Loading`).",
      "Manfaatkan panel **Controls** dan **Autodocs (`tags: ['autodocs']`)** supaya designer & engineer lain bisa langsung mengetes prop tanpa baca kode.",
      "Gunakan Storybook untuk menangkap edge cases UI: teks super panjang, data kosong, mode gelap, dan layar 375px.",
    ],
    relevance2026:
      "100% relevan di 2026 — Storybook 8/9 dengan Vite builder & Vitest addon semakin cepat dan dipakai luas di tim frontend profesional.",
    miniGlossary: [
      { term: "Story", meaning: "Satu skenario snapshot terisolasi dari komponen dengan kombinasi props/state tertentu." },
      { term: "CSF 3", meaning: "Format penulisan Story modern berbasis objek (`export const Primary: Story = { args: {...} }`)." },
      { term: "Autodocs", meaning: "Halaman dokumentasi interaktif yang otomatis dibuat Storybook dari tipe TypeScript dan komentar JSDoc." },
    ],
    commonMistakes: [
      "Membuat Story yang bergantung ketat pada API live atau router global tanpa decorator/mock.",
    ],
    codeExample: {
      filename: "Badge.stories.tsx",
      language: "tsx",
      code: `import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Success: Story = {
  args: { tone: "success", children: "Lulus 100%" },
};
export const Warning: Story = {
  args: { tone: "warning", children: "Perlu Review" },
};`,
    },
    workbench: {
      mode: "code",
      title: "Template CSF 3 Story Siap Pakai",
      instructions:
        "Pelajari struktur standar CSF 3 Story berikut yang mencakup `argTypes`, `Primary`, `Disabled`, dan `Loading` state untuk komponen perusahaan.",
      starterCode: `import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "DesignSystem/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "danger"] },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: "primary", children: "Simpan" } };
export const Disabled: Story = { args: { variant: "primary", disabled: true, children: "Terkunci" } };`,
      solutionCode: `// Jalankan 'npx storybook@latest init' di proyek React+Vite untuk langsung mencoba!`,
    },
    officialDocs: [
      { label: "Storybook for React Docs", url: "https://storybook.js.org/docs/get-started/frameworks/react-vite" },
    ],
  },

  {
    chapterNumber: 19,
    slug: "19-packages-for-design-system",
    moduleId: "mod-5-design-sys",
    title: "Useful Packages For Design System",
    indonesianSubtitle: "CVA (Class Variance Authority), clsx, tailwind-merge & Primitif Aksesibel",
    startLabel: "38:51:49",
    endLabel: "39:21:59",
    startSeconds: 139909,
    endSeconds: 141719,
    durationLabel: "30 mnt",
    estimatedMinutes: 30,
    studySessions: "1 sesi cepat (30 mnt)",
    difficulty: "Intermediate",
    learningGoal:
      "Menggunakan kombinasi paket inti ekosistem Design System modern (`cva`, `clsx`, `tailwind-merge`) untuk membangun varian komponen yang rapi dan bebas konflik class.",
    intuition:
      "Kalau kamu menggabungkan string Tailwind secara manual (`'px-4 ' + (big ? 'px-8' : '')`), CSS sering saling menimpa secara acak. **`tailwind-merge` + `clsx`** (`cn()`) menyelesaikan konflik class secara cerdas, sementara **`cva`** mendefinisikan tabel varian (`size`, `variant`, `intent`) yang otomatis menghasilkan tipe TypeScript!",
    keyPoints: [
      "Buat helper `cn(...inputs)` yang menggabungkan `clsx` (conditional class) + `tailwind-merge` (resolusi konflik class Tailwind).",
      "Gunakan **CVA (`class-variance-authority`)** untuk mendefinisikan `variants`, `compoundVariants`, dan `defaultVariants`.",
      "Gunakan `VariantProps<typeof buttonVariants>` agar prop TypeScript selalu sinkron 100% dengan daftar varian CSS.",
    ],
    relevance2026:
      "100% standar 2026 — inilah persis paket inti yang dipakai shadcn/ui dan hampir semua Design System berbasis Tailwind modern.",
    miniGlossary: [
      { term: "CVA", meaning: "Class Variance Authority — library mungil untuk mengelola varian class CSS secara deklaratif + type-safe." },
      { term: "tailwind-merge", meaning: "Utilitas yang menyelesaikan konflik utilitas Tailwind (`px-4 px-8` → hanya `px-8` yang menang)." },
      { term: "cn() helper", meaning: "Fungsi gabungan `twMerge(clsx(...inputs))` yang hampir selalu ada di `lib/utils.ts` proyek React modern." },
    ],
    commonMistakes: [
      "Menggabungkan class pakai template string manual tanpa `tailwind-merge` sehingga override class dari parent gagal diterapkan.",
    ],
    codeExample: {
      filename: "buttonVariants.ts",
      language: "typescript",
      code: `import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-semibold transition-colors",
  {
    variants: {
      intent: {
        primary: "bg-teal-700 text-white hover:bg-teal-800",
        outline: "border border-slate-300 bg-white text-slate-900",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
      },
    },
    defaultVariants: { intent: "primary", size: "md" },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;`,
    },
    workbench: {
      mode: "js",
      title: "Mini CVA Builder (Pola Variant Engine)",
      instructions:
        "Lihat cara kerja engine varian seperti CVA dalam 15 baris JS! Jalankan kode berikut untuk melihat class yang dihasilkan untuk berbagai kombinasi `intent` dan `size`.",
      starterCode: `function createVariants(base, config) {
  return (props = {}) => {
    const classes = [base];
    for (const key of Object.keys(config.variants)) {
      const picked = props[key] ?? config.defaultVariants[key];
      if (picked && config.variants[key][picked]) {
        classes.push(config.variants[key][picked]);
      }
    }
    return classes.join(" ");
  };
}

const badge = createVariants("inline-flex rounded font-bold", {
  variants: {
    tone: { info: "bg-teal-50 text-teal-700", danger: "bg-red-50 text-red-700" },
    size: { sm: "px-2 py-0.5 text-xs", lg: "px-3 py-1 text-sm" },
  },
  defaultVariants: { tone: "info", size: "sm" },
});

console.log("Default:", badge());
console.log("Danger LG:", badge({ tone: "danger", size: "lg" }));`,
      solutionCode: `// Dengan pola CVA, semua varian visual terpusat di satu objek konfigurasi yang mudah diaudit`,
      expectedChecks: ["bg-teal-50 text-teal-700", "bg-red-50 text-red-700"],
    },
    officialDocs: [
      { label: "CVA Documentation", url: "https://cva.style/docs" },
    ],
  },

  {
    chapterNumber: 20,
    slug: "20-building-component-library",
    moduleId: "mod-5-design-sys",
    title: "Building Component Library",
    indonesianSubtitle: "Merakit Library Komponen Reusable + Bundling ESM/CJS & Type Declarations (.d.ts)",
    startLabel: "39:21:59",
    endLabel: "42:11:32",
    startSeconds: 141719,
    endSeconds: 151892,
    durationLabel: "2j 50m",
    estimatedMinutes: 170,
    studySessions: "2 sesi × 1,5 jam",
    difficulty: "Advanced",
    learningGoal:
      "Membangun paket Component Library dari nol lengkap dengan API komponen konsisten, `peerDependencies`, tree-shaking ESM, serta bundling `.d.ts` siap dipakai lintas proyek.",
    intuition:
      "Membuat komponen untuk 1 aplikasi itu mudah; membuat **Component Library** yang di-import oleh 10 aplikasi lain menuntut disiplin ekstra: React harus masuk `peerDependencies` (jangan sampai ter-bundle 2 versi React!), setiap komponen harus bisa di-*tree-shake*, dan file tipe `.d.ts` wajib ikut terbangun.",
    keyPoints: [
      "Atur `react` dan `react-dom` di `peerDependencies`, bukan `dependencies`, agar aplikasi konsumen tidak kena error *Invalid Hook Call*.",
      "Konfigurasikan `exports` di `package.json` untuk format ESM modern + file tipe TypeScript (`types`).",
      "Pastikan library mendukung **tree-shaking** (`sideEffects: false` jika murni) agar konsumen tidak mengunduh komponen yang tidak dipakai.",
      "Bangun komponen fondasi berurutan: Button, Input, Card, Badge, Modal/Dialog, Select, dan Toast.",
    ],
    relevance2026:
      "Sangat relevan — tooling build library 2026 umumnya memakai Vite Library Mode, `tsup`, atau `tsdown` dengan output ESM + `.d.ts`.",
    miniGlossary: [
      { term: "peerDependencies", meaning: "Dependensi yang harus disediakan oleh proyek pemakai library (misal React) agar tidak ada 2 salinan React." },
      { term: "Tree-Shaking", meaning: "Proses bundler membuang kode/komponen yang tidak pernah di-import dari hasil build akhir." },
      { term: "Declaration File (.d.ts)", meaning: "File definisi tipe TypeScript agar pengguna library tetap mendapat autocomplete penuh." },
    ],
    commonMistakes: [
      "Memasukkan `react` ke dalam hasil bundle library sehingga muncul error *Hooks can only be called inside of the body of a function component*.",
    ],
    codeExample: {
      filename: "package.json",
      language: "json",
      code: `{
  "name": "@acme/ui",
  "version": "1.0.0",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}`,
    },
    workbench: {
      mode: "code",
      title: "Audit Checklist Sebelum Publish Component Library",
      instructions:
        "Pelajari struktur `package.json` + barrel export `src/index.ts` yang sehat untuk library React 19.",
      starterCode: `// packages/ui/src/index.ts
export { Button, type ButtonProps } from "./components/Button";
export { Input, type InputProps } from "./components/Input";
export { Badge, type BadgeProps } from "./components/Badge";
export { cn } from "./utils/cn";`,
      solutionCode: `// Selalu ekspor tipe Props bersamaan dengan komponen agar konsumen TypeScript mudah mengekstensi komponen`,
    },
    officialDocs: [
      { label: "Vite Library Mode Guide", url: "https://vite.dev/guide/build.html#library-mode" },
    ],
  },

  {
    chapterNumber: 21,
    slug: "21-react-monorepos",
    moduleId: "mod-5-design-sys",
    title: "React Monorepos",
    indonesianSubtitle: "Workspaces, Turborepo, Shared UI Package & Shared TypeScript/ESLint Config",
    startLabel: "42:11:32",
    endLabel: "42:25:30",
    startSeconds: 151892,
    endSeconds: 152730,
    durationLabel: "14 mnt",
    estimatedMinutes: 14,
    studySessions: "1 sesi cepat (15 mnt)",
    difficulty: "Advanced",
    learningGoal:
      "Memahami konsep Monorepo (`apps/` + `packages/`), cara kerja workspaces (pnpm/npm) dan Turborepo untuk berbagi kode UI & tipe data antar banyak aplikasi.",
    intuition:
      "Kalau kamu punya Web App, Admin Dashboard, dan Docs dalam 3 repo terpisah, setiap kali ganti 1 warna tombol kamu harus publish ke npm, naikkan versi, lalu `npm update` di 3 tempat. Di **Monorepo**, semuanya tinggal di satu atap: ubah komponen di `packages/ui`, langsung terasa live di `apps/web` dan `apps/admin` detik itu juga!",
    keyPoints: [
      "Pahami struktur standar Monorepo: `apps/` (proyek yang di-deploy: `web`, `admin`, `docs`) dan `packages/` (kode bersama: `ui`, `tsconfig`, `utils`).",
      "Gunakan **Turborepo** untuk menjalankan `build`, `lint`, dan `test` paralel dengan caching cerdas (hanya membangun ulang paket yang berubah).",
      "Gunakan pnpm workspaces (`pnpm-workspace.yaml`) untuk instalasi super cepat dan hemat disk.",
    ],
    relevance2026:
      "Standar industri startup & perusahaan tech 2026 — sangat banyak tim Fullstack JS/TS menaruh Frontend, Backend, Shared Types, dan UI Library di satu Monorepo Turborepo.",
    miniGlossary: [
      { term: "Monorepo", meaning: "Satu repositori Git yang menampung beberapa aplikasi dan library terkait yang saling berbagi kode." },
      { term: "Workspace Protocol", meaning: "Sintaks seperti `@acme/ui: workspace:*` untuk menautkan paket lokal di dalam monorepo tanpa upload ke npm." },
      { term: "Build Caching", meaning: "Fitur Turborepo menyimpan hasil build/test paket yang tidak berubah sehingga eksekusi ulang selesai dalam milidetik." },
    ],
    commonMistakes: [
      "Membuat Monorepo terlalu cepat untuk proyek solo yang cuma punya 1 app sederhana—pakai saat kamu benar-benar punya 2+ app atau shared packages.",
    ],
    codeExample: {
      filename: "turbo.json",
      language: "json",
      code: `{
  "$schema": "https://turborepo.com/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "typecheck": { "dependsOn": ["^build"] },
    "dev": { "cache": false, "persistent": true }
  }
}`,
    },
    workbench: {
      mode: "js",
      title: "Visualisasi Graf Dependensi Build Monorepo",
      instructions:
        "Jalankan skrip topological sort sederhana berikut untuk memahami bagaimana Turborepo menentukan urutan build `packages` sebelum `apps`.",
      starterCode: `const graph = {
  "apps/web": ["packages/ui", "packages/utils"],
  "apps/admin": ["packages/ui"],
  "packages/ui": ["packages/tokens", "packages/utils"],
  "packages/utils": [],
  "packages/tokens": [],
};

const order = [];
const visited = new Set();
function visit(node) {
  if (visited.has(node)) return;
  visited.add(node);
  for (const dep of graph[node]) visit(dep);
  order.push(node);
}
Object.keys(graph).forEach(visit);
console.log("Urutan build otomatis:", order.join(" -> "));`,
      solutionCode: `// Turborepo menjalankan node yang tidak saling bergantung secara paralel!`,
      expectedChecks: ["packages/tokens", "apps/web"],
    },
    officialDocs: [
      { label: "Turborepo Official Docs", url: "https://turborepo.com/docs" },
    ],
  },

  {
    chapterNumber: 22,
    slug: "22-complete-design-system-company",
    moduleId: "mod-5-design-sys",
    title: "Building Complete Design System For Company",
    indonesianSubtitle: "Integrasi End-to-End: Monorepo + Design Tokens + Component Library + Storybook Docs",
    startLabel: "42:25:30",
    endLabel: "43:22:40",
    startSeconds: 152730,
    endSeconds: 156160,
    durationLabel: "57 mnt",
    estimatedMinutes: 57,
    studySessions: "1 sesi fokus (1 jam)",
    difficulty: "Advanced",
    learningGoal:
      "Menggabungkan seluruh pengetahuan Modul 5 (Tokens + CVA + Component Library + Storybook + Monorepo) menjadi cetak biru Design System skala perusahaan yang siap dipakai tim.",
    intuition:
      "Bab ini adalah puncak dari Modul 5—ibarat menghubungkan semua gerbong kereta: token desain dikompilasi ke CSS variables, dipakai oleh `packages/ui`, didokumentasikan otomatis di `apps/storybook`, dan langsung dikonsumsi oleh aplikasi produk di `apps/web`.",
    keyPoints: [
      "Susun alur kerja kontribusi komponen: Spec Figma → Tokens → Implementasi Aksesibel → Story CSF 3 → Unit Test → Release Versioning.",
      "Terapkan Semantic Versioning (`MAJOR.MINOR.PATCH`) + Changesets agar tim produk tahu jika ada *breaking change*.",
      "Jadikan Design System ini salah satu showcase unggulan di portofolio GitHub kamu—jarang sekali kandidat Junior/Mid yang bisa menunjukkan arsitektur Monorepo + Storybook + Design Tokens utuh!",
    ],
    relevance2026:
      "Nilai jual portofolio sangat tinggi di 2026 — membuktikan kamu mengerti *engineering skala tim*, bukan cuma bikin satu halaman landing page.",
    miniGlossary: [
      { term: "Changesets", meaning: "Tooling standar monorepo untuk mencatat changelog dan menaikkan versi paket secara otomatis." },
      { term: "Breaking Change", meaning: "Perubahan API komponen (misal hapus prop lama) yang mewajibkan kenaikan versi MAJOR." },
      { term: "Design Handoff", meaning: "Proses sinkronisasi spesifikasi token, state hover/focus/error, dan responsif antara UI/UX Designer dan Engineer." },
    ],
    commonMistakes: [
      "Mengubah perilaku komponen shared di monorepo secara diam-diam tanpa mengecek dampak ke semua aplikasi konsumen.",
    ],
    codeExample: {
      filename: "monorepo-tree.txt",
      language: "text",
      code: `company-design-system/
├── apps/
│   ├── web/              # Aplikasi produk utama
│   └── storybook/        # Portal dokumentasi interaktif tim
├── packages/
│   ├── tokens/           # Color, spacing, typography JSON -> CSS vars
│   ├── ui/               # Komponen React 19 + CVA + Radix + Vitest
│   └── typescript-config/# Konfigurasi tsconfig strict bersama
├── turbo.json
└── pnpm-workspace.yaml`,
    },
    workbench: {
      mode: "js",
      title: "Simulator Semantic Versioning (SemVer) Design System",
      instructions:
        "Uji logika kenaikan versi paket (`major`, `minor`, `patch`) sesuai aturan SemVer yang dipakai saat merilis pembaruan Design System.",
      starterCode: `function bumpVersion(current, changeType) {
  let [major, minor, patch] = current.split(".").map(Number);
  if (changeType === "breaking") return \`\${major + 1}.0.0\`;
  if (changeType === "feature") return \`\${major}.\${minor + 1}.0\`;
  return \`\${major}.\${minor}.\${patch + 1}\`;
}

console.log("Fix bug warna (patch):", bumpVersion("1.4.2", "fix"));
console.log("Tambah komponen Toast (minor):", bumpVersion("1.4.2", "feature"));
console.log("Ubah API prop Button (major):", bumpVersion("1.4.2", "breaking"));`,
      solutionCode: `// SemVer melindungi aplikasi tim lain agar update otomatis tidak merusak UI produksi`,
      expectedChecks: ["1.4.3", "1.5.0", "2.0.0"],
    },
    officialDocs: [
      { label: "Semantic Versioning 2.0.0", url: "https://semver.org/" },
    ],
  },

  // =========================================================================
  // MODUL 06 — FULLSTACK CAPSTONE PROJECT & OUTRO
  // =========================================================================
  {
    chapterNumber: 23,
    slug: "23-fullstack-project",
    moduleId: "mod-6-capstone",
    title: "FullStack Project",
    indonesianSubtitle: "Proyek Capstone FullStack 7+ Jam: Frontend React 19 + TypeScript + Backend API + Database",
    startLabel: "43:22:40",
    endLabel: "50:31:53",
    startSeconds: 156160,
    endSeconds: 181913,
    durationLabel: "7j 09m",
    estimatedMinutes: 429,
    studySessions: "4–5 sesi × 1,5–2 jam (1 fitur per sesi)",
    difficulty: "Advanced",
    learningGoal:
      "Membangun aplikasi FullStack lengkap dari awal sampai selesai (7+ jam) dengan menyatukan seluruh materi React 19, TypeScript, State/Query, Autentikasi, API Backend, dan Database.",
    intuition:
      "Inilah ujian bos terakhir sepanjang 7 jam! Jangan ditonton sekaligus—pecah jadi 5 sesi terstruktur: (1) Setup Arsitektur & Database, (2) Auth & Backend API, (3) Layout & UI Komponen, (4) Integrasi Frontend–API & State, (5) Polishing, Testing & Deploy Live. Gunakan tombol sub-lompat `+1 jam` / `Menit Terakhir Saya` di bawah video!",
    keyPoints: [
      "Pecah pengerjaan 7 jam jadi 5 milestone kecil dan commit ke Git setiap selesai 1 milestone (jangan 1 commit raksasa di akhir).",
      "Setelah selesai mengikuti video, **tambahkan minimal 2 fitur orisinal buatanmu sendiri** (misal pencarian/filter lanjutan, dark mode, atau export data) agar portofoliomu tidak identik dengan ribuan penonton lain.",
      "Audit keamanan sebelum deploy: `.env` masuk `.gitignore`, validasi input di backend, password di-hash, dan CORS diset ketat.",
      "Deploy online (misal Vercel untuk frontend + Render/Railway/VPS untuk backend/DB) supaya recruiter bisa langsung klik & mencoba!",
    ],
    relevance2026:
      "Capstone 7 jam ini adalah proyek portofolio pamungkas—pastikan kamu juga menulis README.md profesional (arsitektur, screenshot, cara jalan lokal, dan akun demo).",
    miniGlossary: [
      { term: "End-to-End Flow", meaning: "Alur utuh dari klik user di browser → HTTP request → validasi & query database → respons JSON → pembaruan UI." },
      { term: "Environment Variables", meaning: "Konfigurasi rahasia (URL database, JWT secret, API key) yang disimpan di `.env` dan tidak pernah di-commit ke Git." },
      { term: "Live Deployment", meaning: "Menjalankan aplikasi di server publik ber-HTTPS agar bisa diakses langsung lewat URL." },
    ],
    commonMistakes: [
      "Mengetik 7 jam mentah tanpa memahami alur request-response sehingga gagap saat ditanya recruiter di interview.",
      "Menyimpan `.env` berisi credential database ke repo GitHub Public.",
    ],
    codeExample: {
      filename: "capstone-checklist.md",
      language: "markdown",
      code: `## Checklist 5 Sesi Capstone (7 Jam)
- [ ] Sesi 1 (43:22 - 44:50): Setup proyek, schema DB & environment
- [ ] Sesi 2 (44:50 - 46:20): Auth, REST/API endpoints & validasi server
- [ ] Sesi 3 (46:20 - 47:50): Layout utama, routing & komponen UI
- [ ] Sesi 4 (47:50 - 49:20): Integrasi API, state management & error handling
- [ ] Sesi 5 (49:20 - 50:31): Polishing + 2 fitur kustom sendiri + Deploy Live`,
    },
    workbench: {
      mode: "sql",
      title: "SQL Capstone Sandbox: Query Dashboard Analitik FullStack",
      instructions:
        "Latih query backend dashboard (JOIN + GROUP BY + agregasi omzet) langsung di SQLite sandbox sebelum menyambungkannya ke API FullStack-mu!",
      starterCode: `SELECT
  s.name AS siswa,
  s.track_focus,
  COUNT(o.id) AS total_transaksi,
  COALESCE(SUM(CASE WHEN o.status = 'paid' THEN o.amount_idr ELSE 0 END), 0) AS total_bayar_idr
FROM students s
LEFT JOIN orders o ON o.student_id = s.id
GROUP BY s.id
ORDER BY total_bayar_idr DESC;`,
      solutionCode: `SELECT s.name, COUNT(o.id) AS total_transaksi, COALESCE(SUM(CASE WHEN o.status = 'paid' THEN o.amount_idr ELSE 0 END), 0) AS total_bayar_idr FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY total_bayar_idr DESC;`,
    },
    officialDocs: [
      { label: "Next.js Deployment Checklist", url: "https://nextjs.org/docs/app/guides/production-checklist" },
      { label: "OWASP API Security Top 10", url: "https://owasp.org/API-Security/" },
    ],
  },

  {
    chapterNumber: 24,
    slug: "24-outro",
    moduleId: "mod-6-capstone",
    title: "Outro",
    indonesianSubtitle: "Penutup 50+ Jam, Audit Portofolio & Langkah Lanjut Menuju Siap Kerja",
    startLabel: "50:31:53",
    endLabel: "50:33:15",
    startSeconds: 181913,
    endSeconds: 181995,
    durationLabel: "2 mnt",
    estimatedMinutes: 2,
    studySessions: "1 sesi selebrasi (5 mnt)",
    difficulty: "Beginner",
    learningGoal:
      "Mengkonsolidasikan seluruh hasil belajar 50+ jam menjadi portofolio siap lamar kerja dan menentukan langkah eksplorasi lanjutan (Next.js App Router, Backend Deep Dive & DevOps).",
    intuition:
      "Kalau kamu benar-benar sampai di menit 50:31:53 sambil mempraktikkan proyeknya, kamu baru saja menamatkan materi yang setara 1–2 semester kuliah frontend modern + design system. Langkah berikutnya bukan mencari video 50 jam lagi—melainkan **membangun 1 produk orisinal dari kertas kosong** dan melamar magang/kerja!",
    keyPoints: [
      "Pastikan minimal 3 hasil karyamu sudah live di GitHub + URL demo (Mini-Apps, Design System Storybook, dan FullStack Capstone).",
      "Tulis studi kasus singkat di tiap README: masalah yang diselesaikan, arsitektur tech stack, dan tantangan bug yang berhasil diatasi.",
      "Lanjutkan ke Track Backend/Database/DevOps di menu **Materi & Video** StackCraft (Express/Laravel, PostgreSQL Tuning, Docker, CI/CD, AWS) untuk melengkapi sisi Fullstack-mu.",
    ],
    relevance2026:
      "Siap bersaing di pasar kerja Frontend & Fullstack React 2026 — tinggal asah latihan DSA Easy–Medium dan mock interview teknis.",
    miniGlossary: [
      { term: "Case Study README", meaning: "Dokumentasi portofolio yang menjelaskan *kenapa* kamu memilih arsitektur tertentu, bukan cuma daftar library." },
      { term: "T-Shaped Engineer", meaning: "Engineer yang sangat kuat di satu spesialisasi (misal React/TypeScript) sekaligus paham luas backend, DB, dan DevOps." },
      { term: "Production Readiness", meaning: "Kesiapan aplikasi menghadapi dunia nyata: error handling, keamanan, performa, dan observabilitas." },
    ],
    commonMistakes: [
      "Setelah tamat 50 jam langsung masuk tutorial panjang berikutnya tanpa pernah membangun 1 proyek orisinal sendiri dari nol.",
    ],
    codeExample: {
      filename: "next-step-roadmap.ts",
      language: "typescript",
      code: `export const POST_GRADUATION_PLAN = [
  "1. Rapikan 3 repo portofolio + live demo URL",
  "2. Tambah 2 fitur orisinal di FullStack Capstone",
  "3. Lengkapi sisi Backend/SQL/Docker di StackCraft Materi & Video",
  "4. Mulai kirim lamaran Magang / Junior Fullstack tiap minggu",
];`,
    },
    workbench: {
      mode: "js",
      title: "Cek Kesiapan Portofolio Setelah Tamat 50+ Jam",
      instructions:
        "Ubah status `true`/`false` sesuai pencapaian nyatamu lalu jalankan untuk melihat skor kesiapan melamar kerja!",
      starterCode: `const checklist = {
  pahamReact19DanHooks: true,
  pahamTypeScriptStrict: true,
  punyaProyekTanStackDanState: true,
  punyaStorybookDesignSystem: false,
  fullstackCapstoneSudahDeployLive: false,
};

const total = Object.keys(checklist).length;
const done = Object.values(checklist).filter(Boolean).length;
const score = Math.round((done / total) * 100);

console.log("Skor kesiapan portofolio:", score + "% (" + done + "/" + total + ")");
console.log(score >= 80 ? "GAS! Sudah sangat layak mulai apply Magang/Junior!" : "Lengkapi proyek live & Storybook dulu biar peluang lolos makin tinggi!");`,
      solutionCode: `// Minimal 80% checklist terpenuhi + proyek bisa diklik live = senjata kuat di CV`,
      expectedChecks: ["Skor kesiapan portofolio:"],
    },
    officialDocs: [
      { label: "HuXn WebDev GitHub", url: "https://github.com/huxn-webdev" },
      { label: "roadmap.sh Full Stack", url: "https://roadmap.sh/full-stack" },
    ],
  },
];

export function formatSecondsToTimestamp(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (h > 0) return `${h}:${pad(m)}:${pad(s)}`;
  return `${pad(m)}:${pad(s)}`;
}

export function parseTimestampToSeconds(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const parts = trimmed.split(":").map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 1) return parts[0];
  return null;
}
