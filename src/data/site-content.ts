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

export interface BookVariant {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  frontImage: string;
  backImage: string;
}

export interface StandaloneSeries {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  format: string;
  variants: BookVariant[];
}

export interface AdditionalWork {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  priceNote: string;
  price?: number;
}

export interface ChapterPreview {
  id: string;
  number: string;
  title: string;
  pages: string;
  summary: string;
  excerptHeading: string;
  excerptParagraphs: string[];
  keyTakeaway: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  quote: string;
  featured?: boolean;
}

export interface AuthorMilestone {
  year: string;
  title: string;
  institution: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: "IMAT ACADEMY",
  brandSubline: "Ayat Learning",
  brandMonogram: "IA",
  siteUrl: "https://imatacademy-ayatlearning.vercel.app",
  publisherName: "IMAT Academy · Pustaka Kun 'Aaliman & MKM",
  whatsappNumber: "6282211100438",
  whatsappDisplay: "0822-1110-0438",
  // Ganti dengan link invite resmi Grup WhatsApp Peserta Pelatihan dari admin pelatihan
  trainingWhatsappGroupUrl:
    "https://chat.whatsapp.com/IMATAyatLearningDemoGroup",
  email: "salam@imatacademy.id",
  location: "Jl. Pos Giro III No. 15, Kel. Serpong, Kota Tangerang Selatan",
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
    seriesTag: "Buku Utama 01 · Juz 30",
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
  {
    id: "metode-ayat-juz-29",
    slug: "buku-tahfizh-metode-ayat-juz-29",
    title: "Buku Tahfizh Metode Ayat",
    subtitle: "Juz 29 · Cara Mudah Belajar Menghafal Al-Qur'an",
    seriesTag: "Buku Utama 02 · Juz 29",
    edition: "Edisi Resmi · Metode Ayat",
    isbn: "978-602-74490-1-5",
    pages: 224,
    format: "Hardcover · Terjemah Perkata & Mutaba'ah",
    price: 60000,
    originalPrice: 75000,
    supportsTrainingBundle: true,
    onlineBundlePrice: 120000,
    offlineBundlePrice: 150000,
    rating: 4.9,
    reviewCount: 274,
    coverTone: "maroon",
    accentHex: "#F2B63D",
    spineLabel: "BUKU TAHFIZH METODE AYAT JUZ 29 — IMAT RUHIMAT",
    tagline:
      "Seri lanjutan Metode Ayat untuk Juz 29 dengan sistem penilaian ayat per ayat, terjemah perkata, dan lembar mutaba'ah.",
    shortDescription:
      "Memudahkan santri, sekolah Islam, TPA, dan Rumah Tahfizh melanjutkan hafalan Juz 29 dengan standar metode yang sama.",
    backSynopsis:
      "Melanjutkan keberhasilan Juz 30, seri Juz 29 ini menjaga konsistensi hafalan per ayat, pemahaman arti perkata, serta evaluasi muroja'ah terukur.",
    backQuote: {
      text: "Sangat memudahkan para pelajar untuk menghafal Al-Qur'an dan mengontrol bacaannya dengan baik dan benar.",
      author: "Ustadz Abu Ya'la Kurnaedi, Lc.",
    },
    badge: "Juz 29",
  },
];

export const FEATURED_BOOK: BookItem = FLAGSHIP_BOOKS[0];

export const FLAGSHIP_DUO_BUNDLE = {
  id: "metode-ayat-duo",
  name: "Paket Lengkap 2 Buku (Juz 30 + Juz 29)",
  subtitle: "Buku Tahfizh Metode Ayat Juz 30 & Juz 29",
  bookOnlyPrice: 120000,
  onlineBundlePrice: 180000,
  offlineBundlePrice: 210000,
  quantityLabel: "2 Eks. Buku Tahfizh Metode Ayat",
};

