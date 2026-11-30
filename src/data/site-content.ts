import {
  sanitizeMultiline,
  sanitizeSingleLine,
  sanitizeUtmValue,
} from "@/lib/order-security";

export interface BookItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  seriesTag: string;
  edition: string;
  isbn: string;
  pages: number;
  format: string;
  price: number;
  originalPrice: number;
  supportsTrainingBundle: boolean;
  onlineBundlePrice?: number;
  offlineBundlePrice?: number;
  rating: number;
  reviewCount: number;
  coverTone: "crimson" | "maroon" | "cream" | "charcoal";
  accentHex: string;
  spineLabel: string;
  tagline: string;
  shortDescription: string;
  backSynopsis: string;
  backQuote: {
    text: string;
    author: string;
  };
  badge?: string;
  frontImage?: string;
  backImage?: string;
  spineImage?: string;
  imageFit?: "cover" | "contain";
}

export type CatalogCategory =
  | "Semua"
  | "Motivasi & Spiritualitas"
  | "Adab & Akhlak SMP/MTs"
  | "Aqidah SD/MI";

export interface CatalogBookItem {
  id: string;
  title: string;
  gradeLabel: string;
  subtitle: string;
  category: Exclude<CatalogCategory, "Semua">;
  description: string;
  format: string;
  price: number;
  frontImage: string;
  backImage: string;
  accentColor: string;
}

export interface AdditionalWork {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  priceNote: string;
  price?: number;
}

export const SITE_CONFIG = {
  brandName: "Ayat Learning Center",
  brandSubline: "Metode Ayat",
  brandMonogram: "ALC",
  siteUrl: "https://ayatlearningcenter.vercel.app",
  publisherName: "Ayat Learning Center · Pustaka Kun 'Aaliman & MKM",
  whatsappNumber: "6282211000438",
  whatsappDisplay: "0822-1100-0438",
  email: "salam@ayatlearningcenter.id",
  location:
    "JL.Masjid Al Barkah Gg H.Mail Cluster Lotus No. 11A Kp Ceger 01/05 Jurangmangu Barat Pondok Aren Tangerang Selatan 15223",
  instagramHandle: "@imatruhimat_official",
  instagramUrl: "https://www.instagram.com/imatruhimat_official/",
  facebookName: "Imat Abuwafa",
  facebookUrl: "https://web.facebook.com/imat.abuwafa",
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  },
  isDemoMode: false,
} as const;

export const FLAGSHIP_BOOKS: BookItem[] = [
  {
    id: "metode-ayat-juz-30",
    slug: "buku-tahfizh-metode-ayat-juz-30",
    title: "Buku Tahfizh Metode Ayat",
    subtitle: "Juz 30 · Hafal Ayatnya, Faham Artinya",
    seriesTag: "Buku Utama · Juz 30",
    edition: "Edisi Resmi · Metode Ayat",
    isbn: "978-602-74490-0-8",
    pages: 210,
    format: "Hardcover · Terjemah Perkata & Mutaba'ah",
    price: 60000,
    originalPrice: 75000,
    supportsTrainingBundle: true,
    onlineBundlePrice: 120000,
    offlineBundlePrice: 150000,
    rating: 4.9,
    reviewCount: 418,
    coverTone: "crimson",
    accentHex: "#F2B63D",
    spineLabel: "BUKU TAHFIZH METODE AYAT JUZ 30 — IMAT RUHIMAT",
    tagline:
      "Dilengkapi Terjemah Perkata, Tajwid Praktis, Mutaba'ah, Dzikir Pagi Petang, dan Dzikir Setelah Sholat Fardhu.",
    shortDescription:
      "Panduan menghafal Al-Qur'an Juz 30 secara sistematis dengan kriteria guru, kriteria siswa, dan penilaian hafalan per ayat.",
    backSynopsis:
      "Buku ini disusun untuk memudahkan pemula maupun lanjutan dalam menghafal Al-Qur'an sekaligus memahami artinya—dilengkapi kolom penilaian di setiap ayatnya agar guru dan orang tua mudah mengevaluasi hafalan.",
    backQuote: {
      text: "Buku ini dilengkapi dengan kolom penilaian di setiap ayatnya agar lebih mudah bagi guru dalam menilai bacaan anak.",
      author: "Ust. Abdullah Anwar, Lc.",
    },
    badge: "Juz 30",
    frontImage: "/images/cover-juz30-front.jpg",
    spineImage: "/images/cover-juz30-spine.jpg",
    backImage: "/images/cover-juz30-back.jpg",
    imageFit: "cover",
  },
];

