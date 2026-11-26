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
  rating: number;
  reviewCount: number;
  coverTone: "navy" | "emerald" | "burgundy" | "obsidian";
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
}

export interface MethodPillar {
  id: string;
  side: "left" | "right";
  title: string;
  description: string;
  detail: string;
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

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  quantityLabel: string;
  recommended?: boolean;
  perks: string[];
  ctaLabel: string;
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
  brandName: "USTADZ IMAT",
  brandMonogram: "UI",
  siteUrl: "https://ustadzimat-tahfidz.vercel.app",
  publisherName: "Pustaka Tadabbur Nusantara",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WA admin/penulis asli saat produksi
  whatsappDisplay: "+62 812-3456-7890",
  email: "salam@pustakatahfidz-demo.id",
  location: "Bandung, Jawa Barat — Indonesia",
  instagram: "@ustadzimat.tahfidz",
  youtube: "Kajian Tahfidz Ustadz Imat",
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  },
  isDemoMode: true,
} as const;

export const FEATURED_BOOK: BookItem = {
  id: "jejak-ayat-3-jangkar",
  slug: "jejak-ayat-metode-3-jangkar",
  title: "Jejak Ayat",
  subtitle: "Metode 3-Jangkar Menghafal Al-Qur'an Tanpa Beban",
  seriesTag: "Karya Utama · Edisi Hardcover",
  edition: "Cetakan IV · 2026",
  isbn: "978-623-8412-09-4",
  pages: 268,
  format: "Hardcover Linen · 15 × 23 cm · Kertas Bookpaper 72gsm",
  price: 139000,
  originalPrice: 185000,
  rating: 4.9,
  reviewCount: 418,
  coverTone: "navy",
  accentHex: "#D6A55B",
  spineLabel: "JEJAK AYAT — USTADZ IMAT",
  tagline:
    "Panduan memetakan ayat dan merawat hafalan secara tenang—cukup 20 menit sehari.",
  shortDescription:
    "Dirangkum dari 14 tahun membimbing santri hingga pekerja penuh waktu agar hafalan menetap lebih lama.",
  backSynopsis:
    "Banyak penghafal berhenti di tengah jalan bukan karena lemah ingatan, melainkan karena tidak memiliki peta untuk menambatkan ayat-ayat yang baru dihafal. Dalam Jejak Ayat, Ustadz Imat merangkum Metode 3-Jangkar: Jangkar Visual halaman, Jangkar Makna kata kunci, dan Jangkar Ritme muroja'ah harian.",
  backQuote: {
    text: "Buku tahfidz yang akhirnya berbicara dengan bahasa manusia modern tanpa kehilangan adab dan kedalaman sanad.",
    author: "KH. M. Luthfi Hakim, Pengasuh Ma'had Tahfidz Darul Ilmi",
  },
  badge: "Terlaris 2026",
};