export const BOOK_ADVANTAGES = [
  {
    number: "01",
    title: "Kriteria Guru & Kriteria Siswa",
    description:
      "Dilengkapi kriteria guru yang ideal serta kriteria siswa yang siap dan mampu menghafal Al-Qur'an.",
  },
  {
    number: "02",
    title: "Petunjuk Penggunaan & Metode Mengajar",
    description:
      "Panduan praktis penggunaan buku dan metode mengajar sistematis—mudah diterapkan di sekolah, TPA, Rumah Tahfizh, maupun privat.",
  },
  {
    number: "03",
    title: "Kriteria Penilaian Terukur",
    description:
      "Tersedia kriteria penilaian hafalan secara objektif dan terukur per ayat (tafshil ayat per ayat).",
  },
];

export const TARGET_AUDIENCE = [
  "Sekolah Islam",
  "TPA & TPQ",
  "Rumah Tahfizh",
  "Guru Privat",
];

export const TRAINING_TIERS = [
  {
    id: "book-only",
    badge: "Opsi 01 · Mandiri",
    title: "Buku Tahfizh Metode Ayat",
    subtitle: "Beli buku fisik saja untuk dipelajari secara mandiri.",
    price: 60000,
    perks: [
      "1 Eksemplar Buku Tahfizh Metode Ayat (Juz 30 atau Juz 29)",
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
    subtitle: "Buku fisik + pelatihan online interaktif memahami Metode Ayat.",
    price: 120000,
    recommended: true,
    perks: [
      "1 Eksemplar Buku Tahfizh Metode Ayat",
      "Sesi Training Online bedah modul & teknik mengajar",
      "Masuk Grup WhatsApp Peserta untuk koordinasi jadwal",
      "Bimbingan praktik & evaluasi bersama tim IMAT Academy",
    ],
    ctaLabel: "Ambil Training Online",
    mode: "training-online" as const,
  },
  {
    id: "training-offline",
    badge: "Opsi 03 · Tatap Muka · Grup WA",
    title: "Buku + Training Offline",
    subtitle: "Buku fisik + pelatihan tatap muka langsung bersama pembimbing.",
    price: 150000,
    perks: [
      "1 Eksemplar Buku Tahfizh Metode Ayat",
      "Sesi Training Offline praktik langsung & simulasi mengajar",
      "Masuk Grup WhatsApp Peserta untuk info lokasi & jadwal",
      "Cocok untuk guru tahfizh, pengajar TPA, dan Rumah Tahfizh",
    ],
    ctaLabel: "Ambil Training Offline",
    mode: "training-offline" as const,
  },
];

export const STANDALONE_SERIES: StandaloneSeries[] = [
  {
    id: "andai-ini-ramadhan-terakhirku",
    title: "Andai Ini Ramadhan Terakhirku",
    subtitle: "Bidang Motivasi & Spiritualitas",
    category: "Motivasi & Spiritualitas",
    description:
      "Refleksi mendalam untuk menyalakan kesungguhan ibadah dan memaknai setiap detik Ramadhan seolah menjadi kesempatan terakhir kita.",
    format: "Softcover · Penerbit Pustaka Kun 'Aaliman",
    variants: [
      {
        id: "airtk-reguler",
        label: "Edisi Reguler",
        shortLabel: "Edisi Reguler",
        price: 35000,
        frontImage: "/images/airtk%20-%20depan.jpeg",
        backImage: "/images/airtk%20-%20belakang.jpeg",
      },
    ],
  },
  {
    id: "adab-akhlak-smp",
    title: "Buku Adab & Akhlak",
    subtitle: "Untuk SMP / MTs Kelas 7, 8 & 9",
    category: "Pendidikan Akhlak SMP/MTs",
    description:
      "Kurikulum terstruktur pembinaan adab dan akhlak remaja muslim untuk jenjang SMP/MTs (Mustawa Awal, Tsani, dan Tsalis).",
    format: "Softcover · Penerbit Pustaka Kun 'Aaliman",
    variants: [
      {
        id: "akhlak-7",
        label: "Kelas 7 (Mustawa Awal)",
        shortLabel: "Kelas 7",
        price: 42000,
        frontImage: "/images/akhlak%207%20-%20depan.jpeg",
        backImage: "/images/akhlak%207%20-%20belakang.jpeg",
      },
      {
        id: "akhlak-8",
        label: "Kelas 8 (Mustawa Tsani)",
        shortLabel: "Kelas 8",
        price: 45000,
        frontImage: "/images/akhlak%208%20-%20depan.jpeg",
        backImage: "/images/akhlak%208%20-%20belakang.jpeg",
      },
      {
        id: "akhlak-9",
        label: "Kelas 9 (Mustawa Tsalis)",
        shortLabel: "Kelas 9",
        price: 45000,
        frontImage: "/images/akhlak%209%20-%20depan.jpeg",
        backImage: "/images/akhlak%209%20-%20belakang.jpeg",
      },
    ],
  },
  {
    id: "aqidah-sd-mi",
    title: "Buku Aqidah Islami",
    subtitle: "Untuk SD / MI Kelas 1 s.d. 6",
    category: "Pendidikan Aqidah SD/MI",
    description:
      "Panduan tauhid dan aqidah shahihah berjenjang untuk anak usia Sekolah Dasar & Madrasah Ibtidaiyah dari Kelas 1 hingga Kelas 6.",
    format: "Softcover · Penerbit Pustaka Kun 'Aaliman",
    variants: [
      {
        id: "aqidah-1",
        label: "Kelas 1 SD/MI",
        shortLabel: "Kls 1",
        price: 33000,
        frontImage: "/images/aqidah%20kls%201%20-%20depan.jpeg",
        backImage: "/images/aqidah%20kls%201%20-%20belakang.jpeg",
      },
      {
        id: "aqidah-2",
        label: "Kelas 2 SD/MI",
        shortLabel: "Kls 2",
        price: 33000,
        frontImage: "/images/aqidah%20kls%202%20-%20depan.jpeg",
        backImage: "/images/aqidah%20kls%202%20-%20belakang.jpeg",
      },
      {
        id: "aqidah-3",
        label: "Kelas 3 SD/MI",
        shortLabel: "Kls 3",
        price: 35000,
        frontImage: "/images/aqidah%20kls%203%20-%20depan.jpeg",
        backImage: "/images/aqidah%20kls%203%20-%20belakang.jpeg",
      },
      {
        id: "aqidah-4",
        label: "Kelas 4 SD/MI",
        shortLabel: "Kls 4",
        price: 40000,
        frontImage: "/images/aqidah%20kls%204%20-%20depan.jpeg",
        backImage: "/images/aqidah%20kls%204%20-%20belakang.jpeg",
      },
      {
        id: "aqidah-5",
        label: "Kelas 5 SD/MI",
        shortLabel: "Kls 5",
        price: 40000,
        frontImage: "/images/aqidah%20kls%205%20-%20depan.jpeg",
        backImage: "/images/aqidah%20kls%205%20-%20belakang.jpeg",
      },
      {
        id: "aqidah-6",
        label: "Kelas 6 SD/MI",
        shortLabel: "Kls 6",
        price: 41000,
        frontImage: "/images/aqidah%20kls%206%20-%20depan.jpeg",
        backImage: "/images/aqidah%20kls%206%20-%20belakang.jpeg",
      },
    ],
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
      author: "Pembaca IMAT Academy",
    },
    frontImage: "/images/airtk%20-%20depan.jpeg",
    backImage: "/images/airtk%20-%20belakang.jpeg",
    imageFit: "contain",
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
      author: "Pengajar Mitra IMAT Academy",
    },
    frontImage: "/images/akhlak%207%20-%20depan.jpeg",
    backImage: "/images/akhlak%207%20-%20belakang.jpeg",
    imageFit: "contain",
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
    frontImage: "/images/aqidah%20kls%201%20-%20depan.jpeg",
    backImage: "/images/aqidah%20kls%201%20-%20belakang.jpeg",
    imageFit: "contain",
  },
];