export const FEATURED_BOOK: BookItem = FLAGSHIP_BOOKS[0];

export const BOOK_ADVANTAGES = [
  {
    number: "01",
    title: "Kriteria Guru & Siswa",
    description:
      "Menetapkan kesiapan guru dan murid sebelum hafalan dimulai agar proses belajar efektif.",
  },
  {
    number: "02",
    title: "Panduan & Metode Mengajar",
    description:
      "Arahan praktis penggunaan buku dan teknik membimbing santri menghafal ayat demi ayat.",
  },
  {
    number: "03",
    title: "Penilaian Adab, Tajwid & Lancar",
    description:
      "Kolom evaluasi terukur per ayat untuk memantau adab, tajwid, dan kelancaran bacaan.",
  },
];

export const TARGET_AUDIENCE = [
  "Sekolah Islam & Qur'ani",
  "TPA / TPQ",
  "Rumah Tahfizh",
  "Pondok Pesantren",
  "Guru Tahfizh & Privat",
  "Orang Tua Pendamping Anak",
];

export const BENEFIT_GROUPS = [
  {
    id: "guru",
    badge: "Untuk Pengajar",
    title: "Bagi Guru & Pembimbing",
    items: [
      "Panduan mengajar terstruktur & seragam.",
      "Acuan kriteria ideal guru dan siswa.",
      "Tahapan pembelajaran runtut per pertemuan.",
      "Evaluasi bacaan objektif ayat per ayat.",
      "Menjaga konsistensi mutu hafalan santri.",
    ],
  },
  {
    id: "siswa",
    badge: "Untuk Peserta Didik",
    title: "Bagi Penghafal Al-Qur'an",
    items: [
      "Menghafal lebih terarah dan bertahap.",
      "Hafal ayatnya sekaligus faham artinya.",
      "Target hafalan dan muroja'ah terukur.",
      "Terbimbing menjaga makhraj & tajwid.",
      "Motivasi tetap terjaga lewat progres jelas.",
    ],
  },
  {
    id: "lembaga",
    badge: "Untuk Institusi",
    title: "Bagi Lembaga Pendidikan",
    items: [
      "Menjadi standar kurikulum tahfizh sekolah.",
      "Menyeragamkan metode antarguru tahfizh.",
      "Memudahkan penyusunan target kelulusan.",
      "Monitoring perkembangan santri lebih cepat.",
      "Siap diterapkan di Sekolah, TPA & Rumah Tahfizh.",
    ],
  },
] as const;

export const USER_EXPERIENCE_HIGHLIGHTS = [
  "Guru punya pedoman jelas saat membimbing hafalan.",
  "Santri mudah mengikuti tahapan ayat demi ayat.",
  "Hafalan disertai pemahaman arti, bukan sekadar bunyi.",
  "Progres bacaan terpantau lewat kolom penilaian.",
  "Kegiatan tahfizh lebih terstruktur & mudah dievaluasi.",
] as const;

export const TRAINING_CURRICULUM = [
  "Konsep & filosofi Metode Ayat",
  "Tahapan praktis menghafal Al-Qur'an",
  "Praktik hafalan & pemahaman arti",
  "Teknik membimbing peserta didik",
  "Penerapan kriteria penilaian ayat",
  "Simulasi kelas & evaluasi ajar",
] as const;

export const PROMO_COPY = {
  headline:
    "Menghafal Al-Qur'an bukan sekadar mengingat ayat, tetapi juga memahami maknanya.",
  motto: "METODE AYAT — Hafal Ayatnya, Pahami Artinya.",
  summary:
    "Mengintegrasikan kriteria guru & siswa, metode mengajar praktis, serta penilaian terukur—dilengkapi pembekalan bagi guru dan lembaga.",
  closingTitle:
    "Hadirkan pembelajaran Al-Qur'an yang lebih bermakna dan terarah.",
  closingParagraphs: [
    "Metode Ayat bukan sekadar buku catatan setoran, melainkan panduan membangun sistem belajar tahfizh yang terukur di sekolah maupun di rumah.",
  ],
} as const;

