export type ServiceBlock = {
  name: string;
  short: string;
  description: string;
  benefits: { title: string; description: string }[];
  deliverables: { item: string }[];
  faqs: { question: string; answer: string }[];
  examples: string[];
};

export type ServiceEntry = {
  slug: string;
  id: ServiceBlock;
  en: ServiceBlock;
};

export const services: ServiceEntry[] = [
  {
    slug: "website-company-profile",
    id: {
      name: "Website Company Profile",
      short: "Website profesional untuk menampilkan profil bisnis, layanan, dan informasi perusahaan.",
      description:
        "Website company profile adalah fondasi digital bisnis Anda: menampilkan siapa Anda, apa yang ditawarkan, dan bagaimana pelanggan dapat menghubungi Anda dengan profesional.\n\nCLA Web Developer membantu UMKM, startup, dan perusahaan menyiapkan website yang rapi, mudah di-navigasi, dan siap ditemukan di Google. Struktur halaman disesuaikan dengan jenis usaha—mulai dari profil singkat hingga portofolio layanan dan formulir kontak.\n\nProses kerja transparan: diskusi kebutuhan, struktur konten, desain antarmuka, pengembangan, hingga handover beserta panduan penggunaan dasar. Anda berkomunikasi langsung dengan developer, tanpa birokrasi agency yang berlebihan.",
      benefits: [
        { title: "Kesan profesional", description: "Tampilan modern membangun kepercayaan calon klien sejak kunjungan pertama." },
        { title: "Informasi terstruktur", description: "Layanan, tim, dan kontak tersusun jelas sehingga pengunjung cepat menemukan yang dicari." },
        { title: "Siap SEO dasar", description: "Struktur halaman dan meta yang mendukung visibilitas di mesin pencari." },
        { title: "Mudah dikembangkan", description: "Fondasi yang bisa ditambah blog, landing page, atau integrasi di kemudian hari." },
      ],
      deliverables: [
        { item: "Halaman utama, tentang, layanan/produk, dan kontak" },
        { item: "Desain responsif (mobile & desktop)" },
        { item: "Formulir kontak atau integrasi WhatsApp" },
        { item: "Optimasi kecepatan & gambar dasar" },
        { item: "Panduan singkat pengelolaan konten (jika CMS disertakan)" },
      ],
      faqs: [
        {
          question: "Berapa lama pengerjaan website company profile?",
          answer:
            "Umumnya 2–4 minggu tergantung jumlah halaman, kesiapan materi, dan kompleksitas desain. Timeline pasti disepakati setelah diskusi awal.",
        },
        {
          question: "Apakah saya harus menyiapkan teks dan foto sendiri?",
          answer:
            "Idealnya ya—Anda paling mengenal bisnis. Jika belum ada, bisa dibantu dengan struktur placeholder dan saran konten agar halaman tetap terisi rapi.",
        },
        {
          question: "Bisakah website ditambah fitur nanti?",
          answer: "Ya. Company profile sering menjadi langkah pertama sebelum blog, multi-bahasa, atau integrasi sistem lain.",
        },
      ],
      examples: ["UMKM & toko lokal", "Konsultan & jasa profesional", "Perusahaan manufaktur ringan", "Yayasan & organisasi"],
    },
    en: {
      name: "Company Profile Website",
      short: "A professional site to showcase your business, services, and company information.",
      description:
        "A company profile website is the digital foundation of your business: it shows who you are, what you offer, and how customers can reach you—professionally.\n\nCLA Web Developer helps SMEs, startups, and companies launch a clear, easy-to-navigate site that is ready for Google. Page structure fits your industry—from a concise profile to service portfolios and contact forms.\n\nThe process is transparent: requirements discussion, content structure, UI design, development, and handover with basic usage guidance. You communicate directly with the developer, without heavy agency overhead.",
      benefits: [
        { title: "Professional first impression", description: "A modern look builds trust from the first visit." },
        { title: "Structured information", description: "Services, team, and contact details are easy to find." },
        { title: "SEO-ready basics", description: "Page structure and meta tags that support search visibility." },
        { title: "Room to grow", description: "A foundation you can extend with blog, landing pages, or integrations later." },
      ],
      deliverables: [
        { item: "Home, about, services/products, and contact pages" },
        { item: "Responsive design (mobile & desktop)" },
        { item: "Contact form or WhatsApp integration" },
        { item: "Baseline speed and image optimization" },
        { item: "Short content management guide (when a CMS is included)" },
      ],
      faqs: [
        {
          question: "How long does a company profile website take?",
          answer:
            "Usually 2–4 weeks depending on page count, content readiness, and design complexity. A firm timeline is agreed after the initial call.",
        },
        {
          question: "Do I need to supply copy and photos?",
          answer:
            "Ideally yes—you know your business best. If not ready yet, we can use placeholders and content suggestions so pages still look complete.",
        },
        {
          question: "Can we add features later?",
          answer: "Yes. A company profile is often step one before a blog, multiple languages, or other integrations.",
        },
      ],
      examples: ["Local SMEs & shops", "Consultants & professionals", "Light manufacturing", "Foundations & nonprofits"],
    },
  },
  {
    slug: "landing-page",
    id: {
      name: "Landing Page",
      short: "Halaman khusus untuk promosi produk, kampanye, atau meningkatkan konversi.",
      description:
        "Landing page dirancang untuk satu tujuan utama: mengubah pengunjung menjadi prospek atau pelanggan. Cocok untuk peluncuran produk, kampanye iklan, event, atau penawaran terbatas.\n\nFokus pada copy yang jelas, hierarki visual yang kuat, dan ajakan bertindak (CTA) yang terlihat. Setiap section memandu pengunjung dari masalah → solusi → bukti → langkah berikutnya.\n\nCLA Web Developer membangun landing page yang ringan, cepat dimuat, dan mudah diuji (A/B headline atau CTA) jika Anda menjalankan iklan berbayar.",
      benefits: [
        { title: "Konversi lebih tinggi", description: "Tanpa distraksi menu penuh—pengunjung difokuskan pada satu penawaran." },
        { title: "Cocok untuk iklan", description: "URL khusus kampanye, tracking sederhana, dan performa load yang mendukung bounce rate rendah." },
        { title: "Pesan yang tajam", description: "Layout mendukung headline kuat, benefit bullet, dan social proof." },
        { title: "Deploy cepat", description: "Scope terbatas sehingga iterasi dan go-live bisa lebih singkat daripada website penuh." },
      ],
      deliverables: [
        { item: "Satu halaman panjang atau beberapa varian section" },
        { item: "Desain responsif & CTA menonjol" },
        { item: "Form lead / tombol WhatsApp / link eksternal" },
        { item: "Integrasi pixel atau analytics dasar (jika diperlukan)" },
        { item: "Optimasi kecepatan untuk traffic beriklan" },
      ],
      faqs: [
        {
          question: "Apa bedanya landing page dengan website biasa?",
          answer:
            "Landing page biasanya satu alur cerita tanpa navigasi kompleks, dibuat untuk kampanye spesifik. Website penuh punya banyak halaman dan tujuan informasi jangka panjang.",
        },
        {
          question: "Bisakah saya punya beberapa landing page?",
          answer: "Ya—misalnya per produk, per wilayah, atau per sumber iklan, masing-masing dengan URL sendiri.",
        },
        {
          question: "Apakah konten copywriting disertakan?",
          answer: "Struktur dan saran teks disediakan; Anda bisa menyuplai copy final atau kita rapikan bersama dari draft Anda.",
        },
      ],
      examples: ["Peluncuran produk baru", "Webinar & event", "Promo musiman", "Lead generation B2B"],
    },
    en: {
      name: "Landing Page",
      short: "A focused page for product launches, campaigns, or higher conversion.",
      description:
        "A landing page is built for one main goal: turning visitors into leads or customers. Ideal for product launches, ad campaigns, events, or limited offers.\n\nThe focus is clear copy, strong visual hierarchy, and visible calls to action (CTAs). Each section guides visitors from problem → solution → proof → next step.\n\nCLA Web Developer builds lightweight pages that load fast and are easy to test (e.g. headline or CTA variants) when you run paid ads.",
      benefits: [
        { title: "Higher conversion focus", description: "No full-site menu noise—visitors stay on one offer." },
        { title: "Ad-friendly", description: "Campaign URLs, simple tracking, and load performance that supports lower bounce rates." },
        { title: "Sharp messaging", description: "Layouts that support strong headlines, benefit bullets, and social proof." },
        { title: "Faster go-live", description: "Limited scope means quicker iteration and launch than a full website." },
      ],
      deliverables: [
        { item: "One long page or modular section variants" },
        { item: "Responsive design & prominent CTAs" },
        { item: "Lead form / WhatsApp button / external links" },
        { item: "Basic pixel or analytics hooks (if needed)" },
        { item: "Speed optimization for paid traffic" },
      ],
      faqs: [
        {
          question: "How is a landing page different from a regular website?",
          answer:
            "A landing page is usually one story flow without complex navigation, built for a specific campaign. A full site has many pages and long-term information goals.",
        },
        {
          question: "Can I have multiple landing pages?",
          answer: "Yes—per product, region, or ad source, each with its own URL.",
        },
        {
          question: "Is copywriting included?",
          answer: "Structure and draft suggestions are included; you can supply final copy or we polish your draft together.",
        },
      ],
      examples: ["New product launch", "Webinars & events", "Seasonal promos", "B2B lead generation"],
    },
  },
  {
    slug: "custom-web-application",
    id: {
      name: "Custom Web Application",
      short: "Aplikasi berbasis web sesuai kebutuhan operasional dan proses bisnis.",
      description:
        "Ketika kebutuhan bisnis melampaui website statis, custom web application memungkinkan alur kerja digital: login pengguna, dashboard, laporan, integrasi API, dan otomatisasi proses internal.\n\nCLA Web Developer membangun aplikasi berbasis web dengan stack modern (misalnya Laravel, PHP, JavaScript) yang dapat disesuaikan dengan skala tim Anda—dari MVP internal hingga sistem yang dipakai ratusan pengguna.\n\nSetiap proyek diawali discovery: pemetaan proses, peran pengguna, data yang dikelola, dan batasan keamanan. Dokumentasi dan iterasi bertahap menjaga proyek tetap terkendali.",
      benefits: [
        { title: "Sesuai proses Anda", description: "Tidak terikat template generic—alur kerja mengikuti operasional bisnis." },
        { title: "Skalabel bertahap", description: "Mulai dari modul inti, tambah fitur seiring kebutuhan tumbuh." },
        { title: "Integrasi", description: "Koneksi ke payment gateway, WhatsApp, spreadsheet, atau API pihak ketiga bila diperlukan." },
        { title: "Keamanan dasar", description: "Autentikasi, hak akses per peran, dan praktik pengembangan yang aman untuk data sensitif." },
      ],
      deliverables: [
        { item: "Analisis kebutuhan & spesifikasi fitur" },
        { item: "Desain UI untuk alur utama (wireframe / mockup ringkas)" },
        { item: "Pengembangan backend & frontend sesuai scope" },
        { item: "Panel admin atau dashboard pengguna" },
        { item: "Deployment awal & dokumentasi teknis ringkas" },
      ],
      faqs: [
        {
          question: "Contoh aplikasi apa yang bisa dibuat?",
          answer: "Antara lain: sistem inventory, absensi/HR ringkas, dashboard monitoring, portal klien, atau internal tool perusahaan.",
        },
        {
          question: "Apakah source code menjadi milik klien?",
          answer: "Biasanya ya, setelah kesepakatan pembayaran dan lisensi di kontrak. Detail disepakati per proyek.",
        },
        {
          question: "Berapa lama proyek custom app?",
          answer: "MVP sederhana bisa beberapa minggu; sistem besar bisa berminggu–bulan. Estimasi diberikan setelah discovery.",
        },
      ],
      examples: ["Sistem inventory", "HRIS ringkas", "Dashboard monitoring", "Portal internal perusahaan"],
    },
    en: {
      name: "Custom Web Application",
      short: "Web apps tailored to your operations and business processes.",
      description:
        "When your needs go beyond a static site, a custom web application supports digital workflows: user login, dashboards, reports, API integrations, and internal automation.\n\nCLA Web Developer builds web apps with a modern stack (e.g. Laravel, PHP, JavaScript) sized for your team—from an internal MVP to systems used by hundreds of users.\n\nEvery project starts with discovery: process mapping, user roles, data models, and security boundaries. Documentation and phased iterations keep the project under control.",
      benefits: [
        { title: "Fits your process", description: "Workflows follow your operations—not generic templates." },
        { title: "Phased scalability", description: "Start with core modules and add features as you grow." },
        { title: "Integrations", description: "Payment gateways, WhatsApp, spreadsheets, or third-party APIs when needed." },
        { title: "Security basics", description: "Authentication, role-based access, and safe practices for sensitive data." },
      ],
      deliverables: [
        { item: "Requirements analysis & feature specification" },
        { item: "UI design for main flows (wireframes / light mockups)" },
        { item: "Backend & frontend development per scope" },
        { item: "Admin panel or user dashboard" },
        { item: "Initial deployment & concise technical notes" },
      ],
      faqs: [
        {
          question: "What kinds of apps can you build?",
          answer: "Examples: inventory systems, lightweight HR/attendance, monitoring dashboards, client portals, or internal company tools.",
        },
        {
          question: "Who owns the source code?",
          answer: "Usually the client after payment and license terms in the contract—confirmed per project.",
        },
        {
          question: "How long does a custom app take?",
          answer: "A simple MVP may take weeks; larger systems can span months. Estimates come after discovery.",
        },
      ],
      examples: ["Inventory systems", "Lightweight HRIS", "Monitoring dashboards", "Internal company portals"],
    },
  },
  {
    slug: "website-maintenance",
    id: {
      name: "Website Maintenance",
      short: "Pemeliharaan website, perbaikan bug, pembaruan fitur, dan optimasi performa.",
      description:
        "Website yang sudah berjalan tetap membutuhkan perawatan: pembaruan keamanan, perbaikan bug, penyesuaian konten, dan peningkatan performa agar tidak menurun seiring waktu.\n\nLayanan maintenance CLA Web Developer membantu Anda menjaga website tetap online, aman, dan relevan—baik untuk website yang saya bangun sendiri maupun proyek dari developer lain (setelah review teknis singkat).\n\nAnda bisa memilih dukungan ad-hoc per tiket atau paket bulanan dengan jam respons yang disepakati.",
      benefits: [
        { title: "Ketentuan terjaga", description: "Backup, update, dan pengecekan rutin mengurangi risiko downtime." },
        { title: "Perbaikan cepat", description: "Bug tampilan, form error, atau link rusak ditangani tanpa mengganggu operasional lama." },
        { title: "Evolusi kecil", description: "Penambahan section, banner promo, atau integrasi ringan tanpa memulai proyek besar." },
        { title: "Performa terpantau", description: "Optimasi gambar, cache, dan query dasar agar halaman tetap cepat." },
      ],
      deliverables: [
        { item: "Audit awal kondisi website (jika belum pernah dikerjakan CLA)" },
        { item: "Backup berkala atau panduan backup" },
        { item: "Update dependensi / patch keamanan sesuai stack" },
        { item: "Perbaikan bug & penyesuaian konten kecil" },
        { item: "Laporan singkat aktivitas (untuk paket bulanan)" },
      ],
      faqs: [
        {
          question: "Apakah maintenance hanya untuk website buatan CLA?",
          answer: "Tidak harus. Website dari pihak lain bisa dilayani setelah review stack, akses, dan risiko teknis.",
        },
        {
          question: "Apa yang tidak termasuk maintenance?",
          answer: "Fitur besar baru, redesign total, atau migrasi platform biasanya di luar paket maintenance dan dihitung sebagai proyek terpisah.",
        },
        {
          question: "Berapa respons time-nya?",
          answer: "Tergantung paket—dari 1–3 hari kerja untuk non-kritis hingga prioritas same-day untuk klien enterprise (jika disepakati).",
        },
      ],
      examples: ["Update plugin & dependensi", "Perbaikan form kontak", "Optimasi kecepatan", "Penambahan banner promo"],
    },
    en: {
      name: "Website Maintenance",
      short: "Ongoing care: fixes, updates, small changes, and performance tuning.",
      description:
        "Live websites still need care: security updates, bug fixes, content tweaks, and performance so quality does not slip over time.\n\nCLA Web Developer maintenance keeps your site online, secure, and relevant—for sites I built or others’ projects (after a short technical review).\n\nChoose ad-hoc support per ticket or a monthly plan with agreed response times.",
      benefits: [
        { title: "Stability", description: "Backups, updates, and checks reduce downtime risk." },
        { title: "Quick fixes", description: "Layout bugs, form errors, or broken links handled promptly." },
        { title: "Small evolutions", description: "New sections, promo banners, or light integrations without a full rebuild." },
        { title: "Performance watch", description: "Image, cache, and query tuning so pages stay fast." },
      ],
      deliverables: [
        { item: "Initial site audit (if CLA did not build it)" },
        { item: "Regular backups or backup guidance" },
        { item: "Dependency / security patches for your stack" },
        { item: "Bug fixes & small content updates" },
        { item: "Short activity report (monthly plans)" },
      ],
      faqs: [
        {
          question: "Is maintenance only for CLA-built sites?",
          answer: "No. Other developers’ sites can be supported after reviewing stack, access, and technical risk.",
        },
        {
          question: "What is not included?",
          answer: "Major new features, full redesigns, or platform migrations are usually separate projects.",
        },
        {
          question: "What is the response time?",
          answer: "Depends on the plan—from 1–3 business days for non-critical items to prioritized same-day when agreed.",
        },
      ],
      examples: ["Plugin & dependency updates", "Contact form fixes", "Speed optimization", "Promo banner updates"],
    },
  },
];