export const CHAPTER_PREVIEWS: ChapterPreview[] = [
  {
    id: "bab-1",
    number: "BAGIAN 01",
    title: "Kriteria Guru & Kriteria Siswa Tahfizh",
    pages: "Panduan Awal",
    summary:
      "Menetapkan kesiapan pengajar ideal serta tolok ukur kesiapan siswa sebelum memulai setoran hafalan.",
    excerptHeading: "Membangun Kesiapan Guru dan Murid Sejak Hari Pertama",
    excerptParagraphs: [
      "Keberhasilan kelas tahfizh tidak hanya ditentukan oleh banyaknya waktu duduk menghafal, melainkan oleh keselarasan antara kesiapan guru pembimbing dan kondisi murid yang dibimbingnya.",
      "Dalam Buku Tahfizh Metode Ayat, bagian pembuka merinci kriteria guru yang ideal—mulai dari keteladanan adab, ketelitian bacaan tajwid, hingga kesabaran membimbing—bersanding dengan kriteria kesiapan siswa.",
      "Dengan patokan yang jelas sejak awal, sekolah Islam, TPA, maupun Rumah Tahfizh dapat menempatkan setiap peserta sesuai kapasitasnya secara tenang dan terukur.",
    ],
    keyTakeaway:
      "Kejelasan kriteria guru dan siswa mencegah kejenuhan serta menjaga mutu bacaan sejak ayat pertama.",
  },
  {
    id: "bab-2",
    number: "BAGIAN 02",
    title: "Petunjuk Penggunaan Buku & Metode Mengajar",
    pages: "Inti Metode",
    summary:
      "Langkah demi langkah menerapkan Metode Ayat: Hafal Ayatnya, Faham Artinya di kelas maupun privat.",
    excerptHeading: "Hafal Ayatnya, Faham Artinya dengan Terjemah Perkata",
    excerptParagraphs: [
      "Salah satu kekuatan utama Metode Ayat adalah menyatukan kelancaran lisan dengan pemahaman makna. Setiap ayat dilengkapi terjemah perkata dan panduan tajwid praktis agar penghafal tidak sekadar mengulang bunyi.",
      "Petunjuk mengajarnya disusun praktis sehingga mudah diterapkan oleh guru sekolah, pengajar TPA, pembina Rumah Tahfizh, maupun guru privat di rumah.",
      "Untuk memperdalam praktik mengajar ini, peserta juga dapat mengikuti Training Online maupun Training Offline resmi bersama tim IMAT Academy.",
    ],
    keyTakeaway:
      "Memahami arti perkata membuat sambungan antar-ayat jauh lebih mudah diingat dan dihayati.",
  },
  {
    id: "bab-3",
    number: "BAGIAN 03",
    title: "Kriteria Penilaian, Mutaba'ah & Dzikir Harian",
    pages: "Evaluasi",
    summary:
      "Kolom penilaian tafshil ayat per ayat untuk guru dan orang tua, plus dzikir pagi petang.",
    excerptHeading: "Data Hafalan Terukur Ayat per Ayat, Bukan Sekadar Surat",
    excerptParagraphs: [
      "Sebagaimana disampaikan para asatidz penguji kitab ini, keunggulan nyata Buku Metode Ayat adalah adanya data hafalan secara tafshil—ayat per ayat—bukan sekadar centang per surat.",
      "Dengan kolom penilaian objektif dan lembar mutaba'ah di tiap bagiannya, guru dapat memantau kelancaran setiap anak secara presisi, dan wali murid pun dapat ikut mengevaluasi hafalan putra-putrinya di rumah.",
      "Buku ini juga dilengkapi Dzikir Pagi Petang dan Dzikir Setelah Sholat Fardhu sebagai amalan harian penuntut ilmu.",
    ],
    keyTakeaway:
      "Penilaian ayat per ayat memudahkan guru dan orang tua memantau perkembangan hafalan secara objektif.",
  },
];

