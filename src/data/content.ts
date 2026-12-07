import type { Locale } from "@/lib/locale";

export type Localized<T> = Record<Locale, T>;

export const siteContact = {
  brandName: "CLA Web Developer",
  email: "hello@clawebdeveloper.test",
  whatsapp: "6281234567890",
  whatsappPrefill:
    "Halo CLA Web Developer, saya ingin berkonsultasi mengenai pembuatan website atau aplikasi.",
  instagram: "https://instagram.com/",
  footerDescription: {
    id: "Freelance web developer independen — website modern, performa optimal, dan komunikasi langsung untuk bisnis Anda.",
    en: "Independent freelance web developer — modern websites, solid performance, and direct communication for your business.",
  },
};

export const nav = {
  id: [
    { href: "/", label: "Beranda" },
    { href: "/tentang", label: "Tentang" },
    { href: "/layanan", label: "Layanan" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/proses-kerja", label: "Proses Kerja" },
    { href: "/kontak", label: "Kontak" },
  ],
  en: [
    { href: "/", label: "Home" },
    { href: "/tentang", label: "About" },
    { href: "/layanan", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/proses-kerja", label: "Process" },
    { href: "/kontak", label: "Contact" },
  ],
};

export const home = {
  id: {
    heroTitle: "Solusi Website & Aplikasi Web",
    heroGradient: "Profesional untuk Pertumbuhan Bisnis Anda",
    heroSubtitle:
      "Saya membantu bisnis, UMKM, dan profesional memiliki kehadiran digital yang cepat, responsif, dan disesuaikan dengan kebutuhan.",
    ctaPrimary: "Konsultasi Gratis",
    ctaSecondary: "Lihat Portfolio",
    servicesTitle: "Layanan",
    servicesHighlight: "Pengembangan Web",
    servicesSuffix: "Profesional",
    servicesSubtitle: "Solusi website yang disesuaikan dengan kebutuhan bisnis Anda.",
    portfolioTitle: "Project Unggulan",
    portfolioSubtitle: "Cuplikan hasil kerja untuk berbagai jenis bisnis.",
    portfolioAll: "Lihat Semua Project",
    processTitle: "Proses Kerja",
    processDetail: "Detail proses",
    whyTitle: "Kenapa Memilih CLA",
    whySubtitle: "Kolaborasi langsung, desain modern, dan solusi yang disesuaikan.",
    testimonialsTitle: "Apa Kata Klien",
    techTitle: "Teknologi",
  },
  en: {
    heroTitle: "Website & Web Application Solutions",
    heroGradient: "Built for Professional Business Growth",
    heroSubtitle:
      "I help businesses and professionals launch fast, responsive digital experiences tailored to their goals.",
    ctaPrimary: "Free Consultation",
    ctaSecondary: "View Portfolio",
    servicesTitle: "Professional",
    servicesHighlight: "Web Development",
    servicesSuffix: "Services",
    servicesSubtitle: "Digital solutions shaped around your business needs.",
    portfolioTitle: "Featured Projects",
    portfolioSubtitle: "Selected work across different industries.",
    portfolioAll: "View All Projects",
    processTitle: "Work Process",
    processDetail: "Process details",
    whyTitle: "Why Choose CLA",
    whySubtitle: "Direct collaboration, modern design, and tailored solutions.",
    testimonialsTitle: "Client Words",
    techTitle: "Technologies",
  },
};

export const services = [
  {
    slug: "website-company-profile",
    id: {
      name: "Website Company Profile",
      short: "Website profesional untuk menampilkan profil bisnis, layanan, dan informasi perusahaan.",
    },
    en: {
      name: "Company Profile Website",
      short: "A professional site for your business profile, services, and company information.",
    },
  },
  {
    slug: "landing-page",
    id: {
      name: "Landing Page",
      short: "Halaman khusus untuk promosi produk, kampanye, atau meningkatkan konversi.",
    },
    en: {
      name: "Landing Page",
      short: "Focused pages for campaigns, product launches, and higher conversions.",
    },
  },
  {
    slug: "custom-web-application",
    id: {
      name: "Custom Web Application",
      short: "Aplikasi berbasis web sesuai kebutuhan operasional dan proses bisnis.",
    },
    en: {
      name: "Custom Web Application",
      short: "Web applications aligned with your operations and business workflows.",
    },
  },
  {
    slug: "website-maintenance",
    id: {
      name: "Website Maintenance",
      short: "Pemeliharaan website, perbaikan bug, pembaruan fitur, dan optimasi performa.",
    },
    en: {
      name: "Website Maintenance",
      short: "Ongoing care, bug fixes, feature updates, and performance tuning.",
    },
  },
];

export const projects = [
  {
    slug: "antrans-website-logistik",
    featured: true,
    isSample: false,
    demoUrl: "https://antrans.id",
    year: "2025",
    thumb: "/images/cla/projects/antrans-header.png",
    category: { id: "Website Company Profile", en: "Company Profile Website" },
    gallery: [
      { src: "/images/cla/projects/antrans-header.png", alt: "ANTRANS header" },
      { src: "/images/cla/projects/antrans-cek-tarif.png", alt: "Cek tarif" },
      { src: "/images/cla/projects/antrans-cust.png", alt: "Klien & partner" },
    ],
    id: {
      title: "ANTRANS — Website Logistik PT. Berkah Andalan Trans",
      short:
        "Website company profile bilingual (ID/EN) untuk perusahaan logistik nasional: layanan multimodal, cek tarif, berita, galeri, dan panel admin konten.",
      overview:
        "ANTRANS membutuhkan kehadiran digital profesional untuk layanan logistik darat, laut, dan udara serta memudahkan calon klien menghubungi tim dan mengecek tarif.",
    },
    en: {
      title: "ANTRANS — Logistics Website",
      short:
        "Bilingual company profile for a national logistics brand: multimodal services, rate checks, news, gallery, and content admin.",
      overview:
        "ANTRANS needed a professional digital presence for multimodal logistics and easier rate inquiries for business visitors.",
    },
  },
  {
    slug: "contoh-company-profile-demo",
    featured: false,
    isSample: true,
    demoUrl: null,
    year: "2025",
    thumb: "/images/cla/contact-illustration.webp",
    category: { id: "Contoh Project (Demo)", en: "Sample Project (Demo)" },
    gallery: [],
    id: {
      title: "[DEMO] Company Profile Modern",
      short: "Contoh tampilan company profile — bukan project klien aktual.",
      overview: "Layout demo untuk mengilustrasikan gaya desain company profile.",
    },
    en: {
      title: "[DEMO] Modern Company Profile",
      short: "Sample company profile layout—not an active client project.",
      overview: "Demo layout illustrating a modern company profile style.",
    },
  },
];

export const processSteps = {
  id: [
    { n: 1, title: "Konsultasi", desc: "Memahami kebutuhan, tujuan bisnis, dan ruang lingkup proyek." },
    { n: 2, title: "Perencanaan & Desain", desc: "Menyusun struktur fitur, alur pengguna, dan rancangan tampilan." },
    { n: 3, title: "Development", desc: "Mengembangkan website atau aplikasi sesuai rancangan." },
    { n: 4, title: "Testing & Launching", desc: "Pengujian, perbaikan, dan deployment agar siap digunakan." },
  ],
  en: [
    { n: 1, title: "Consultation", desc: "Understanding goals, scope, and business requirements." },
    { n: 2, title: "Planning & Design", desc: "Information architecture, UX flow, and visual direction." },
    { n: 3, title: "Development", desc: "Building the website or application to spec." },
    { n: 4, title: "Testing & Launch", desc: "QA, fixes, and go-live support." },
  ],
};

export const whyChoose = {
  id: [
    { title: "Solusi yang Disesuaikan", desc: "Fitur dan struktur website disesuaikan dengan kebutuhan bisnis Anda." },
    { title: "Desain Modern", desc: "Antarmuka bersih, profesional, dan selaras dengan identitas brand." },
    { title: "Performa Optimal", desc: "Fokus pada kecepatan, SEO dasar, dan pengalaman pengguna." },
    { title: "Komunikasi Langsung", desc: "Diskusi dan update proyek langsung dengan developer." },
  ],
  en: [
    { title: "Tailored Solutions", desc: "Structure and features shaped around your business needs." },
    { title: "Modern Design", desc: "Clean, professional interfaces aligned with your brand." },
    { title: "Solid Performance", desc: "Speed, baseline SEO, and thoughtful UX." },
    { title: "Direct Communication", desc: "Talk to the developer—no unnecessary middle layers." },
  ],
};

export const technologies = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "MySQL"];

export const testimonials = {
  id: [
    {
      quote:
        "Mas Adri enak diajak diskusi, sangat open minded dan selalu membantu kalau dari tim kita deadlock. Sukses terus untuk CLA Web Developer.",
      name: "Tim ANTRANS",
      role: "PT. Berkah Andalan Trans",
    },
  ],
  en: [
    {
      quote:
        "Adri is easy to work with—open-minded and always helps when our team gets stuck. Wishing CLA Web Developer continued success.",
      name: "ANTRANS Team",
      role: "PT. Berkah Andalan Trans",
    },
  ],
};

export const about = {
  id: {
    headline: "CLA Web Developer",
    bio: "Saya adalah web developer independen yang fokus pada website modern, performa, dan komunikasi transparan dengan klien.",
    mission: "Membantu bisnis tampil profesional di dunia digital dengan solusi yang tepat sasaran.",
    values: [
      { title: "Kualitas", desc: "Kode rapi, aman, dan mudah dirawat." },
      { title: "Transparansi", desc: "Progress jelas dari awal hingga launching." },
      { title: "Kolaborasi", desc: "Proses kerja adaptif sesuai kebutuhan klien." },
    ],
  },
  en: {
    headline: "CLA Web Developer",
    bio: "I'm an independent developer focused on modern websites, performance, and transparent client communication.",
    mission: "Help businesses present themselves professionally online with practical solutions.",
    values: [
      { title: "Quality", desc: "Clean, secure, maintainable implementation." },
      { title: "Transparency", desc: "Clear progress from kickoff to launch." },
      { title: "Collaboration", desc: "A flexible process that adapts to you." },
    ],
  },
};

export function t<T>(locale: Locale, map: Localized<T>): T {
  return map[locale];
}