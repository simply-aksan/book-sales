"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle,
  GraduationCap,
  Play,
  PlayCircle,
  ShieldCheck,
  ShoppingBagOpen,
  UserCircle,
  UsersThree,
} from "@phosphor-icons/react";
import {
  AUTHOR_PROFILE,
  BOOK_ADVANTAGES,
  CATALOG_BOOKS,
  FEATURED_BOOK,
  SITE_CONFIG,
  TARGET_AUDIENCE,
  TRAINING_TIERS,
  formatRupiah,
} from "@/data/site-content";
import { useCheckout, type PurchaseMode } from "@/components/CheckoutContext";
import {
  CropMarks,
  EditorialHoverText,
  KineticMarquee,
  MagneticButton,
  RisoSticker,
  RotatingSeal,
} from "@/components/CreativePrimitives";
import { InteractiveBook3D } from "@/components/InteractiveBook3D";
import { LeadMagnetSection } from "@/components/LeadMagnetSection";

const MARQUEE_ITEMS = [
  "IMAT ACADEMY · AYAT LEARNING",
  "BUKU TAHFIZH METODE AYAT JUZ 30",
  "HAFAL AYATNYA, FAHAM ARTINYA",
  "BUKU SAJA RP60.000",
  "TRAINING ONLINE RP120.000",
  "TRAINING OFFLINE RP150.000",
];

const VIDEO_HIGHLIGHTS = [
  "Cara kerja hafalan ayat per ayat disertai terjemah perkata agar santri tidak sekadar mengulang bunyi.",
  "Panduan mengajar praktis untuk guru Sekolah Islam, TPA, Rumah Tahfizh, dan orang tua di rumah.",
  "Perbedaan memilih Buku Saja (Rp60rb) vs bundling Training Online (Rp120rb) & Offline (Rp150rb).",
];

const JUZ30_INCLUSIONS = [
  "Terjemah Perkata & Tajwid Praktis",
  "Lembar Mutaba'ah & Kolom Penilaian Ayat",
  "Dzikir Pagi Petang & Setelah Sholat Fardhu",
  "Panduan Kriteria Guru, Siswa & Mengajar",
];

