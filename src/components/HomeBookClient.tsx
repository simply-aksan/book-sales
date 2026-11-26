"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  Quotes,
  ShoppingBagOpen,
  Star,
  UserCircle,
} from "@phosphor-icons/react";
import {
  AUTHOR_PROFILE,
  FEATURED_BOOK,
  HERO_ENDORSEMENTS,
  METHOD_PILLARS,
  OTHER_BOOKS,
  PRICING_TIERS,
  TESTIMONIALS,
  formatRupiah,
} from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";
import {
  CropMarks,
  EditorialHoverText,
  KineticMarquee,
  MagneticButton,
  RotatingSeal,
} from "@/components/CreativePrimitives";
import { InteractiveBook3D } from "@/components/InteractiveBook3D";
import { BookPreviewSection } from "@/components/BookPreviewSection";
import { LeadMagnetSection } from "@/components/LeadMagnetSection";

const MARQUEE_ITEMS = [
  "METODE 3-JANGKAR",
  "268 HALAMAN HARDCOVER LINEN",
  "ROTASI MUROJA'AH 7-3-1",
  "418+ ULASAN PEMBACA 4.9/5",
  "COCOK UNTUK PEKERJA & KELUARGA",
  "PENGIRIMAN SELURUH INDONESIA",
];

export function HomeBookClient() {
  const { openCheckout } = useCheckout();

  const leftPillars = METHOD_PILLARS.filter((p) => p.side === "left");
  const rightPillars = METHOD_PILLARS.filter((p) => p.side === "right");
  const featuredReview = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const otherReviews = TESTIMONIALS.filter((t) => t.id !== featuredReview.id);

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. LITERARY DARK HERO STAGE (Ref 2 & Ref 3 + Playful Creative Dev)
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="relative min-h-[100dvh] flex items-center bg-abyss bg-pattern-islamic-dark pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
      >
        {/* Atmospheric Manuscript Backdrop + Architectural Compass Rings */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/hero-atmosphere.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50 mix-blend-lighten"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 72% 48%, rgba(214,165,91,0.14) 0%, rgba(11,19,30,0.62) 52%, rgba(11,19,30,0.92) 100%)",
            }}
          />
          {/* Decorative Large Editorial Astrolabe Arcs behind 3D Book */}
          <svg
            viewBox="0 0 640 640"
            className="hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 h-[640px] w-[640px] opacity-30"
          >
            <circle
              cx="320"
              cy="320"
              r="290"
              fill="none"
              stroke="#D6A55B"
              strokeWidth="0.75"
              strokeDasharray="4 8"
            />
            <circle
              cx="320"
              cy="320"
              r="225"
              fill="none"
              stroke="#D6A55B"
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
            <rect
              x="160"
              y="160"
              width="320"
              height="320"
              fill="none"
              stroke="#D6A55B"
              strokeWidth="0.6"
              strokeOpacity="0.45"
              transform="rotate(45 320 320)"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Narrative (7 cols) — Decluttered & Airy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              {/* Playful Interactive Headline */}
              <h1 className="font-editorial text-[2.75rem] leading-[0.98] tracking-[-0.02em] text-ivory sm:text-6xl lg:text-[4.85rem]">
                <EditorialHoverText
                  text="Menghafal Al-Qur'an"
                  accentFirstLetter
                />
                <span className="block mt-1">
                  <span className="italic text-gold">tanpa beban,</span>{" "}
                  <EditorialHoverText text="dengan peta yang jelas." />
                </span>
              </h1>

              <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-ivory-muted sm:text-lg">
                {FEATURED_BOOK.tagline}
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="gold"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                  onClick={() =>
                    openCheckout({
                      id: FEATURED_BOOK.id,
                      name: FEATURED_BOOK.title,
                      subtitle: "Edisi Hardcover Utama",
                      price: FEATURED_BOOK.price,
                      originalPrice: FEATURED_BOOK.originalPrice,
                      quantityLabel: "1 Eks. Hardcover Jejak Ayat",
                    })
                  }
                >
                  <ShoppingBagOpen size={18} weight="regular" />
                  <span>
                    Pesan Sekarang · {formatRupiah(FEATURED_BOOK.price)}
                  </span>
                </MagneticButton>

                <MagneticButton
                  variant="outline-dark"
                  href="#intip-isi"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <BookOpen size={18} weight="regular" />
                  <span>Intip Isi Buku</span>
                </MagneticButton>
              </div>

              {/* Single Clean Author + Rating Line */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ivory/12 pt-6 text-sm">
                <Link
                  href="/penulis"
                  className="group inline-flex items-center gap-2.5 text-ivory hover:text-gold transition-colors"
                >
                  <UserCircle
                    size={20}
                    weight="regular"
                    className="text-gold"
                  />
                  <span>
                    Karya{" "}
                    <strong className="font-semibold underline decoration-gold/45 underline-offset-4 group-hover:decoration-gold">
                      {AUTHOR_PROFILE.shortName}
                    </strong>
                  </span>
                </Link>

                <div className="inline-flex items-center gap-2 text-ivory-muted">
                  <span className="inline-flex items-center gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={14} weight="fill" />
                    ))}
                  </span>
                  <span className="font-mono text-xs tabular-nums">
                    {FEATURED_BOOK.rating} · {FEATURED_BOOK.reviewCount} ulasan
                  </span>
                </div>
              </div>

              {/* Single Focused Endorsement Quote (clean, uncrowded) */}
              <blockquote className="mt-7 max-w-[48ch] border-l border-gold/45 pl-4">
                <p className="font-editorial italic text-xl leading-snug text-ivory/90">
                  &ldquo;{HERO_ENDORSEMENTS[0].quote}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-soft">
                  — {HERO_ENDORSEMENTS[0].author}
                </footer>
              </blockquote>
            </motion.div>

            {/* Right Interactive 3D Hardcover Showcase (5 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center lg:col-span-5"
            >
              {/* Playful Graphic Rotating Stamp */}
              <div className="absolute -top-2 right-2 sm:-top-5 sm:right-2 z-20 scale-90 sm:scale-100">
                <RotatingSeal
                  text="EDISI HARDCOVER · 3-JANGKAR · USTADZ IMAT · "
                  centerLabel="IV"
                  size={112}
                  tone="gold"
                />
              </div>

              <InteractiveBook3D
                book={FEATURED_BOOK}
                size="lg"
                allowFlip
                initialTiltY={-22}
              />

              <p className="mt-3 text-center font-mono text-[11px] text-ivory-muted/75">
                Gerakkan kursor pada sampul atau klik untuk membalik buku
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. KINETIC EDITORIAL MARQUEE
         ================================================================= */}
      <KineticMarquee items={MARQUEE_ITEMS} />

      {/* =================================================================
          3. BOOK SPECIMEN FEATURES DIAGRAM (Ref 1 Layout on Warm Parchment)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative bg-parchment bg-pattern-parchment-lattice py-16 text-ink sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-4xl leading-[1.03] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
                Enam pilar{" "}
                <span className="italic text-copper">Metode 3-Jangkar</span> di
                dalam satu panduan utuh.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-ink-muted max-w-[46ch]">
                {FEATURED_BOOK.shortDescription}
              </p>
            </div>
          </div>

          {/* Left Callouts — Center 3D Book Specimen — Right Callouts */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left 3 Pillars */}
            <div className="space-y-8 lg:col-span-4">
              {leftPillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="border-t border-ink/15 pt-5 transition-colors hover:border-copper"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl text-ink">
                      {pillar.title}
                    </h3>
                    <span className="font-mono text-[11px] text-copper tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Center 3D Book with Graphic Compass Rings */}
            <div className="relative flex flex-col items-center justify-center py-8 lg:col-span-4">
              {/* Crisp Vector Compass Geometry */}
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[360px] sm:w-[360px]"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="158"
                  fill="none"
                  stroke="#0B131E"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="122"
                  fill="#E6E0D4"
                  fillOpacity="0.55"
                />
                <line
                  x1="10"
                  y1="180"
                  x2="350"
                  y2="180"
                  stroke="#0B131E"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
                <line
                  x1="180"
                  y1="10"
                  x2="180"
                  y2="350"
                  stroke="#0B131E"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
              </svg>

              <InteractiveBook3D
                book={FEATURED_BOOK}
                size="md"
                allowFlip={false}
                initialTiltY={-16}
                className="relative z-10"
              />
            </div>

            {/* Right 3 Pillars */}
            <div className="space-y-8 lg:col-span-4">
              {rightPillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="border-t border-ink/15 pt-5 transition-colors hover:border-copper"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl text-ink">
                      {pillar.title}
                    </h3>
                    <span className="font-mono text-[11px] text-copper tabular-nums">
                      0{idx + 4}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. HIGH-CONTRAST SPLIT OFFER BLOCK (Directly Inspired by Ref 1)
         ================================================================= */}
      <section className="relative bg-abyss text-ivory">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Moody Study Photography */}
            <div className="relative min-h-[340px] sm:min-h-[440px] lg:col-span-6">
              <Image
                src="/images/author-study.jpg"
                alt="Suasana meja kajian dan edisi cetak buku tahfidz Ustadz Imat"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-abyss/20 to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div className="rounded-xl border border-ivory/15 bg-abyss/80 px-4 py-3 backdrop-blur-md">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    Spesifikasi Cetak
                  </div>
                  <div className="mt-1 text-xs text-ivory">
                    {FEATURED_BOOK.format}
                  </div>
                </div>
              </div>
            </div>

            {/* Right High-Contrast Offer Panel */}
            <div className="relative flex flex-col justify-center bg-navy-surface bg-pattern-diamond-dark px-6 py-14 sm:px-12 lg:col-span-6 lg:px-16 lg:py-24">
              <CropMarks tone="light" />

              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">
                <span>Edisi Cetak Terbatas</span>
                <span>·</span>
                <span>{FEATURED_BOOK.pages} Halaman</span>
              </div>

              <h2 className="mt-4 font-editorial text-4xl leading-tight text-ivory sm:text-5xl">
                {FEATURED_BOOK.title}:{" "}
                <span className="italic text-gold">
                  {FEATURED_BOOK.subtitle}
                </span>
              </h2>

              <div className="mt-5 flex items-center gap-2.5 text-sm">
                <span className="inline-flex items-center gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} weight="fill" />
                  ))}
                </span>
                <span className="font-mono text-xs text-ivory-muted tabular-nums">
                  {FEATURED_BOOK.rating}/5 dari {FEATURED_BOOK.reviewCount}{" "}
                  pembaca terverifikasi
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-mono text-4xl font-semibold text-gold tabular-nums">
                  {formatRupiah(FEATURED_BOOK.price)}
                </span>
                <span className="font-mono text-lg text-ivory-muted/65 line-through tabular-nums">
                  {formatRupiah(FEATURED_BOOK.originalPrice)}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ivory-muted max-w-[50ch]">
                {FEATURED_BOOK.backSynopsis}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="gold"
                  onClick={() =>
                    openCheckout({
                      id: PRICING_TIERS[1].id,
                      name: PRICING_TIERS[1].name,
                      subtitle: PRICING_TIERS[1].quantityLabel,
                      price: PRICING_TIERS[1].price,
                      originalPrice: PRICING_TIERS[1].originalPrice,
                    })
                  }
                >
                  <ShoppingBagOpen size={18} weight="regular" />
                  <span>Pesan Paket Bundling</span>
                </MagneticButton>
                <a
                  href="#penawaran"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory hover:text-gold transition-colors"
                >
                  <span>Lihat semua paket</span>
                  <ArrowRight size={15} weight="regular" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. INTERACTIVE "INTIP ISI BUKU" SPECIMEN READER
         ================================================================= */}
      <BookPreviewSection />

      {/* =================================================================
          6. PRICING PACKAGES (Conversion Tiers)
         ================================================================= */}
      <section
        id="penawaran"
        className="relative bg-abyss bg-pattern-islamic-dark py-16 text-ivory sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-4xl leading-[1.03] tracking-[-0.02em] text-ivory sm:text-5xl lg:text-6xl">
                Pilih paket edisi{" "}
                <span className="italic text-gold">yang paling sesuai</span>{" "}
                dengan kebutuhan Anda.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-ivory-muted max-w-[46ch]">
                Semua paket bisa langsung dipesan lewat checkout interaktif
                dengan pilihan simulasi QRIS, Virtual Account, dan konfirmasi
                otomatis ke WhatsApp admin penerbit.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Personal (5 cols) & Bundling Tuntas (7 cols) */}
            {PRICING_TIERS.slice(0, 2).map((tier) => {
              const isHighlighted = Boolean(tier.recommended);
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-9 ${
                    isHighlighted
                      ? "border-gold/70 bg-navy-elevated lg:col-span-7 shadow-[0_28px_60px_-28px_rgba(214,165,91,0.3)]"
                      : "border-ivory/12 bg-navy-surface lg:col-span-5"
                  }`}
                >
                  {isHighlighted && <CropMarks tone="light" />}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial text-3xl sm:text-4xl text-ivory">
                        {tier.name}
                      </h3>
                      {isHighlighted && (
                        <span className="rounded-full bg-gold px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-abyss">
                          Paling Diminati
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-ivory-muted">
                      {tier.subtitle}
                    </p>

                    <div className="mt-6 border-y border-ivory/12 py-5">
                      <div className="font-mono text-xs text-ivory-muted/80">
                        {tier.quantityLabel}
                      </div>
                      <div className="mt-2 flex items-baseline gap-3">
                        <span className="font-mono text-3xl sm:text-4xl font-semibold text-gold tabular-nums">
                          {formatRupiah(tier.price)}
                        </span>
                        <span className="font-mono text-sm text-ivory-muted/60 line-through tabular-nums">
                          {formatRupiah(tier.originalPrice)}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-ivory/85">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            className="mt-1 shrink-0 text-gold"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <MagneticButton
                      variant={isHighlighted ? "gold" : "outline-dark"}
                      className="w-full"
                      onClick={() =>
                        openCheckout({
                          id: tier.id,
                          name: tier.name,
                          subtitle: tier.quantityLabel,
                          price: tier.price,
                          originalPrice: tier.originalPrice,
                          quantityLabel: tier.quantityLabel,
                        })
                      }
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight size={15} weight="bold" />
                    </MagneticButton>
                  </div>
                </div>
              );
            })}

            {/* Institutional / Pesantren Horizontal Banner (12 cols) */}
            {PRICING_TIERS[2] && (
              <div className="relative rounded-2xl border border-ivory/14 bg-navy-surface p-7 sm:p-9 lg:col-span-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                      Pengadaan Kolektif
                    </div>
                    <h3 className="mt-2 font-editorial text-3xl text-ivory">
                      {PRICING_TIERS[2].name}
                    </h3>
                    <p className="mt-1.5 text-sm text-ivory-muted">
                      {PRICING_TIERS[2].subtitle}
                    </p>
                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-mono text-3xl font-semibold text-gold tabular-nums">
                        {formatRupiah(PRICING_TIERS[2].price)}
                      </span>
                      <span className="font-mono text-sm text-ivory-muted/60 line-through tabular-nums">
                        {formatRupiah(PRICING_TIERS[2].originalPrice)}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-ivory-muted/80">
                      {PRICING_TIERS[2].quantityLabel}
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-3 text-sm text-ivory/85 sm:grid-cols-2 lg:col-span-5">
                    {PRICING_TIERS[2].perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          weight="bold"
                          className="mt-1 shrink-0 text-gold"
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="lg:col-span-3 lg:text-right">
                    <MagneticButton
                      variant="outline-dark"
                      className="w-full"
                      onClick={() =>
                        openCheckout({
                          id: PRICING_TIERS[2].id,
                          name: PRICING_TIERS[2].name,
                          subtitle: PRICING_TIERS[2].quantityLabel,
                          price: PRICING_TIERS[2].price,
                          originalPrice: PRICING_TIERS[2].originalPrice,
                          quantityLabel: PRICING_TIERS[2].quantityLabel,
                        })
                      }
                    >
                      <span>{PRICING_TIERS[2].ctaLabel}</span>
                      <ArrowRight size={15} weight="bold" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          7. READER TESTIMONIALS WALL (Asymmetric Bento Editorial)
         ================================================================= */}
      <section className="relative border-t border-ivory/10 bg-navy-surface bg-pattern-diamond-dark py-16 text-ivory sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-editorial text-4xl leading-[1.04] tracking-[-0.02em] text-ivory sm:text-5xl">
              Suara para pembaca{" "}
              <span className="italic text-gold">&amp; pengajar tahfidz.</span>
            </h2>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ivory-muted">
              Rata-rata 4.9 / 5.0 · 418 Ulasan Pembeli
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Featured Review */}
            <article className="relative flex flex-col justify-between rounded-2xl border border-gold/30 bg-abyss p-8 lg:col-span-5">
              <CropMarks tone="light" />
              <div>
                <Quotes
                  size={34}
                  weight="fill"
                  className="text-gold/65"
                />
                <p className="mt-5 font-editorial text-2xl leading-relaxed text-ivory sm:text-3xl">
                  &ldquo;{featuredReview.quote}&rdquo;
                </p>
              </div>
              <div className="mt-8 border-t border-ivory/12 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-ivory">
                    {featuredReview.name}
                  </div>
                  <div className="text-xs text-ivory-muted">
                    {featuredReview.role} · {featuredReview.city}
                  </div>
                </div>
                <span className="inline-flex gap-0.5 text-gold">
                  {Array.from({ length: featuredReview.rating }).map((_, i) => (
                    <Star key={i} size={14} weight="fill" />
                  ))}
                </span>
              </div>
            </article>

            {/* Staggered Reviews Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {otherReviews.slice(0, 4).map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-ivory/10 bg-abyss/75 p-6"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-gold">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={13} weight="fill" />
                      ))}
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-ivory/85">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-ivory/10 pt-3">
                    <div className="text-sm font-medium text-ivory">
                      {review.name}
                    </div>
                    <div className="text-xs text-ivory-muted">
                      {review.role} · {review.city}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. MULTI-BOOK SHOWCASE ("KARYA LAINNYA" — Ref 3 Bardugo Gallery)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative overflow-hidden bg-parchment bg-pattern-parchment-lattice py-16 text-ink sm:py-24 lg:py-32 border-b border-ink/10"
      >
        {/* Decorative Ornamental Rosette Backdrop ala Ref 3 */}
        <svg
          viewBox="0 0 800 420"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] max-w-none opacity-[0.14]"
        >
          <g fill="none" stroke="#874826" strokeWidth="1">
            <circle cx="400" cy="210" r="190" strokeDasharray="5 7" />
            <circle cx="400" cy="210" r="145" />
            <rect
              x="295"
              y="105"
              width="210"
              height="210"
              transform="rotate(45 400 210)"
            />
            <rect x="295" y="105" width="210" height="210" />
            <circle cx="170" cy="210" r="85" strokeOpacity="0.65" />
            <circle cx="630" cy="210" r="85" strokeOpacity="0.65" />
          </g>
        </svg>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Divided Header ala Ref 3 */}
          <div className="flex items-center gap-6">
            <span className="hidden h-px flex-1 bg-ink/20 sm:block" />
            <h2 className="font-editorial text-4xl tracking-[-0.02em] text-ink sm:text-5xl text-center">
              Jelajahi seri <span className="italic text-copper">karya lainnya</span>
            </h2>
            <span className="hidden h-px flex-1 bg-ink/20 sm:block" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-ink-muted">
            Selain buku utama <em>{FEATURED_BOOK.title}</em>, tersedia tiga
            edisi pendamping untuk memperdalam muroja&apos;ah dan memetakan ayat
            serupa.
          </p>

          {/* 3-Book Interactive 3D Shelf */}
          <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
            {OTHER_BOOKS.map((book, idx) => (
              <div
                key={book.id}
                className="flex flex-col items-center text-center"
              >
                <InteractiveBook3D
                  book={book}
                  size="sm"
                  allowFlip
                  initialTiltY={idx === 1 ? -14 : idx === 0 ? -22 : 18}
                />

                <h3 className="mt-4 font-editorial text-3xl text-ink">
                  {book.title}
                </h3>
                <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-ink-muted">
                  {book.subtitle}
                </p>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-mono text-lg font-semibold text-ink tabular-nums">
                    {formatRupiah(book.price)}
                  </span>
                  <span className="font-mono text-xs text-ink-muted/70 line-through tabular-nums">
                    {formatRupiah(book.originalPrice)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openCheckout({
                      id: book.id,
                      name: book.title,
                      subtitle: book.subtitle,
                      price: book.price,
                      originalPrice: book.originalPrice,
                      quantityLabel: `1 Eks. ${book.title}`,
                    })
                  }
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-abyss hover:border-abyss hover:text-ivory active:scale-[0.98]"
                >
                  <ShoppingBagOpen size={15} weight="regular" />
                  <span>Pesan Buku Ini</span>
                </button>
              </div>
            ))}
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