export const PAIN_POINTS = [
  "Santri cepat setor banyak surat, tapi baru sepekan hafalannya mudah lupa?",
  "Anak lancar melafalkan ayat, tetapi belum memahami arti yang dibacanya?",
  "Sulit menilai mutu bacaan karena mutaba'ah hanya mencentang lulus per surat?",
  "Tiap guru mengajar dengan cara berbeda karena belum ada panduan yang seragam?",
] as const;

export const METHOD_COMPARISON = [
  {
    aspect: "Fokus Hafalan",
    conventional: "Umumnya hanya mengejar setoran bunyi per surat.",
    metodeAyat:
      "Hafal ayat sekaligus terjemah perkata agar ingatan jauh lebih kuat.",
  },
  {
    aspect: "Standar Penilaian",
    conventional: "Sebatas centang selesai tanpa rincian kualitas.",
    metodeAyat:
      "Penilaian tafshil per ayat mencakup Adab, Tajwid, dan Kelancaran.",
  },
  {
    aspect: "Kesiapan Kelas",
    conventional: "Langsung setor tanpa acuan kesiapan guru & siswa.",
    metodeAyat:
      "Ada Kriteria Guru Ideal & Siswa Siap sebelum hafalan dimulai.",
  },
  {
    aspect: "Panduan Mengajar",
    conventional: "Bergantung pada kebiasaan tiap pengajar.",
    metodeAyat:
      "Dilengkapi petunjuk mengajar sistematis yang mudah diseragamkan.",
  },
  {
    aspect: "Pendampingan",
    conventional: "Beli buku lalu belajar sendiri tanpa arahan.",
    metodeAyat:
      "Tersedia opsi Training Online / Offline & Grup WA pembimbing.",
  },
] as const;