export function HomeBookClient() {
  const { openCheckout } = useCheckout();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoStarted, setVideoStarted] = useState(false);

  const book = FEATURED_BOOK;

  const openFlagshipCheckout = (mode: PurchaseMode) => {
    openCheckout({
      id: book.id,
      name: `${book.title} (Juz 30)`,
      subtitle: book.subtitle,
      bookOnlyPrice: book.price,
      bookOnlyOriginalPrice: book.originalPrice,
      supportsTrainingBundle: true,
      onlineBundlePrice: book.onlineBundlePrice,
      offlineBundlePrice: book.offlineBundlePrice,
      defaultMode: mode,
      quantityLabel: "1 Eks. Hardcover Juz 30",
    });
  };

  const handleStartVideo = () => {
    setVideoStarted(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Native controls remain visible if autoplay is blocked
      });
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. HIGH-CONVERTING DOMINANT RED HERO (JUZ 30)
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="relative min-h-[96dvh] flex items-center bg-crimson bg-halftone-red text-cream pt-24 pb-14 sm:pt-28 sm:pb-18 lg:pt-30 lg:pb-20 overflow-hidden"
      >
        {/* Subtle Editorial Paper Overprint Shapes */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <svg
            viewBox="0 0 640 640"
            className="hidden sm:block absolute -right-20 top-1/2 -translate-y-1/2 h-[540px] w-[540px] lg:h-[640px] lg:w-[640px]"
          >
            <g className="animate-float-a">
              <circle
                cx="350"
                cy="320"
                r="230"
                fill="#7E1418"
                fillOpacity="0.42"
              />
            </g>
            <g className="animate-float-b">
              <path
                d="M170 460 V260 A160 160 0 0 1 490 260 V460 Z"
                fill="#F2B63D"
                fillOpacity="0.18"
              />
            </g>
            <path
              d="M108 156 L114 176 L134 182 L114 188 L108 208 L102 188 L82 182 L102 176 Z"
              fill="#FFFBF4"
              fillOpacity="0.72"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Direct-Response Pitch (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <RisoSticker tone="gold">
                <span>
                  {SITE_CONFIG.brandName} · {SITE_CONFIG.brandSubline} · Edisi
                  Juz 30
                </span>
              </RisoSticker>

              <h1 className="mt-5 font-editorial font-bold text-[2.5rem] leading-[0.98] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.4rem]">
                <EditorialHoverText
                  text="Hafal Ayatnya,"
                  accentFirstLetter
                  hoverColor="text-gold"
                />
                <span className="block mt-1">
                  <span className="italic text-gold riso-shadow-ink">
                    Faham Artinya!
                  </span>
                </span>
              </h1>

              <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-cream/95 sm:text-lg">
                <strong>Buku Tahfizh Metode Ayat — Juz 30</strong> dilengkapi
                terjemah perkata, tajwid praktis, mutaba&apos;ah, dan penilaian
                per ayat. Mulai{" "}
                <strong className="text-gold font-bold">Rp60.000</strong>—pilih
                buku saja atau bundling{" "}
                <strong className="text-gold font-semibold">
                  Training Online / Offline
                </strong>{" "}
                dengan bimbingan di Grup WhatsApp.
              </p>

              {/* Target Audience Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {TARGET_AUDIENCE.map((aud) => (
                  <span
                    key={aud}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 bg-red-deep/70 px-3 py-1 font-mono text-[11px] text-cream"
                  >
                    <Check size={12} weight="bold" className="text-gold" />
                    <span>{aud}</span>
                  </span>
                ))}
              </div>

              {/* High-Converting Dual CTA Row (Order + Prominent Video Link) */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="gold"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                  onClick={() => openFlagshipCheckout("training-online")}
                >
                  <ShoppingBagOpen size={18} weight="bold" />
                  <span>Pesan Sekarang · Rp60.000</span>
                </MagneticButton>

                <MagneticButton
                  variant="outline-cream"
                  href="#video-penjelasan"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <PlayCircle size={19} weight="fill" className="text-gold" />
                  <span>Tonton Video Penjelasan (1:25)</span>
                </MagneticButton>
              </div>

              {/* Credibility & Price Bar */}
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-cream/20 pt-6 text-sm">
                <Link
                  href="/penulis"
                  className="group inline-flex items-center gap-2 text-cream hover:text-gold transition-colors"
                >
                  <UserCircle
                    size={21}
                    weight="fill"
                    className="text-gold"
                  />
                  <span>
                    Karya{" "}
                    <strong className="font-semibold underline decoration-gold decoration-2 underline-offset-4">
                      {AUTHOR_PROFILE.shortName}
                    </strong>
                  </span>
                </Link>

                <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream px-3.5 py-1 text-ink shadow-sm">
                  <span className="font-mono text-[11px] font-bold text-crimson">
                    ISBN {book.isbn}
                  </span>
                  <span className="text-ink/30">·</span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    Buku Rp60rb · Online Rp120rb · Offline Rp150rb
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Single Flagship 3D Book (Juz 30 Only) (5 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center lg:col-span-5"
            >
              <div className="relative flex flex-col items-center">
                <div className="absolute -top-2 right-0 sm:-top-4 sm:right-0 z-20 scale-90 sm:scale-100">
                  <RotatingSeal
                    text="METODE AYAT · JUZ 30 · RP 60.000 · "
                    centerLabel="60K"
                    size={112}
                    tone="gold"
                  />
                </div>

                <InteractiveBook3D
                  book={book}
                  size="lg"
                  allowFlip
                  initialTiltY={-20}
                  buttonTone="dark"
                />
              </div>

              <p className="mt-2.5 text-center font-mono text-[11px] text-cream/90">
                Juz 30 · Klik sampul untuk melihat bagian belakang
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. KINETIC GOLD MARQUEE
         ================================================================= */}
      <KineticMarquee items={MARQUEE_ITEMS} />

      {/* =================================================================
          3. PROMINENT VIDEO PENJELASAN (SEBELUM MEMBELI & HARGA)
         ================================================================= */}
      <section
        id="video-penjelasan"
        data-nav-tone="light"
        className="relative bg-paper bg-halftone-paper py-16 text-ink sm:py-22 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <RisoSticker tone="crimson">
                <PlayCircle size={14} weight="fill" />
                <span>Tonton Sebelum Memesan · Durasi 1:25</span>
              </RisoSticker>
              <h2 className="mt-4 font-editorial font-bold text-3xl leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl">
                Kenali <span className="italic text-crimson">Metode Ayat</span>{" "}
                dalam 1 menit 25 detik.
              </h2>
            </div>
            <p className="max-w-[42ch] text-sm leading-relaxed text-ink-muted">
              Simak penjelasan singkat isi buku, alur mengajar, dan cara
              penilaian sebelum Anda memilih paket buku atau pelatihan.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Video Theater Stage (7 cols) */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-ink p-2.5 sm:p-3.5 shadow-[0_26px_60px_-20px_rgba(30,20,21,0.36)]">
                <div className="relative overflow-hidden rounded-2xl bg-black">
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/metode%20ayat%20harga.jpeg"
                    onPlay={() => setVideoStarted(true)}
                    className="aspect-video w-full max-h-[480px] object-contain bg-black"
                  >
                    <source
                      src="/videos/metode%20ayat%20penjelasan.mp4"
                      type="video/mp4"
                    />
                    Browser Anda belum mendukung pemutar video HTML5.
                  </video>

                  {!videoStarted && (
                    <button
                      type="button"
                      onClick={handleStartVideo}
                      aria-label="Putar Video Penjelasan Metode Ayat"
                      className="group absolute inset-0 z-10 flex flex-col items-center justify-center bg-ink/55 backdrop-blur-[2px] px-4 text-center transition-colors hover:bg-ink/45 cursor-pointer"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-cream/80 bg-crimson text-gold shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-108">
                        <Play size={34} weight="fill" className="ml-1" />
                      </span>
                      <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink shadow-md">
                        Putar Video Penjelasan · 1:25
                      </span>
                      <span className="mt-2 max-w-sm text-xs text-cream/90">
                        Lihat cara kerja buku &amp; sistem penilaian Metode Ayat
                        sebelum memesan
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Conversion Context Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-ink/15 bg-cream p-7 sm:p-8 shadow-[0_20px_44px_-18px_rgba(30,20,21,0.16)]">
                <CropMarks tone="dark" />
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  Yang Dibahas di Video Ini
                </div>
                <h3 className="mt-2 font-editorial font-bold text-2xl sm:text-3xl text-ink">
                  Mengapa Metode Ayat Mudah Diterapkan?
                </h3>

                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink-muted">
                  {VIDEO_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-crimson"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3">
                  <MagneticButton
                    variant="crimson"
                    href="#opsi-pembelian"
                    className="w-full"
                    wrapperClassName="block w-full"
                  >
                    <span>Lanjut Pilih Paket Harga</span>
                    <ArrowRight size={16} weight="bold" />
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => openFlagshipCheckout("book-only")}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-crimson hover:bg-gold/75 cursor-pointer"
                  >
                    <BookOpen size={15} weight="bold" className="text-crimson" />
                    <span>Langsung Pesan Buku Saja · Rp60.000</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. KEUNGGULAN & RINCIAN BUKU JUZ 30
         ================================================================= */}
      <section
        id="buku-utama"
        data-nav-tone="light"
        className="relative border-t border-ink/10 bg-cream bg-halftone-paper py-16 text-ink sm:py-22 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <RisoSticker tone="red-deep">
                <span>Buku Utama · Juz 30</span>
              </RisoSticker>
              <h2 className="mt-4 font-editorial font-bold text-3xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl">
                Dirancang sistematis untuk{" "}
                <span className="italic text-crimson riso-shadow-gold">
                  hasil hafalan terukur
                </span>
                .
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-[46ch]">
                Setiap halaman disusun agar guru, pembimbing Rumah Tahfizh, dan
                orang tua memiliki tolok ukur yang jelas dalam membimbing
                hafalan Juz 30.
              </p>
            </div>
          </div>

          {/* 3 Keunggulan Utama */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BOOK_ADVANTAGES.map((adv) => (
              <div
                key={adv.number}
                className="rounded-2xl border border-ink/12 bg-paper p-6 shadow-[0_14px_34px_-18px_rgba(30,20,21,0.16)]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold font-mono text-xs font-bold text-ink">
                  {adv.number}
                </span>
                <h3 className="mt-3 font-editorial font-bold text-2xl text-ink">
                  {adv.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>

          {/* Single-Book Juz 30 Spotlight + Official Promo Sheet */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="relative rounded-3xl border border-ink/15 bg-paper p-6 sm:p-8 shadow-[0_20px_44px_-18px_rgba(30,20,21,0.16)] lg:col-span-7">
              <CropMarks tone="dark" />
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                <div className="shrink-0">
                  <InteractiveBook3D
                    book={book}
                    size="sm"
                    allowFlip={false}
                    initialTiltY={-18}
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <span className="inline-block rounded-full bg-gold px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
                    {book.seriesTag} · {book.pages} Halaman
                  </span>
                  <h3 className="mt-2.5 font-editorial font-bold text-3xl text-ink">
                    {book.title} (Juz 30)
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-crimson">
                    {book.format} · ISBN {book.isbn}
                  </p>
                  <ul className="mt-4 space-y-2 text-left text-xs text-ink-muted">
                    {JUZ30_INCLUSIONS.map((inc) => (
                      <li key={inc} className="flex items-center gap-2">
                        <Check
                          size={14}
                          weight="bold"
                          className="shrink-0 text-crimson"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-ink/10 pt-5 sm:grid-cols-2">
                <MagneticButton
                  variant="outline-ink"
                  className="w-full"
                  wrapperClassName="block w-full"
                  onClick={() => openFlagshipCheckout("book-only")}
                >
                  <BookOpen size={16} weight="bold" />
                  <span>Buku Saja · {formatRupiah(book.price)}</span>
                </MagneticButton>
                <MagneticButton
                  variant="crimson"
                  className="w-full"
                  wrapperClassName="block w-full"
                  onClick={() => openFlagshipCheckout("training-online")}
                >
                  <GraduationCap size={17} weight="bold" />
                  <span>Bundling + Training</span>
                </MagneticButton>
              </div>
            </div>

            {/* Cleanly Framed Official Poster */}
            <div className="rounded-3xl border border-ink/15 bg-paper p-5 shadow-[0_20px_44px_-18px_rgba(30,20,21,0.16)] lg:col-span-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-crimson">
                  Infografis Resmi · Juz 30
                </span>
                <span className="font-mono text-[11px] font-bold text-ink">
                  Hanya Rp60.000
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/metode%20ayat%20harga.jpeg"
                  alt="Poster Harga Buku Panduan Menghafal Al-Qur'an Metode Ayat Juz 30 Rp60.000"
                  className="w-full h-auto max-h-[380px] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. PILIHAN PAKET & HARGA (CONVERSION ENGINE)
         ================================================================= */}
      <section
        id="opsi-pembelian"
        data-nav-tone="dark"
        className="relative border-y border-ink/20 bg-red-deep bg-halftone-red py-16 text-cream sm:py-22 lg:py-26"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-bold text-4xl leading-[1.03] tracking-[-0.02em] text-cream sm:text-5xl lg:text-6xl">
                Pilih paket belajar:{" "}
                <span className="italic text-gold">
                  Buku Saja, Training Online,
                </span>{" "}
                atau Offline.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-cream-muted max-w-[46ch]">
                Pembeli paket training langsung diarahkan masuk ke{" "}
                <strong className="text-cream">
                  Grup WhatsApp Peserta Pelatihan
                </strong>{" "}
                untuk koordinasi jadwal bersama admin pelatihan.
              </p>
            </div>
          </div>

          {/* 3 Real Pricing Tiers */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRAINING_TIERS.map((tier) => {
              const isHighlighted = Boolean(tier.recommended);
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-3xl border p-7 sm:p-8 text-ink ${
                    isHighlighted
                      ? "border-gold bg-gold shadow-[0_24px_54px_-16px_rgba(0,0,0,0.45)]"
                      : "border-cream/20 bg-cream shadow-[0_20px_44px_-16px_rgba(0,0,0,0.35)]"
                  }`}
                >
                  {isHighlighted && <CropMarks tone="dark" />}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${
                          isHighlighted ? "text-red-deep" : "text-crimson"
                        }`}
                      >
                        {tier.badge}
                      </span>
                    </div>
                    <h3 className="mt-2 font-editorial font-bold text-3xl text-ink">
                      {tier.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm ${
                        isHighlighted ? "text-ink/85" : "text-ink-muted"
                      }`}
                    >
                      {tier.subtitle}
                    </p>

                    <div className="mt-5 border-y border-ink/15 py-4">
                      <span
                        className={`font-mono text-4xl font-bold tabular-nums ${
                          isHighlighted ? "text-red-deep" : "text-crimson"
                        }`}
                      >
                        {formatRupiah(tier.price)}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm text-ink">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            className={`mt-1 shrink-0 ${
                              isHighlighted ? "text-red-deep" : "text-crimson"
                            }`}
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <MagneticButton
                      variant={isHighlighted ? "crimson" : "outline-ink"}
                      className="w-full"
                      wrapperClassName="block w-full"
                      onClick={() => openFlagshipCheckout(tier.mode)}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight size={15} weight="bold" />
                    </MagneticButton>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Step Training Flow Strip + Guarantee */}
          <div className="mt-10 grid grid-cols-1 gap-3 rounded-2xl border border-ink/15 bg-cream p-4 text-xs font-semibold text-ink sm:grid-cols-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crimson font-mono text-xs text-cream">
                1
              </span>
              <span>Pilih Buku + Training Online / Offline</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crimson font-mono text-xs text-cream">
                2
              </span>
              <span>Selesaikan Checkout &amp; Konfirmasi</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-deep font-mono text-xs text-gold">
                3
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UsersThree size={16} weight="bold" className="text-crimson" />
                Masuk Grup WA untuk Atur Jadwal Pelatihan
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-cream-muted">
            <ShieldCheck size={16} weight="bold" className="text-gold shrink-0" />
            <span>
              Garansi ganti buku baru jika rusak saat pengiriman · Admin resmi{" "}
              {SITE_CONFIG.whatsappDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. TEASER KATALOG KARYA LAIN + LEAD MAGNET
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative bg-cream bg-halftone-paper py-14 text-ink sm:py-18 border-b border-ink/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-ink/15 bg-paper p-7 sm:p-10 lg:grid-cols-12 lg:items-center shadow-[0_20px_48px_-18px_rgba(30,20,21,0.16)]">
            <div className="lg:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                Katalog Lengkap Karya Ust. Imat Ruhimat, M.M.
              </div>
              <h2 className="mt-2 font-editorial font-bold text-3xl text-ink sm:text-4xl">
                Butuh buku kurikulum Aqidah, Akhlak, atau Motivasi?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted max-w-[54ch]">
                Jelajahi {CATALOG_BOOKS.length} judul satuan lengkap (SD/MI
                Kelas 1–6, SMP/MTs Kelas 7–9, serta buku motivasi &amp; ibadah)
                yang dapat dipesan langsung tanpa paket pelatihan.
              </p>
              <div className="mt-6">
                <MagneticButton variant="crimson" href="/karya-lain">
                  <span>Buka Katalog Lengkap Karya Lain</span>
                  <ArrowRight size={16} weight="bold" />
                </MagneticButton>
              </div>
            </div>

            {/* Full-Bleed Mini Cover Preview Strip */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-5">
              {[
                CATALOG_BOOKS[0],
                CATALOG_BOOKS[2],
                CATALOG_BOOKS[4],
              ].map((item) => (
                <Link
                  key={item.id}
                  href="/karya-lain"
                  className="group relative aspect-[5/7] overflow-hidden rounded-xl border border-ink/15 shadow-md transition-transform duration-200 hover:-translate-y-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.frontImage}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LeadMagnetSection />
    </div>
  );
}