export const OTHER_BOOKS: BookItem[] = [
  {
    id: "jurnal-mutabaah-90-hari",
    slug: "jurnal-mutabaah-90-hari",
    title: "Jurnal Mutaba'ah 90 Hari",
    subtitle: "Buku Kerja Harian Pendamping Metode 3-Jangkar",
    seriesTag: "Seri Pendamping",
    edition: "Cetakan II · 2026",
    isbn: "978-623-8412-14-8",
    pages: 192,
    format: "Softcover Lay-Flat · 14 × 21 cm · Kertas Ivory 90gsm",
    price: 79000,
    originalPrice: 98000,
    rating: 4.8,
    reviewCount: 164,
    coverTone: "emerald",
    accentHex: "#D6A55B",
    spineLabel: "JURNAL MUTABA'AH — USTADZ IMAT",
    tagline:
      "Lembar pencatatan target ziadah, peta kekuatan hafalan per ruku', dan evaluasi pekanan yang tenang.",
    shortDescription:
      "Dirancang dengan jilid lay-flat agar terbuka rata di samping mushaf saat setoran maupun muroja'ah mandiri.",
    backSynopsis:
      "Hafalan yang tidak dicatat mudah menguap. Jurnal ini membantu Anda memetakan ayat-ayat mutasyabihat dan menjaga ritme 90 hari pertama hingga menjadi kebiasaan.",
    backQuote: {
      text: "Sederhana, tidak membuat terintimidasi, dan langsung terasa manfaatnya sejak pekan pertama.",
      author: "dr. Nadia Rahmawati, Pembaca Bandung",
    },
  },
  {
    id: "seni-murojaah-sibuk",
    slug: "seni-murojaah-di-tengah-kesibukan",
    title: "Seni Muroja'ah",
    subtitle: "Merawat Hafalan di Tengah Jadwal Kerja & Keluarga",
    seriesTag: "Seri Praktis",
    edition: "Cetakan III · 2025",
    isbn: "978-623-8412-03-2",
    pages: 214,
    format: "Hardcover Matte · 14 × 21 cm · Bookpaper",
    price: 115000,
    originalPrice: 145000,
    rating: 4.9,
    reviewCount: 237,
    coverTone: "burgundy",
    accentHex: "#E2B572",
    spineLabel: "SENI MUROJA'AH — USTADZ IMAT",
    tagline:
      "Strategi 3 blok waktu mikro—subuh, perjalanan, dan menjelang tidur—untuk menjaga hafalan tetap mutqin.",
    shortDescription:
      "Ditulis khusus bagi alumni pesantren, orang tua, dan profesional yang ingin menyalakan kembali hafalan lama.",
    backSynopsis:
      "Menghafal itu satu bab; menjaga hafalan seumur hidup adalah seni tersendiri. Buku ini membedah sistem rotasi juz realistis tanpa harus mengorbankan amanah harian.",
    backQuote: {
      text: "Menjawab keresahan terbesar para alumni tahfidz yang kini bekerja penuh waktu.",
      author: "H. Ridwan Fauzi, Ketua Komunitas Tahfidz Pekerja",
    },
  },
  {
    id: "peta-mutasyabihat-juz-30-29",
    slug: "peta-mutasyabihat-juz-amma-tabarak",
    title: "Peta Mutasyabihat",
    subtitle: "Kunci Membedakan Ayat Serupa di Juz 29 & 30",
    seriesTag: "Seri Referensi",
    edition: "Cetakan I · 2026",
    isbn: "978-623-8412-21-6",
    pages: 176,
    format: "Hardcover Linen · 15 × 23 cm · Dua Warna",
    price: 109000,
    originalPrice: 135000,
    rating: 4.9,
    reviewCount: 92,
    coverTone: "obsidian",
    accentHex: "#D6A55B",
    spineLabel: "PETA MUTASYABIHAT — USTADZ IMAT",
    tagline:
      "Bagan perbandingan visual ayat-ayat mirip agar tidak lagi tertukar saat menjadi imam maupun setoran.",
    shortDescription:
      "Dilengkapi diagram pembanding dua warna dan jembatan ingatan yang langsung mudah dipraktikkan.",
    backSynopsis:
      "Kesalahan paling sering saat membaca hafalan terjadi di persimpangan ayat serupa. Peta ini memvisualisasikan letak perbedaannya secara jernih.",
    backQuote: {
      text: "Referensi wajib di rak setiap halaqah tahfidz pemula hingga lanjutan.",
      author: "Ustadzah Siti Maryam, Pembina Rumah Qur'an Al-Fajr",
    },
  },
];

export const HERO_ENDORSEMENTS = [
  {
    quote:
      "Sistematis, tenang, dan langsung bisa dipraktikkan oleh siapa pun—baik santri muda maupun orang tua yang baru mulai di usia 40-an.",
    author: "KH. M. Luthfi Hakim",
    role: "Pengasuh Ma'had Tahfidz Darul Ilmi",
  },
  {
    quote:
      "Untuk pertama kalinya saya melihat metode tahfidz disusun dengan kejelasan visual dan struktur kognitif seindah buku editorial.",
    author: "Dr. Ahmad Syafi'i, Lc.",
    role: "Peneliti Pendidikan Qur'ani, UIN",
  },
];