export const TRAINING_TIERS = [
  {
    id: "book-only",
    badge: "Opsi 01 · Mandiri",
    title: "Buku Tahfizh Metode Ayat",
    subtitle: "Beli buku fisik Juz 30 saja untuk dipelajari secara mandiri.",
    price: 60000,
    perks: [
      "1 Eksemplar Buku Tahfizh Metode Ayat — Juz 30",
      "Terjemah Perkata, Tajwid Praktis, & Lembar Mutaba'ah",
      "Dzikir Pagi Petang & Dzikir Setelah Sholat Fardhu",
      "Konfirmasi pengiriman langsung ke WhatsApp Admin",
    ],
    ctaLabel: "Beli Buku Saja",
    mode: "book-only" as const,
  },
  {
    id: "training-online",
    badge: "Opsi 02 · Terfavorit · Grup WA",
    title: "Buku + Training Online",
    subtitle:
      "Buku fisik Juz 30 + pelatihan online interaktif memahami Metode Ayat.",
    price: 120000,
    recommended: true,
    perks: [
      "1 Eksemplar Buku Tahfizh Metode Ayat — Juz 30",
      "Sesi Training Online bedah modul & teknik mengajar",
      "Akses Grup WhatsApp Peserta setelah konfirmasi pembayaran di Admin",
      "Bimbingan praktik & evaluasi bersama tim Ayat Learning Center",
    ],
    ctaLabel: "Ambil Training Online",
    mode: "training-online" as const,
  },
  {
    id: "training-offline",
    badge: "Opsi 03 · Tatap Muka · Grup WA",
    title: "Buku + Training Offline",
    subtitle:
      "Buku fisik Juz 30 + pelatihan tatap muka langsung bersama pembimbing.",
    price: 150000,
    perks: [
      "1 Eksemplar Buku Tahfizh Metode Ayat — Juz 30",
      "Sesi Training Offline praktik langsung & simulasi mengajar",
      "Akses Grup WhatsApp Peserta setelah konfirmasi pembayaran di Admin",
      "Cocok untuk guru tahfizh, pengajar TPA, dan Rumah Tahfizh",
    ],
    ctaLabel: "Ambil Training Offline",
    mode: "training-offline" as const,
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "Semua",
  "Motivasi & Spiritualitas",
  "Adab & Akhlak SMP/MTs",
  "Aqidah SD/MI",
];

export const CATALOG_BOOKS: CatalogBookItem[] = [
  {
    id: "airtk-reguler",
    title: "Andai Ini Ramadhan Terakhirku",
    gradeLabel: "Edisi Reguler",
    subtitle: "Bidang Motivasi & Spiritualitas",
    category: "Motivasi & Spiritualitas",
    description:
      "Refleksi mendalam untuk menyalakan kesungguhan ibadah dan memaknai setiap detik Ramadhan seolah menjadi kesempatan terakhir kita.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 35000,
    frontImage: "/images/covers/airtk-front.jpg",
    backImage: "/images/covers/airtk-back.jpg",
    accentColor: "#1E1415",
  },
  {
    id: "akhlak-7",
    title: "Buku Adab & Akhlak — Kelas 7",
    gradeLabel: "Kelas 7 · Mustawa Awal",
    subtitle: "Kurikulum Adab & Akhlak SMP/MTs",
    category: "Adab & Akhlak SMP/MTs",
    description:
      "Panduan pembinaan adab dan akhlak pelajar SMP/MTs tingkat awal berdasarkan Al-Qur'an dan As-Sunnah.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 42000,
    frontImage: "/images/covers/akhlak-7-front.jpg",
    backImage: "/images/covers/akhlak-7-back.jpg",
    accentColor: "#8A3A1E",
  },
  {
    id: "akhlak-8",
    title: "Buku Adab & Akhlak — Kelas 8",
    gradeLabel: "Kelas 8 · Mustawa Tsani",
    subtitle: "Kurikulum Adab & Akhlak SMP/MTs",
    category: "Adab & Akhlak SMP/MTs",
    description:
      "Materi lanjutan pembinaan adab pergaulan, adab menuntut ilmu, dan akhlak mulia untuk siswa kelas 8 SMP/MTs.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 45000,
    frontImage: "/images/covers/akhlak-8-front.jpg",
    backImage: "/images/covers/akhlak-8-back.jpg",
    accentColor: "#185A37",
  },
  {
    id: "akhlak-9",
    title: "Buku Adab & Akhlak — Kelas 9",
    gradeLabel: "Kelas 9 · Mustawa Tsalis",
    subtitle: "Kurikulum Adab & Akhlak SMP/MTs",
    category: "Adab & Akhlak SMP/MTs",
    description:
      "Pemantapan karakter Islami dan tanggung jawab akhlak bagi pelajar SMP/MTs tingkat akhir.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 45000,
    frontImage: "/images/covers/akhlak-9-front.jpg",
    backImage: "/images/covers/akhlak-9-back.jpg",
    accentColor: "#1F4E79",
  },
  {
    id: "aqidah-1",
    title: "Buku Aqidah Islami — Kelas 1",
    gradeLabel: "Kelas 1 SD/MI",
    subtitle: "Kurikulum Pendidikan Aqidah SD/MI",
    category: "Aqidah SD/MI",
    description:
      "Pengenalan dasar-dasar tauhid dan rukun iman dengan bahasa sederhana dan terarah untuk siswa kelas 1 SD/MI.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 33000,
    frontImage: "/images/covers/aqidah-1-front.jpg",
    backImage: "/images/covers/aqidah-1-back.jpg",
    accentColor: "#C8282B",
  },
  {
    id: "aqidah-2",
    title: "Buku Aqidah Islami — Kelas 2",
    gradeLabel: "Kelas 2 SD/MI",
    subtitle: "Kurikulum Pendidikan Aqidah SD/MI",
    category: "Aqidah SD/MI",
    description:
      "Penguatan pemahaman aqidah shahihah, mengenal Allah, Rasul, dan kitab-Nya untuk siswa kelas 2 SD/MI.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 33000,
    frontImage: "/images/covers/aqidah-2-front.jpg",
    backImage: "/images/covers/aqidah-2-back.jpg",
    accentColor: "#7E1B6F",
  },
  {
    id: "aqidah-3",
    title: "Buku Aqidah Islami — Kelas 3",
    gradeLabel: "Kelas 3 SD/MI",
    subtitle: "Kurikulum Pendidikan Aqidah SD/MI",
    category: "Aqidah SD/MI",
    description:
      "Materi aqidah berjenjang untuk membangun keyakinan yang lurus dan kecintaan kepada sunnah pada siswa kelas 3.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 35000,
    frontImage: "/images/covers/aqidah-3-front.jpg",
    backImage: "/images/covers/aqidah-3-back.jpg",
    accentColor: "#1F5E8C",
  },
  {
    id: "aqidah-4",
    title: "Buku Aqidah Islami — Kelas 4",
    gradeLabel: "Kelas 4 SD/MI",
    subtitle: "Kurikulum Pendidikan Aqidah SD/MI",
    category: "Aqidah SD/MI",
    description:
      "Pembahasan lanjutan pokok-pokok keimanan dan pembentengan tauhid untuk siswa kelas 4 SD/MI.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 40000,
    frontImage: "/images/covers/aqidah-4-front.jpg",
    backImage: "/images/covers/aqidah-4-back.jpg",
    accentColor: "#246A46",
  },
  {
    id: "aqidah-5",
    title: "Buku Aqidah Islami — Kelas 5",
    gradeLabel: "Kelas 5 SD/MI",
    subtitle: "Kurikulum Pendidikan Aqidah SD/MI",
    category: "Aqidah SD/MI",
    description:
      "Pendalaman materi aqidah Islamiyah dan aplikasinya dalam keseharian pelajar kelas 5 SD/MI.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 40000,
    frontImage: "/images/covers/aqidah-5-front.jpg",
    backImage: "/images/covers/aqidah-5-back.jpg",
    accentColor: "#8B5420",
  },
  {
    id: "aqidah-6",
    title: "Buku Aqidah Islami — Kelas 6",
    gradeLabel: "Kelas 6 SD/MI",
    subtitle: "Kurikulum Pendidikan Aqidah SD/MI",
    category: "Aqidah SD/MI",
    description:
      "Bekal aqidah paripurna bagi siswa kelas 6 SD/MI sebelum melangkah ke jenjang pendidikan menengah.",
    format: "Softcover · Pustaka Kun 'Aaliman",
    price: 41000,
    frontImage: "/images/covers/aqidah-6-front.jpg",
    backImage: "/images/covers/aqidah-6-back.jpg",
    accentColor: "#5E2326",
  },
];

export const ADDITIONAL_WORKS: AdditionalWork[] = [
  {
    id: "fikih-wudhu-nabi",
    category: "Pendidikan Ibadah",
    title: "Fikih Praktis Wudhu Nabi",
    subtitle: "Kaifiyat & Bacaannya Menurut Al-Qur'an & As-Sunnah",
    priceNote: "Rp33.000",
    price: 33000,
  },
  {
    id: "akhlak-sd-mi",
    category: "Pendidikan Akhlak SD/MI",
    title: "Buku Akhlak Islami untuk SD Kelas 1–6",
    subtitle:
      "Kls 1 (Rp45rb) · Kls 2–3 (Rp60rb) · Kls 4 (Rp70rb) · Kls 5 (Rp80rb) · Kls 6 (Rp105rb)",
    priceNote: "Mulai Rp45.000",
    price: 45000,
  },
  {
    id: "doa-harian-shalat",
    category: "Pendidikan Ibadah",
    title: "Buku Doa Harian dan Bacaan Shalat",
    subtitle: "Tuntunan doa sehari-hari & bacaan shalat sesuai tuntunan sunnah",
    priceNote: "Hubungi Admin",
  },
];

// Compact summary list used in Author Bibliography
export const OTHER_BOOKS: BookItem[] = [
  {
    id: "andai-ini-ramadhan-terakhirku",
    slug: "andai-ini-ramadhan-terakhirku",
    title: "Andai Ini Ramadhan Terakhirku",
    subtitle: "Bidang Motivasi & Spiritualitas",
    seriesTag: "Motivasi & Spiritualitas",
    edition: "Pustaka Kun 'Aaliman",
    isbn: "-",
    pages: 160,
    format: "Softcover",
    price: 35000,
    originalPrice: 45000,
    supportsTrainingBundle: false,
    rating: 4.9,
    reviewCount: 120,
    coverTone: "charcoal",
    accentHex: "#F2B63D",
    spineLabel: "ANDAI INI RAMADHAN TERAKHIRKU",
    tagline:
      "Refleksi ibadah untuk menyambut dan mengisi Ramadhan dengan kesungguhan terbaik.",
    shortDescription:
      "Karya bidang motivasi dan spiritualitas karya Ust. Imat Ruhimat, M.M.",
    backSynopsis:
      "Mengajak setiap muslim mempersiapkan diri sebaik-baiknya sebelum Ramadhan berlalu.",
    backQuote: {
      text: "Menggugah hati agar tidak menyia-nyiakan bulan penuh ampunan.",
      author: "Pembaca Ayat Learning Center",
    },
    frontImage: "/images/covers/airtk-front.jpg",
    backImage: "/images/covers/airtk-back.jpg",
    imageFit: "cover",
  },
  {
    id: "adab-akhlak-smp-7",
    slug: "buku-adab-akhlak-smp",
    title: "Buku Adab & Akhlak SMP/MTs",
    subtitle: "Tersedia untuk Kelas 7, 8 & 9",
    seriesTag: "Pendidikan Akhlak · Kls 7–9",
    edition: "Pustaka Kun 'Aaliman",
    isbn: "-",
    pages: 140,
    format: "Softcover · Kurikulum SMP/MTs",
    price: 42000,
    originalPrice: 50000,
    supportsTrainingBundle: false,
    rating: 4.9,
    reviewCount: 96,
    coverTone: "cream",
    accentHex: "#C8282B",
    spineLabel: "BUKU ADAB & AKHLAK SMP/MTs",
    tagline:
      "Buku pegangan pendidikan adab dan akhlak berjenjang untuk pelajar SMP/MTs kelas 7–9.",
    shortDescription:
      "Disusun sistematis sesuai tingkatan Mustawa Awal, Tsani, dan Tsalis.",
    backSynopsis:
      "Membentuk karakter Islami pelajar remaja berdasarkan Al-Qur'an dan As-Sunnah.",
    backQuote: {
      text: "Sangat membantu guru dan orang tua membina adab siswa SMP.",
      author: "Pengajar Mitra Ayat Learning Center",
    },
    frontImage: "/images/covers/akhlak-7-front.jpg",
    backImage: "/images/covers/akhlak-7-back.jpg",
    imageFit: "cover",
  },
  {
    id: "aqidah-sd-1",
    slug: "buku-aqidah-sd-mi",
    title: "Buku Aqidah Islami SD/MI",
    subtitle: "Tersedia Lengkap Kelas 1 s.d. 6",
    seriesTag: "Pendidikan Aqidah · Kls 1–6",
    edition: "Pustaka Kun 'Aaliman",
    isbn: "-",
    pages: 120,
    format: "Softcover · Kurikulum SD/MI",
    price: 33000,
    originalPrice: 40000,
    supportsTrainingBundle: false,
    rating: 4.9,
    reviewCount: 150,
    coverTone: "crimson",
    accentHex: "#F2B63D",
    spineLabel: "BUKU AQIDAH SD/MI",
    tagline:
      "Materi pelajaran Aqidah Islam yang ringkas, jelas, dan bertahap untuk siswa SD/MI kelas 1–6.",
    shortDescription:
      "Menanamkan dasar-dasar tauhid sejak usia sekolah dasar.",
    backSynopsis:
      "Kurikulum aqidah terstruktur untuk sekolah Islam dan madrasah ibtidaiyah.",
    backQuote: {
      text: "Bahasa yang mudah dipahami anak-anak tanpa mengurangi kedalaman makna.",
      author: "Kepala Sekolah Mitra",
    },
    frontImage: "/images/covers/aqidah-1-front.jpg",
    backImage: "/images/covers/aqidah-1-back.jpg",
    imageFit: "cover",
  },
];

export const AUTHOR_PROFILE = {
  fullName: "Ust. Dr (cand) Imat Ruhimat, M.M.",
  shortName: "Ust. Imat Ruhimat, M.M.",
  birthInfo: "Tasikmalaya, 15 Agustus 1981",
  role: "Pendidik, Akademisi, Penulis & Penggerak Pendidikan Islam",
  headline:
    "Berilmu, Beramal, Berdakwah, dan Memberikan Manfaat bagi Umat.",
  leadParagraph:
    "Lahir di Tasikmalaya, 15 Agustus 1981. Beliau merupakan seorang pendidik, akademisi, penulis, serta penggerak pendidikan, sosial, dan dakwah Islam yang berlandaskan Al-Qur'an dan As-Sunnah dengan pemahaman Salafus Shalih.",
  biographyParagraphs: [
    "Dalam perjalanan pengabdiannya, beliau aktif mengembangkan dunia pendidikan melalui kegiatan mengajar di sekolah dan perguruan tinggi, mendirikan serta membina lembaga pendidikan Islam, dan menghasilkan karya tulis sebagai bagian dari kontribusi dalam pengembangan ilmu pengetahuan dan pendidikan umat.",
    "Beliau juga merupakan Pendiri dan Pembina Yayasan Islam An Naajiyah serta Yayasan Al Ashr Bina Mandiri.",
    "Bagi beliau, pendidikan bukan sekadar proses transfer ilmu pengetahuan, melainkan bagian dari ikhtiar membangun generasi yang beriman, berilmu, berakhlak, mandiri, dan bermanfaat bagi masyarakat. Melalui aktivitas pendidikan, penelitian, penulisan, serta pengembangan lembaga, beliau berupaya membangun ekosistem pendidikan Islam yang berkualitas, adaptif, komunikatif, dan kolaboratif.",
  ],
  quote:
    "Prinsip pengabdian: Berilmu, beramal, berdakwah, dan memberikan manfaat bagi umat.",
  metrics: [
    { label: "Kelahiran", value: "1981" },
    { label: "Pendidikan", value: "S3 (Cand.)" },
    { label: "Yayasan Dibina", value: "2 Lembaga" },
    { label: "Bidang Karya", value: "5 Seri Buku" },
  ],
  education: [
    "Sekolah Dasar Negeri (SDN) Kadipaten",
    "Madrasah Tsanawiyah (MTs) Panyusuhan 32",
    "Madrasah Aliyah (MA) Persis Rancaekek 74",
    "Sarjana (S1) — UIN Syarif Hidayatullah Jakarta",
    "Magister (S2) — STIMMA IMMI",
    "Program Doktoral (S3) — Universitas Muhammadiyah Jakarta (UMJ), sedang ditempuh",
  ],
  professionalTrack: [
    {
      title: "Pendidik dan Pengajar",
      detail:
        "Aktif mengajar di berbagai jenjang pendidikan sekolah dan perguruan tinggi.",
    },
    {
      title: "Pendiri Yayasan Islam An Naajiyah",
      detail:
        "Menginisiasi pendirian lembaga yang bergerak dalam bidang pendidikan, sosial, dan dakwah Islam.",
    },
    {
      title: "Pembina Yayasan Islam An Naajiyah",
      detail:
        "Berperan dalam pembinaan, pengembangan visi kelembagaan, peningkatan mutu pendidikan, serta penguatan tata kelola organisasi.",
    },
    {
      title: "Pendiri dan Pembina Yayasan Al Ashr Bina Mandiri",
      detail:
        "Turut berkontribusi dalam pengembangan lembaga pendidikan dan pemberdayaan masyarakat.",
    },
    {
      title: "Pengembangan Pendidikan Islam",
      detail:
        "Berkontribusi dalam penyusunan konsep, kurikulum, bahan ajar, dan program pendidikan Al-Qur'an serta pendidikan karakter Islami.",
    },
  ],
  workRoles: [
    "Kepala Sekolah",
    "Litbang",
    "Konsultan Pendidikan",
    "Guru dan Dosen",
    "Mentor",
    "Mendirikan Sekolah dan Pondok Pesantren",
  ],
  focusAreas: [
    "Manajemen pendidikan Islam",
    "Pengembangan sumber daya manusia pendidikan",
    "Pendidikan tauhid dan aqidah Islam",
    "Pendidikan Al-Qur'an dan tahfizh",
    "Pembinaan akhlak dan karakter Islami",
    "Pengembangan lembaga pendidikan, sosial, dan dakwah",
    "Pengembangan kurikulum dan bahan ajar pendidikan Islam",
  ],
  bookCategories: [
    {
      category: "1. Bidang Tahfizh Al-Qur'an",
      items: ["Buku Tahfizh Metode Ayat: Hafal Ayatnya, Faham Artinya (Juz 30)"],
    },
    {
      category: "2. Bidang Motivasi dan Spiritualitas",
      items: ["Andai Ini Ramadhan Terakhirku"],
    },
    {
      category: "3. Bidang Pendidikan Aqidah",
      items: ["Buku Aqidah Islami untuk SD Kelas 1–6"],
    },
    {
      category: "4. Bidang Pendidikan Akhlak",
      items: [
        "Buku Akhlak Islami untuk SD Kelas 1–6",
        "Buku Adab dan Akhlak untuk SMP Kelas 7–9",
      ],
    },
    {
      category: "5. Bidang Pendidikan Ibadah",
      items: [
        "Buku Doa Harian dan Bacaan Shalat",
        "Buku Praktis Wudhu Nabi",
      ],
    },
  ],
  speakingTopics: [
    "Training Online & Offline Metode Ayat (Sekolah, TPA, Rumah Tahfizh)",
    "Pelatihan Guru & Pembimbing Tahfizh (Kriteria Guru, Siswa & Penilaian)",
    "Pengembangan Manajemen & Kurikulum Sekolah Islam / Pondok Pesantren",
    "Kajian Motivasi Spiritualitas & Pembinaan Karakter Islami",
  ],
};

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppOrderUrl(params: {
  orderCode: string;
  itemName: string;
  purchaseMode: "book-only" | "training-online" | "training-offline";
  quantity: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  notes?: string;
  utmSource?: string;
}): string {
  const modeLabel =
    params.purchaseMode === "training-online"
      ? "Bundling Buku + Training Online"
      : params.purchaseMode === "training-offline"
        ? "Bundling Buku + Training Offline"
        : "Beli Buku Saja (Mandiri)";

  const safeOrderCode = sanitizeSingleLine(params.orderCode, 32);
  const safeItemName = sanitizeSingleLine(params.itemName, 120);
  const safeQty = Math.max(1, Math.min(20, Math.floor(Number(params.quantity) || 1)));
  const safeTotal = Math.max(0, Math.floor(Number(params.totalPrice) || 0));
  const safeName = sanitizeSingleLine(params.customerName, 100) || "Calon Pembaca";
  const safePhone = sanitizeSingleLine(params.customerPhone, 30) || "-";
  const safeAddress = sanitizeMultiline(params.shippingAddress, 320).replace(/\n+/g, ", ") || "-";
  const safeNotes = sanitizeSingleLine(params.notes ?? "", 160);
  const safeUtm = sanitizeUtmValue(params.utmSource);

  const lines = [
    `Assalamu'alaikum Admin ${SITE_CONFIG.brandName},`,
    `Saya ingin memesan buku dari website ${SITE_CONFIG.brandName}:`,
    ``,
    `*Kode Pesanan:* ${safeOrderCode}`,
    `*Produk:* ${safeItemName}`,
    `*Pilihan Paket:* ${modeLabel}`,
    `*Jumlah:* ${safeQty} paket`,
    `*Total Harga Paket:* ${formatRupiah(safeTotal)} (belum termasuk ongkir)`,
    ``,
    `*Nama Pemesan:* ${safeName}`,
    `*No. WhatsApp:* ${safePhone}`,
    `*Alamat Pengiriman:* ${safeAddress}`,
  ];

  if (safeNotes) {
    lines.push(`*Catatan:* ${safeNotes}`);
  }
  if (safeUtm) {
    lines.push(`*Sumber:* ${safeUtm}`);
  }

  const closingLine =
    params.purchaseMode === "book-only"
      ? "Mohon informasi ongkir dan nomor rekening/QRIS untuk pembayaran. Terima kasih."
      : "Mohon informasi ongkir, rekening/QRIS untuk pembayaran, serta akses Grup WA Pelatihan setelah konfirmasi. Terima kasih.";

  lines.push(``, closingLine);

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildWhatsAppContactUrl(params: {
  topic: string;
  name: string;
  institution?: string;
  message: string;
}): string {
  const safeTopic = sanitizeSingleLine(params.topic, 120);
  const safeName = sanitizeSingleLine(params.name, 100);
  const safeInstitution = sanitizeSingleLine(params.institution ?? "", 120);
  const safeMessage = sanitizeMultiline(params.message, 600);

  const lines = [
    `Assalamu'alaikum Tim ${SITE_CONFIG.brandName},`,
    `*Keperluan:* ${safeTopic}`,
    `*Nama:* ${safeName}`,
  ];
  if (safeInstitution) {
    lines.push(`*Lembaga/Instansi:* ${safeInstitution}`);
  }
  lines.push(``, `*Pesan:*`, safeMessage);

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