// Transcribed directly from the real back cover of COVER METODE AYAT JUZ 30.jpg.jpeg
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Ust. Abdullah Anwar, Lc.",
    role: "Komentar Para Ustadz · Sampul Belakang",
    city: "Jakarta, 26 Maret 2016",
    rating: 5,
    quote:
      "BUKU TAHFIZH METODE AYAT yang telah disusun oleh Al-Ustadz Imat Ruhimat adalah sebuah buku yang sangat bermanfaat bagi para pemula dan lanjutan dalam mempelajari Al-Qur'an, juga memudahkan para pembimbing untuk menilai kemampuan anak dalam menghafal, selain itu buku ini juga mengajak para wali untuk ikut perhatian kepada putra-putri mereka. Dilengkapi kolom penilaian di setiap ayatnya agar lebih mudah bagi guru dalam menilai bacaan anak.",
    featured: true,
  },
  {
    id: "t-2",
    name: "Ustadz Abu Ya'la Kurnaedi, Lc.",
    role: "Komentar Para Ustadz · Sampul Belakang",
    city: "Tangerang Selatan, 27 Maret 2016",
    rating: 5,
    quote:
      "BUKU TAHFIZH METODE AYAT yang disusun oleh Ustadz Imat Ruhimat S.Sos.I, MM sangatlah memudahkan para pelajar untuk menghafal Al-Qur'an dan mengontrol bacaannya dengan baik dan benar. Semoga bermanfaat untuk kaum muslimin dan menjadikan jerih payah penulis diterima di sisi Allah.",
  },
  {
    id: "t-3",
    name: "Ustadz Muhtarom Abu Abdil Aziz",
    role: "Komentar Para Ustadz · Sampul Belakang",
    city: "Tangerang Selatan, 02 April 2016",
    rating: 5,
    quote:
      "Buku yang ditulis oleh Ustadz Imat ini, menurut saya sangat membantu para guru untuk mengecek dan memperbaiki hafalan anak-anak didiknya, dan para orang tua yang akan mengevaluasi anak-anak mereka, karena ada data hafalan secara tafshil ayat per ayat bukan surat per surat.",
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
      items: ["Buku Tahfizh Metode Ayat: Hafal Ayatnya, Faham Artinya (Juz 30 & Juz 29)"],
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
  paymentMethod: string;
  notes?: string;
  utmSource?: string;
}): string {
  const modeLabel =
    params.purchaseMode === "training-online"
      ? "Bundling Buku + Training Online (Masuk Grup WA Pelatihan)"
      : params.purchaseMode === "training-offline"
        ? "Bundling Buku + Training Offline (Masuk Grup WA Pelatihan)"
        : "Beli Buku Saja (Mandiri)";

  const lines = [
    `Assalamu'alaikum Admin ${SITE_CONFIG.brandName},`,
    `Saya ingin mengonfirmasi pesanan dari website ${SITE_CONFIG.brandSubline}:`,
    ``,
    `*Kode Pesanan:* ${params.orderCode}`,
    `*Produk:* ${params.itemName}`,
    `*Pilihan Paket:* ${modeLabel}`,
    `*Jumlah:* ${params.quantity} paket`,
    `*Total Pembayaran:* ${formatRupiah(params.totalPrice)}`,
    `*Metode Pembayaran:* ${params.paymentMethod}`,
    ``,
    `*Nama Pemesan:* ${params.customerName}`,
    `*No. WhatsApp:* ${params.customerPhone}`,
    `*Alamat Pengiriman:* ${params.shippingAddress}`,
  ];

  if (params.notes?.trim()) {
    lines.push(`*Catatan:* ${params.notes.trim()}`);
  }
  if (params.utmSource) {
    lines.push(`*Sumber:* ${params.utmSource}`);
  }

  lines.push(``, `Mohon dibantu prosesnya. Terima kasih.`);

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildWhatsAppContactUrl(params: {
  topic: string;
  name: string;
  institution?: string;
  message: string;
}): string {
  const lines = [
    `Assalamu'alaikum Tim ${SITE_CONFIG.brandName},`,
    `*Keperluan:* ${params.topic}`,
    `*Nama:* ${params.name}`,
  ];
  if (params.institution?.trim()) {
    lines.push(`*Lembaga/Instansi:* ${params.institution.trim()}`);
  }
  lines.push(``, `*Pesan:*`, params.message.trim());

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