export const METHOD_PILLARS: MethodPillar[] = [
  {
    id: "jangkar-visual",
    side: "left",
    title: "Jangkar Peta Halaman",
    description:
      "Membagi satu halaman mushaf menjadi tiga zona visual agar letak ayat terekam kuat.",
    detail: "Bab 02",
  },
  {
    id: "jangkar-makna",
    side: "left",
    title: "Kunci Kata & Alur Kisah",
    description:
      "Merangkai setiap ruku' lewat 3–5 kata kunci agar sambungan antar-ayat mengalir alami.",
    detail: "Bab 03",
  },
  {
    id: "jangkar-ritme",
    side: "left",
    title: "Ritme 20 Menit Harian",
    description:
      "Tiga sesi mikro harian yang konsisten dan ramah bagi jadwal kerja maupun keluarga.",
    detail: "Bab 04",
  },
  {
    id: "anti-tertukar",
    side: "right",
    title: "Peta Ayat Mutasyabihat",
    description:
      "Tanda pembeda visual pada ayat-ayat serupa supaya tidak tertukar saat shalat.",
    detail: "Bab 05",
  },
  {
    id: "rotasi-murojaah",
    side: "right",
    title: "Rotasi Muroja'ah 7-3-1",
    description:
      "Jadwal ulang hari ke-1, ke-3, dan ke-7 untuk mengunci hafalan ke memori permanen.",
    detail: "Bab 06",
  },
  {
    id: "pendamping-keluarga",
    side: "right",
    title: "Panduan Halaqah Rumah",
    description:
      "Format setoran ringan bersama pasangan, anak, atau teman halaqah di rumah.",
    detail: "Bab 07",
  },
];

