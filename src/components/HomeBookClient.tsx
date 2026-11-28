"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Quotes,
  ShoppingBagOpen,
  Star,
  UserCircle,
  UsersThree,
} from "@phosphor-icons/react";
import {
  AUTHOR_PROFILE,
  BOOK_ADVANTAGES,
  FLAGSHIP_BOOKS,
  FLAGSHIP_DUO_BUNDLE,
  OTHER_BOOKS,
  SITE_CONFIG,
  TARGET_AUDIENCE,
  TESTIMONIALS,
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
import { BookPreviewSection } from "@/components/BookPreviewSection";
import { LeadMagnetSection } from "@/components/LeadMagnetSection";

const MARQUEE_ITEMS = [
  "IMAT ACADEMY · AYAT LEARNING",
  "HAFAL AYATNYA, FAHAM ARTINYA",
  "BUKU SAJA RP60.000",
  "TRAINING ONLINE RP120.000",
  "TRAINING OFFLINE RP150.000",
];

const POSTCARD_STYLES = [
  "md:-rotate-1 shadow-[5px_5px_0_#C8282B]",
  "md:rotate-1 shadow-[5px_5px_0_#7E1418]",
];

export function HomeBookClient() {
  const { openCheckout } = useCheckout();
  const [heroBookIndex, setHeroBookIndex] = useState(0);

  const activeHeroBook = FLAGSHIP_BOOKS[heroBookIndex] ?? FLAGSHIP_BOOKS[0];
  const featuredReview =
    TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const otherReviews = TESTIMONIALS.filter((t) => t.id !== featuredReview.id);

  const openBookCheckout = (
    book: (typeof FLAGSHIP_BOOKS)[number],
    mode: PurchaseMode
  ) => {
    openCheckout({
      id: book.id,
      name: book.title,
      subtitle: book.subtitle,
      bookOnlyPrice: book.price,
      bookOnlyOriginalPrice: book.originalPrice,
      supportsTrainingBundle: true,
      onlineBundlePrice: book.onlineBundlePrice,
      offlineBundlePrice: book.offlineBundlePrice,
      defaultMode: mode,
      quantityLabel: "1 Eks. Buku",
    });
  };

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. STRAIGHT-TO-THE-POINT DOMINANT RED HERO
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="relative min-h-[100dvh] flex items-center bg-crimson bg-halftone-red text-cream pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
      >
        {/* Playful Riso Overprint Paper Cutouts */}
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
                fillOpacity="0.45"
              />
            </g>
            <g className="animate-float-b">
              <path
                d="M170 460 V260 A160 160 0 0 1 490 260 V460 Z"
                fill="#F2B63D"
                fillOpacity="0.22"
              />
            </g>
            <path
              d="M108 156 L114 176 L134 182 L114 188 L108 208 L102 188 L82 182 L102 176 Z"
              fill="#FFFBF4"
              fillOpacity="0.82"
            />
            <path
              d="M540 500 L545 514 L559 519 L545 524 L540 538 L535 524 L521 519 L535 514 Z"
              fill="#F2B63D"
              fillOpacity="0.85"
            />
          </svg>

          <svg
            viewBox="0 0 260 260"
            className="hidden lg:block absolute -left-24 bottom-8 h-[240px] w-[240px] opacity-25"
          >
            <circle cx="130" cy="130" r="110" fill="#7E1418" />
            <circle cx="155" cy="115" r="76" fill="#C8282B" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Direct-Response Pitch (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <RisoSticker tone="gold" tilt="-rotate-2">
                <span>
                  {SITE_CONFIG.brandName} · {SITE_CONFIG.brandSubline}
                </span>
              </RisoSticker>

              <h1 className="mt-5 font-editorial font-bold text-[2.6rem] leading-[0.98] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.5rem]">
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

              <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-cream/95 sm:text-lg">
                <strong>Buku Tahfizh Metode Ayat (Juz 30 &amp; Juz 29)</strong>{" "}
                mulai{" "}
                <strong className="text-gold font-bold">Rp60.000</strong>—bisa
                beli buku saja atau bundling{" "}
                <strong className="text-gold font-semibold">
                  Training Online / Offline
                </strong>{" "}
                masuk Grup WhatsApp peserta.
              </p>

              {/* Target Audience Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {TARGET_AUDIENCE.map((aud) => (
                  <span
                    key={aud}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cream/35 bg-red-deep/75 px-3 py-1 font-mono text-[11px] text-cream"
                  >
                    <Check size={12} weight="bold" className="text-gold" />
                    <span>{aud}</span>
                  </span>
                ))}
              </div>

              {/* CTA Row */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="gold"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                  onClick={() =>
                    openBookCheckout(activeHeroBook, "training-online")
                  }
                >
                  <ShoppingBagOpen size={18} weight="bold" />
                  <span>Pesan Buku / Training</span>
                </MagneticButton>

                <MagneticButton
                  variant="outline-cream"
                  href="#opsi-pembelian"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <GraduationCap size={18} weight="bold" />
                  <span>Lihat Harga &amp; Opsi Training</span>
                </MagneticButton>
              </div>

              {/* Author + Rating Bar */}
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-cream/25 pt-6 text-sm">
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

                <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-3 py-1 text-ink shadow-[2px_2px_0_#1E1415]">
                  <span className="inline-flex items-center gap-0.5 text-crimson">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={13} weight="fill" />
                    ))}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    Buku Rp60rb · Online Rp120rb · Offline Rp150rb
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Dual Flagship Book Switcher + 3D Stage (5 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center lg:col-span-5"
            >
              {/* Dual Book Selector Pills */}
              <div
                className="mb-3 inline-flex rounded-full border-2 border-ink bg-cream p-1 shadow-[3px_3px_0_#1E1415]"
                role="tablist"
                aria-label="Pilih seri buku utama Metode Ayat"
              >
                {FLAGSHIP_BOOKS.map((book, idx) => {
                  const active = idx === heroBookIndex;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHeroBookIndex(idx)}
                      className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? "bg-red-deep text-cream"
                          : "text-ink hover:bg-gold-soft/70"
                      }`}
                    >
                      {book.badge ?? `Seri ${idx + 1}`}
                    </button>
                  );
                })}
              </div>

              <div className="relative flex flex-col items-center">
                <div className="absolute -top-2 right-0 sm:-top-4 sm:right-0 z-20 scale-90 sm:scale-100">
                  <RotatingSeal
                    text="METODE AYAT · RP 60.000 · IMAT ACADEMY · "
                    centerLabel="60K"
                    size={112}
                    tone="gold"
                  />
                </div>

                <InteractiveBook3D
                  key={activeHeroBook.id}
                  book={activeHeroBook}
                  size="lg"
                  allowFlip
                  initialTiltY={-20}
                  buttonTone="dark"
                />
              </div>

              <p className="mt-2.5 text-center font-mono text-[11px] text-cream/90">
                {activeHeroBook.subtitle} · Klik sampul untuk membalik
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
          3. DUA BUKU UTAMA + 3 KEUNGGULAN BUKU METODE AYAT
         ================================================================= */}
      <section
        id="buku-utama"
        data-nav-tone="light"
        className="relative bg-paper bg-halftone-paper py-16 text-ink sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <RisoSticker tone="crimson" tilt="-rotate-1">
                <span>2 Buku Utama · Juz 30 &amp; Juz 29</span>
              </RisoSticker>
              <h2 className="mt-4 font-editorial font-bold text-4xl leading-[1.03] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
                Buku Panduan Menghafal{" "}
                <span className="italic text-crimson riso-shadow-gold">
                  Metode Ayat
                </span>
                .
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-[46ch]">
                Investasi terbaik untuk generasi Qur&apos;ani—tersedia seri Juz
                30 dan Juz 29 dengan opsi pembelian mandiri atau bundling
                training resmi.
              </p>
            </div>
          </div>

          {/* 3 Keunggulan Utama dari Poster */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BOOK_ADVANTAGES.map((adv) => (
              <div
                key={adv.number}
                className="rounded-2xl border-2 border-ink bg-cream p-6 shadow-[5px_5px_0_#C8282B]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-gold font-mono text-xs font-bold text-ink">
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

          {/* 2 Flagship Books Side by Side */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {FLAGSHIP_BOOKS.map((book, idx) => (
              <div
                key={book.id}
                className={`relative flex flex-col justify-between rounded-3xl border-2 border-ink bg-cream p-6 sm:p-8 ${
                  idx === 0
                    ? "shadow-[7px_7px_0_#C8282B]"
                    : "shadow-[7px_7px_0_#7E1418]"
                }`}
              >
                <CropMarks tone="dark" />
                <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                  <div className="shrink-0">
                    <InteractiveBook3D
                      book={book}
                      size="sm"
                      allowFlip={false}
                      initialTiltY={idx === 0 ? -18 : 18}
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <span className="inline-block rounded-full border border-ink bg-gold px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
                      {book.seriesTag}
                    </span>
                    <h3 className="mt-2.5 font-editorial font-bold text-3xl text-ink">
                      {book.title} ({book.badge})
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-crimson">
                      {book.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {book.tagline}
                    </p>

                    {/* 3-Tier Price Preview */}
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border-2 border-ink/15 bg-paper p-2.5 text-left">
                      <div>
                        <div className="font-mono text-[9px] uppercase text-ink-muted">
                          Buku Saja
                        </div>
                        <div className="font-mono text-sm font-bold text-ink tabular-nums">
                          {formatRupiah(book.price)}
                        </div>
                      </div>
                      <div className="border-l border-ink/15 pl-2">
                        <div className="font-mono text-[9px] font-semibold uppercase text-crimson">
                          + Online
                        </div>
                        <div className="font-mono text-sm font-bold text-crimson tabular-nums">
                          {formatRupiah(book.onlineBundlePrice ?? 120000)}
                        </div>
                      </div>
                      <div className="border-l border-ink/15 pl-2">
                        <div className="font-mono text-[9px] font-semibold uppercase text-red-deep">
                          + Offline
                        </div>
                        <div className="font-mono text-sm font-bold text-red-deep tabular-nums">
                          {formatRupiah(book.offlineBundlePrice ?? 150000)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explicit Action Buttons */}
                <div className="mt-6 grid grid-cols-1 gap-3 border-t-2 border-ink/12 pt-5 sm:grid-cols-2">
                  <MagneticButton
                    variant="outline-ink"
                    className="w-full"
                    wrapperClassName="block w-full"
                    onClick={() => openBookCheckout(book, "book-only")}
                  >
                    <BookOpen size={16} weight="bold" />
                    <span>Buku Saja · Rp60rb</span>
                  </MagneticButton>
                  <MagneticButton
                    variant="crimson"
                    className="w-full"
                    wrapperClassName="block w-full"
                    onClick={() => openBookCheckout(book, "training-online")}
                  >
                    <GraduationCap size={17} weight="bold" />
                    <span>Bundling + Training</span>
                  </MagneticButton>
                </div>
              </div>
            ))}
          </div>

          {/* Complete Duo Bundle Banner */}
          <div className="mt-8 rounded-3xl border-2 border-ink bg-gold p-6 sm:p-8 shadow-[7px_7px_0_#1E1415]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-red-deep">
                  Paket Lengkap 2 Buku (Juz 30 + Juz 29)
                </div>
                <h3 className="mt-1 font-editorial font-bold text-3xl text-ink">
                  {FLAGSHIP_DUO_BUNDLE.name}
                </h3>
                <p className="mt-1.5 text-sm text-ink/85">
                  Miliki kedua seri sekaligus—pilih buku fisik saja atau bundling
                  lengkap dengan Training Online / Offline &amp; Grup WA peserta.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 lg:col-span-6 lg:justify-end">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80">
                    2 Buku Saja: {formatRupiah(FLAGSHIP_DUO_BUNDLE.bookOnlyPrice)}
                  </div>
                  <div className="font-mono text-xl font-bold text-red-deep tabular-nums">
                    + Online {formatRupiah(FLAGSHIP_DUO_BUNDLE.onlineBundlePrice)}{" "}
                    · + Offline{" "}
                    {formatRupiah(FLAGSHIP_DUO_BUNDLE.offlineBundlePrice)}
                  </div>
                </div>
                <MagneticButton
                  variant="red-deep"
                  onClick={() =>
                    openCheckout({
                      id: FLAGSHIP_DUO_BUNDLE.id,
                      name: FLAGSHIP_DUO_BUNDLE.name,
                      subtitle: FLAGSHIP_DUO_BUNDLE.subtitle,
                      bookOnlyPrice: FLAGSHIP_DUO_BUNDLE.bookOnlyPrice,
                      supportsTrainingBundle: true,
                      onlineBundlePrice: FLAGSHIP_DUO_BUNDLE.onlineBundlePrice,
                      offlineBundlePrice:
                        FLAGSHIP_DUO_BUNDLE.offlineBundlePrice,
                      defaultMode: "training-online",
                      quantityLabel: FLAGSHIP_DUO_BUNDLE.quantityLabel,
                    })
                  }
                >
                  <span>Pesan Paket 2 Buku</span>
                  <ArrowRight size={16} weight="bold" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. PILIH JALUR PEMBELIAN: BUKU SAJA / ONLINE / OFFLINE
         ================================================================= */}
      <section
        id="opsi-pembelian"
        data-nav-tone="dark"
        className="relative border-y-2 border-ink bg-red-deep bg-halftone-red py-16 text-cream sm:py-24 lg:py-28"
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
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRAINING_TIERS.map((tier) => {
              const isHighlighted = Boolean(tier.recommended);
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-3xl border-2 border-ink p-7 sm:p-8 text-ink ${
                    isHighlighted
                      ? "bg-gold shadow-[8px_8px_0_#C8282B]"
                      : "bg-cream shadow-[6px_6px_0_#1E1415]"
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

                    <div className="mt-5 border-y-2 border-ink/15 py-4">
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
                      onClick={() => openBookCheckout(FLAGSHIP_BOOKS[0], tier.mode)}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight size={15} weight="bold" />
                    </MagneticButton>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Step Training Flow Strip */}
          <div className="mt-10 grid grid-cols-1 gap-3 rounded-2xl border-2 border-ink bg-cream p-4 text-xs font-semibold text-ink sm:grid-cols-3 shadow-[5px_5px_0_#1E1415]">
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
        </div>
      </section>

      {/* =================================================================
          5. KONTEN PROMOSI REAL: VIDEO PENJELASAN & POSTER KATALOG
         ================================================================= */}
      <section
        id="promo"
        data-nav-tone="light"
        className="relative bg-cream bg-halftone-paper py-16 text-ink sm:py-24 lg:py-28 border-b-2 border-ink"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <RisoSticker tone="gold" tilt="-rotate-1">
                <span>Video Penjelasan &amp; Info Promo</span>
              </RisoSticker>
              <h2 className="mt-4 font-editorial font-bold text-4xl leading-[1.04] tracking-[-0.02em] text-ink sm:text-5xl">
                Simak penjelasan{" "}
                <span className="italic text-crimson">Metode Ayat</span> secara
                langsung.
              </h2>
            </div>
            <p className="max-w-[40ch] text-sm leading-relaxed text-ink-muted">
              Tonton video pengenalan buku panduan menghafal Al-Qur&apos;an
              Metode Ayat serta cek poster rincian keunggulan &amp; katalognya.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Real Video Player (7 cols) */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-paper p-4 sm:p-6 lg:col-span-7 shadow-[7px_7px_0_#C8282B]">
              <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ink">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/metode%20ayat%20harga.jpeg"
                  className="aspect-video w-full object-contain bg-ink"
                >
                  <source
                    src="/videos/metode%20ayat%20penjelasan.mp4"
                    type="video/mp4"
                  />
                  Browser Anda belum mendukung pemutar video HTML5.
                </video>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-crimson">
                  Video Penjelasan Resmi · Metode Ayat
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  Order WA: {SITE_CONFIG.whatsappDisplay}
                </span>
              </div>
              <h3 className="mt-2 font-editorial font-bold text-2xl sm:text-3xl text-ink">
                Mengapa Metode Ayat Mudah Diterapkan di Sekolah &amp; Rumah
                Tahfizh?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Dilengkapi panduan mengajar, kriteria guru dan siswa, terjemah
                perkata, serta penilaian hafalan yang terukur.
              </p>
            </div>

            {/* Real Posters Column (5 cols) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:col-span-5">
              {/* Poster 1: Promo Metode Ayat Rp60.000 */}
              <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_#7E1418]">
                <div className="flex items-center gap-4">
                  <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-ink bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/metode%20ayat%20harga.jpeg"
                      alt="Poster Harga Buku Panduan Menghafal Al-Qur'an Metode Ayat Rp60.000"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="rounded-full border border-ink bg-gold px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink">
                      Poster Resmi
                    </span>
                    <h3 className="mt-2 font-editorial font-bold text-xl text-ink">
                      Hanya Rp60.000,-
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Cocok untuk Sekolah Islam, TPA, Rumah Tahfizh, dan Guru
                      Privat.
                    </p>
                  </div>
                </div>
              </div>

              {/* Poster 2: Katalog Buku & Harga */}
              <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-gold-soft/75 p-5 shadow-[6px_6px_0_#C8282B]">
                <div className="flex items-center gap-4">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border-2 border-ink bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/katalog%20buku%20dan%20harga.jpeg"
                      alt="Katalog lengkap buku karya Ust. Imat Ruhimat"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="rounded-full border border-ink bg-crimson px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-cream">
                      Katalog Lengkap
                    </span>
                    <h3 className="mt-2 font-editorial font-bold text-xl text-ink">
                      Koleksi Karya Lainnya
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Buku Aqidah SD, Adab &amp; Akhlak SMP, Wudhu Nabi, hingga
                      Andai Ini Ramadhan Terakhirku.
                    </p>
                    <Link
                      href="/karya-lain"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-red-deep underline decoration-crimson underline-offset-4 hover:text-crimson"
                    >
                      <span>Buka Katalog Karya Lain</span>
                      <ArrowRight size={13} weight="bold" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. INTERACTIVE "INTIP ISI BUKU" SPECIMEN READER
         ================================================================= */}
      <BookPreviewSection />

      {/* =================================================================
          7. KOMENTAR PARA USTADZ (Real Endorsements from Back Cover)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative border-t-2 border-ink/15 bg-paper bg-halftone-paper py-16 text-ink sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-editorial font-bold text-4xl leading-[1.04] tracking-[-0.02em] text-ink sm:text-5xl">
              Komentar para{" "}
              <span className="italic text-crimson">ustadz &amp; pengajar.</span>
            </h2>
            <RisoSticker tone="red-deep" tilt="rotate-1">
              <span>Testimoni Resmi Sampul Belakang</span>
            </RisoSticker>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Featured Endorsement */}
            <article className="relative flex flex-col justify-between rounded-2xl border-2 border-ink bg-red-deep p-8 text-cream lg:col-span-6 shadow-[6px_6px_0_#F2B63D]">
              <CropMarks tone="light" />
              <div>
                <Quotes size={34} weight="fill" className="text-gold" />
                <p className="mt-5 font-editorial text-xl leading-relaxed text-cream sm:text-2xl">
                  &ldquo;{featuredReview.quote}&rdquo;
                </p>
              </div>
              <div className="mt-8 border-t border-cream/20 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-cream">
                    {featuredReview.name}
                  </div>
                  <div className="text-xs text-cream-muted">
                    {featuredReview.city}
                  </div>
                </div>
                <span className="inline-flex gap-0.5 text-gold">
                  {Array.from({ length: featuredReview.rating }).map((_, i) => (
                    <Star key={i} size={14} weight="fill" />
                  ))}
                </span>
              </div>
            </article>

            {/* 2 Scholarly Endorsement Postcards */}
            <div className="grid grid-cols-1 gap-6 lg:col-span-6">
              {otherReviews.map((review, idx) => (
                <article
                  key={review.id}
                  className={`flex flex-col justify-between rounded-2xl border-2 border-ink bg-cream p-6 transition-transform duration-200 hover:rotate-0 ${
                    POSTCARD_STYLES[idx % POSTCARD_STYLES.length]
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-crimson">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={13} weight="fill" />
                      ))}
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-ink/90">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-ink/12 pt-3 flex items-center justify-between">
                    <div className="text-sm font-semibold text-ink">
                      {review.name}
                    </div>
                    <div className="text-xs text-ink-muted">{review.city}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. TEASER CALLOUT MENUJU /karya-lain (Karya Tanpa Pelatihan)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative border-y-2 border-ink bg-cream bg-halftone-paper py-14 text-ink sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-3xl border-2 border-ink bg-paper p-7 sm:p-10 lg:flex-row lg:items-center shadow-[6px_6px_0_#7E1418]">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                Koleksi Buku Lainnya · Di Luar Paket Training
              </div>
              <h2 className="mt-2 font-editorial font-bold text-3xl text-ink sm:text-4xl">
                Mencari karya tulis beliau yang lain?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Tersedia juga seri{" "}
                <strong className="text-ink">
                  {OTHER_BOOKS.map((b) => b.title).join(", ")}
                </strong>
                , Fikih Praktis Wudhu Nabi, dan Doa Harian sebagai edisi mandiri
                tanpa paket pelatihan.
              </p>
            </div>

            <div className="shrink-0">
              <MagneticButton variant="crimson" href="/karya-lain">
                <span>Lihat Semua Karya Lainnya</span>
                <ArrowRight size={16} weight="bold" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. LEAD MAGNET — FREE CHAPTER 1 PDF
         ================================================================= */}
      <LeadMagnetSection />
    </div>
  );
}