export const CHAPTER_PREVIEWS: ChapterPreview[] = [
  {
    id: "bab-1",
    number: "BAB 01",
    title: "Mengapa Hafalan Mudah Lepas—dan Cara Memperbaikinya",
    pages: "Hal. 15–40",
    summary:
      "Membedah tiga kekeliruan paling umum penghafal mandiri: menghafal tanpa peta makna, terlalu cepat menambah halaman baru, dan tidak punya jadwal ulang terukur.",
    excerptHeading: "Hafalan Bukan Lomba Cepat, Melainkan Seni Menambatkan",
    excerptParagraphs: [
      "Di kelas tahfidz dewasa yang saya ampu selama empat belas tahun, kalimat yang paling sering terdengar bukanlah 'saya tidak sempat menghafal', melainkan 'Ustadz, baru pekan lalu lancar, hari ini seperti hilang sama sekali.'",
      "Ketika ditelusuri, hampir semua kasus hafalan yang cepat menguap berawal dari pola yang sama: mulut mengulang cepat, tetapi pikiran tidak sedang membangun jangkar. Ibarat meletakkan buku di ruangan gelap tanpa rak—begitu kita mencarinya lagi, kita tidak tahu dari sudut mana harus mengambil.",
      "Metode 3-Jangkar membalik kebiasaan itu. Sebelum satu ayat pun diulang sepuluh kali, kita meluangkan dua menit untuk memetakan tiga hal: di mana posisi blok ayatnya, apa kata kunci pergeseran maknanya, dan bagaimana ia tersambung ke ayat sesudahnya.",
    ],
    keyTakeaway:
      "Dua menit memetakan sebelum menghafal menghemat hingga 60% waktu pengulangan ulang di pekan berikutnya.",
  },
  {
    id: "bab-2",
    number: "BAB 02",
    title: "Teknik Jangkar Visual: Membaca Halaman Seperti Peta",
    pages: "Hal. 41–78",
    summary:
      "Langkah demi langkah membagi satu halaman mushaf standar 15 baris menjadi tiga zona ingatan sehingga mata dan pikiran bekerja bersama.",
    excerptHeading: "Tiga Zona dalam Satu Lembar Mushaf",
    excerptParagraphs: [
      "Perhatikan satu halaman mushaf pojok. Tanpa sadar, otak manusia jauh lebih kuat mengingat lokasi spasial daripada deretan bunyi panjang. Itu sebabnya kita mudah mengingat letak sebuah kedai di tikungan jalan, meski lupa nama jalannya.",
      "Bagilah satu halaman menjadi tiga zona sederhana: Zona Pembuka (baris 1–5), Zona Inti (baris 6–10), dan Zona Penutup (baris 11–15). Fokuslah hanya menuntaskan satu zona per sesi, lalu ikat ujung baris ke-5 dengan awal baris ke-6 sebagai 'jembatan sambung'.",
      "Setelah tiga zona tersambung, pejamkan mata sejenak dan bayangkan posisi awal tiap zona di halaman. Latihan 45 detik ini mengubah hafalan suara menjadi hafalan berlapis.",
    ],
    keyTakeaway:
      "Gunakan selalu satu edisi mushaf yang sama agar memori lokasi spasial tidak terpecah.",
  },
  {
    id: "bab-3",
    number: "BAB 03",
    title: "Rotasi 7-3-1: Menjaga Hafalan di Tengah Kesibukan",
    pages: "Hal. 199–232",
    summary:
      "Skema pengulangan berbasis kurva lupa yang realistis bagi karyawan, ibu rumah tangga, dan mahasiswa agar hafalan lama tidak terbengkalai.",
    excerptHeading: "Jangan Menambah Baru Sebelum Mengikat yang Kemarin",
    excerptParagraphs: [
      "Aturan emas di buku ini sederhana: jika hari ini waktu Anda sempit, korbankan target hafalan baru—jangan pernah korbankan muroja'ah tiga hari terakhir.",
      "Dalam Rotasi 7-3-1, setiap halaman baru mendapat pengawalan ketat selama 7 hari: diulang 3 kali pada hari pertama (subuh, dzuhur, malam), 1 kali penuh di hari ketiga, dan disetorkan utuh bersama rangkaian pekan sebelumnya di hari ketujuh.",
      "Dengan ritme 20 menit sehari yang terukur, Anda tidak lagi dihantui rasa bersalah setiap kali jadwal kerja sedang padat. Hafalan tumbuh pelan, tetapi menancap kuat.",
    ],
    keyTakeaway:
      "Konsistensi 20 menit setiap hari mengalahkan maraton 3 jam yang hanya bertahan dua pekan.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "edisi-personal",
    name: "Edisi Personal",
    subtitle: "Cocok untuk mulai menghafal mandiri di rumah",
    price: 139000,
    originalPrice: 185000,
    quantityLabel: "1 Eks. Hardcover Jejak Ayat",
    perks: [
      "1 Buku Hardcover Jejak Ayat (268 hal., Bookpaper)",
      "Pembatas buku peta Rotasi Muroja'ah 7-3-1",
      "Akses PDF Lembar Ceklis Hafalan 30 Juz",
      "Packing aman bubble wrap + box kardus penerbit",
    ],
    ctaLabel: "Pesan Edisi Personal",
  },
  {
    id: "paket-bundling-tuntas",
    name: "Paket Bundling Tuntas",
    subtitle: "Paling banyak dipilih pembaca & halaqah keluarga",
    price: 198000,
    originalPrice: 283000,
    quantityLabel: "Jejak Ayat + Jurnal Mutaba'ah 90 Hari",
    recommended: true,
    perks: [
      "1 Buku Hardcover Jejak Ayat (Edisi Utama)",
      "1 Buku Jurnal Mutaba'ah 90 Hari (Lay-Flat)",
      "Tanda tangan & doa tertulis langsung dari penulis",
      "Akses rekaman 3 video bedah Metode 3-Jangkar",
      "Prioritas pengiriman + garansi ganti baru jika rusak",
    ],
    ctaLabel: "Ambil Paket Bundling",
  },
  {
    id: "paket-lembaga-pesantren",
    name: "Paket Halaqah & Lembaga",
    subtitle: "Khusus rumah tahfidz, sekolah, dan komunitas",
    price: 990000,
    originalPrice: 1480000,
    quantityLabel: "10 Eks. Jejak Ayat (Hemat Rp490.000)",
    perks: [
      "10 Eksemplar Hardcover Jejak Ayat",
      "Gratis 2 Jurnal Mutaba'ah untuk pembimbing",
      "Slide presentasi metode (PDF) untuk pengajar",
      "Konsultasi penjadwalan bedah buku / seminar online",
    ],
    ctaLabel: "Pesan Paket Lembaga",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Hendra Kusuma",
    role: "Arsitek & Ayah 2 Anak",
    city: "Bandung",
    rating: 5,
    quote:
      "Saya sudah berkali-kali mulai menghafal Juz 30 dan selalu macet di An-Naba. Setelah membagi halaman jadi 3 zona seperti di Bab 2, Alhamdulillah dalam 5 pekan tuntas 1 juz dengan muroja'ah yang terasa ringan.",
    featured: true,
  },
  {
    id: "t-2",
    name: "Ustadzah Rahma Aulia",
    role: "Koordinator Tahfidz SMPIT",
    city: "Bekasi",
    rating: 5,
    quote:
      "Kami memesan 25 eksemplar untuk guru-guru tahfidz. Bagian pemetaan ayat mutasyabihat dan rotasi 7-3-1 sangat memudahkan santri kelas 7 yang baru beradaptasi dengan target hafalan.",
  },
  {
    id: "t-3",
    name: "dr. Farhan Malik",
    role: "Dokter Umum",
    city: "Yogyakarta",
    rating: 5,
    quote:
      "Jadwal jaga rumah sakit sering tidak menentu. Protokol 20 menit mikro dari Ustadz Imat menyelamatkan ritme muroja'ah saya—tidak terasa menghakimi, justru menenangkan.",
  },
  {
    id: "t-4",
    name: "Dewi Kartika Sari",
    role: "Ibu Rumah Tangga",
    city: "Bogor",
    rating: 5,
    quote:
      "Kualitas cetaknya luar biasa rapi, kertasnya enak di mata, dan bahasanya mengalir seperti sedang duduk langsung menyimak nasihat beliau di majelis.",
  },
  {
    id: "t-5",
    name: "Rizky Pratama",
    role: "Mahasiswa Teknik",
    city: "Surabaya",
    rating: 5,
    quote:
      "Jangkar kata kunci membantu sekali saat saya lupa sambungan ayat di tengah shalat. Tidak lagi panik karena peta temanya langsung muncul di kepala.",
  },
  {
    id: "t-6",
    name: "H. Bambang Sutrisno",
    role: "Pensiunan & Jamaah Majelis",
    city: "Semarang",
    rating: 5,
    quote:
      "Di usia 58 tahun saya sempat ragu masih sanggup menghafal. Buku ini membuktikan bahwa dengan peta yang benar, usia bukan penghalang untuk dekat dengan Al-Qur'an.",
  },
];

export const AUTHOR_PROFILE = {
  fullName: "Ustadz Imat, Lc., Al-Hafidz",
  shortName: "Ustadz Imat",
  role: "Penulis, Pengajar Tahfidz & Perumus Metode 3-Jangkar",
  headline: "Menjadikan Hafalan Al-Qur'an Terasa Dekat, Terukur, dan Menenteramkan.",
  leadParagraph:
    "Berangkat dari ruang-ruang halaqah sederhana di Bandung sejak 2012, Ustadz Imat mendedikasikan empat belas tahun terakhir untuk merancang metode menghafal Al-Qur'an yang ramah bagi santri muda, keluarga, hingga para pekerja penuh waktu.",
  biographyParagraphs: [
    "Menyelesaikan hafalan 30 juz pada usia remaja tidak membuat perjalanan mengajar beliau serta-merta mudah. Justru ketika mulai membimbing kalangan dewasa, mahasiswa, dan pekerja kantoran, beliau menyadari satu kesenjangan besar: metode pesantren tradisional yang membutuhkan enam jam penuh per hari tidak selalu bisa diterapkan mentah-mentah oleh mereka yang hanya memiliki tiga puluh menit di sela kesibukan.",
    "Dari ratusan catatan setoran, pola lupa yang berulang, serta diskusi panjang bersama para masyaikh dan praktisi pendidikan, lahirlah kerangka Metode 3-Jangkar—perpaduan adab talaqqi klasik dengan pemetaan visual-kognitif yang sistematis.",
    "Kini, melalui rangkaian buku, pelatihan pembimbing tahfidz, dan kajian bedah metode di berbagai kota di Indonesia, beliau berharap setiap rumah tangga muslim memiliki panduan tertulis yang jernih untuk memulai dan merawat kedekatan dengan Al-Qur'an.",
  ],
  quote:
    "Menghafal Al-Qur'an bukan hak istimewa orang yang punya waktu luang semata—ia adalah hadiah bagi siapa saja yang mau berjalan pelan dengan peta yang benar.",
  metrics: [
    { label: "Pengalaman Mengajar", value: "14 Tahun" },
    { label: "Pembaca & Peserta Kajian", value: "12.400+" },
    { label: "Karya Buku Terbit", value: "4 Judul" },
    { label: "Lembaga Mitra Halaqah", value: "38 Kota" },
  ],
  milestones: [
    {
      year: "2012",
      title: "Merintis Halaqah Tahfidz Pekerja & Mahasiswa",
      institution: "Masjid Al-Ikhlas, Bandung",
      description:
        "Memulai kelas malam beranggotakan 14 peserta lintas profesi—dari sinilah catatan awal pola hambatan menghafal di kalangan sibuk mulai dikumpulkan.",
    },
    {
      year: "2016",
      title: "Menyusun Modul Perdana Pemetaan Halaman",
      institution: "Lembaga Pembinaan Tahfidz Nusantara",
      description:
        "Menguji coba sistem pembagian 3 zona mushaf dan rotasi muroja'ah 7-3-1 kepada lebih dari 300 santri dewasa dengan tingkat retensi yang melonjak.",
    },
    {
      year: "2021",
      title: "Pelatihan Pengajar & Bedah Metode Lintas Kota",
      institution: "38 Kota di Jawa, Sumatra & Kalimantan",
      description:
        "Melatih ratusan guru tahfidz sekolah dan rumah Qur'an agar memiliki kurikulum pendampingan yang manusiawi dan terukur.",
    },
    {
      year: "2025–2026",
      title: "Penerbitan Seri Buku Jejak Ayat & Karya Pendamping",
      institution: "Pustaka Tadabbur Nusantara",
      description:
        "Membukukan seluruh kerangka Metode 3-Jangkar ke dalam edisi hardcover cetak berkualitas editorial agar manfaatnya menjangkau pembaca lebih luas.",
    },
  ] as AuthorMilestone[],
  speakingTopics: [
    "Bedah Buku & Workshop Praktik Langsung Metode 3-Jangkar (2–3 Jam)",
    "Pelatihan Guru & Pembimbing Tahfidz Sekolah / Pesantren",
    "Kajian Keluarga: Membangun Halaqah 20 Menit di Rumah",
    "Seminar Korporat & Komunitas: Merawat Hafalan di Tengah Kesibukan",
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
  quantity: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: string;
  notes?: string;
  utmSource?: string;
}): string {
  const lines = [
    `Assalamu'alaikum Admin ${SITE_CONFIG.brandName},`,
    `Saya ingin mengonfirmasi pesanan buku dari website:`,
    ``,
    `*Kode Pesanan:* ${params.orderCode}`,
    `*Produk/Paket:* ${params.itemName}`,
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

  lines.push(``, `Mohon dibantu proses pengirimannya. Terima kasih.`);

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
