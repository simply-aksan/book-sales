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
  RisoSticker,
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

const POSTCARD_STYLES = [
  "md:-rotate-1 shadow-[5px_5px_0_#EE5A3C]",
  "md:rotate-1 shadow-[5px_5px_0_#13625C]",
  "md:rotate-1 shadow-[5px_5px_0_#F3B43C]",
  "md:-rotate-1 shadow-[5px_5px_0_#13625C]",
];

export function HomeBookClient() {
  const { openCheckout } = useCheckout();

  const leftPillars = METHOD_PILLARS.filter((p) => p.side === "left");
  const rightPillars = METHOD_PILLARS.filter((p) => p.side === "right");
  const featuredReview =
    TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const otherReviews = TESTIMONIALS.filter((t) => t.id !== featuredReview.id);

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. SUNLIT RISO PRINT HERO (Warm Paper + Teal + Coral + Mustard)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative min-h-[100dvh] flex items-center bg-paper bg-halftone-paper text-ink pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
      >
        {/* Playful Riso Overprint Paper Cutouts */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Top-right warm mustard half-sun + teal arch */}
          <svg
            viewBox="0 0 640 640"
            className="hidden sm:block absolute -right-24 top-1/2 -translate-y-1/2 h-[540px] w-[540px] lg:h-[640px] lg:w-[640px]"
          >
            <g className="animate-float-a">
              <circle
                cx="350"
                cy="320"
                r="230"
                fill="#F3B43C"
                fillOpacity="0.28"
              />
            </g>
            <g className="animate-float-b">
              <path
                d="M170 460 V260 A160 160 0 0 1 490 260 V460 Z"
                fill="#13625C"
                fillOpacity="0.14"
              />
            </g>
            {/* Coral 4-point riso sparkles */}
            <path
              d="M108 156 L114 176 L134 182 L114 188 L108 208 L102 188 L82 182 L102 176 Z"
              fill="#EE5A3C"
              fillOpacity="0.72"
            />
            <path
              d="M540 500 L545 514 L559 519 L545 524 L540 538 L535 524 L521 519 L535 514 Z"
              fill="#13625C"
              fillOpacity="0.65"
            />
          </svg>

          {/* Subtle bottom-left coral crescent */}
          <svg
            viewBox="0 0 260 260"
            className="hidden lg:block absolute -left-24 bottom-8 h-[240px] w-[240px] opacity-20"
          >
            <circle cx="130" cy="130" r="110" fill="#EE5A3C" />
            <circle cx="155" cy="115" r="78" fill="#F4EBD6" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Narrative (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <RisoSticker tone="mustard" tilt="-rotate-2">
                <span>{FEATURED_BOOK.edition} · Metode 3-Jangkar</span>
              </RisoSticker>

              {/* Playful Interactive Fraunces Headline */}
              <h1 className="mt-5 font-editorial font-bold text-[2.75rem] leading-[0.98] tracking-[-0.025em] text-ink sm:text-6xl lg:text-[4.75rem]">
                <EditorialHoverText
                  text="Menghafal Al-Qur'an"
                  accentFirstLetter
                  hoverColor="text-coral"
                />
                <span className="block mt-1">
                  <span className="italic text-coral riso-shadow-mustard">
                    tanpa beban,
                  </span>{" "}
                  <EditorialHoverText
                    text="dengan peta yang jelas."
                    hoverColor="text-teal"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                {FEATURED_BOOK.tagline}
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="coral"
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
                  <ShoppingBagOpen size={18} weight="bold" />
                  <span>
                    Pesan Sekarang · {formatRupiah(FEATURED_BOOK.price)}
                  </span>
                </MagneticButton>

                <MagneticButton
                  variant="outline-ink"
                  href="#intip-isi"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <BookOpen size={18} weight="bold" />
                  <span>Intip Isi Buku</span>
                </MagneticButton>
              </div>

              {/* Author + Rating Pill Strip */}
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t-2 border-ink/12 pt-6 text-sm">
                <Link
                  href="/penulis"
                  className="group inline-flex items-center gap-2 text-ink hover:text-coral transition-colors"
                >
                  <UserCircle
                    size={21}
                    weight="fill"
                    className="text-teal"
                  />
                  <span>
                    Karya{" "}
                    <strong className="font-semibold underline decoration-coral decoration-2 underline-offset-4">
                      {AUTHOR_PROFILE.shortName}
                    </strong>
                  </span>
                </Link>

                <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream px-3 py-1 text-ink">
                  <span className="inline-flex items-center gap-0.5 text-coral">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={13} weight="fill" />
                    ))}
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {FEATURED_BOOK.rating} · {FEATURED_BOOK.reviewCount} ulasan
                  </span>
                </div>
              </div>

              {/* Single Clean Endorsement Card */}
              <blockquote className="mt-7 max-w-[48ch] rounded-r-2xl border-l-4 border-teal bg-cream/85 p-4 shadow-[4px_4px_0_rgba(19,98,92,0.18)]">
                <p className="font-editorial italic text-lg sm:text-xl leading-snug text-ink">
                  &ldquo;{HERO_ENDORSEMENTS[0].quote}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-deep">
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
              {/* Playful Scalloped Coral Riso Stamp */}
              <div className="absolute -top-2 right-2 sm:-top-5 sm:right-2 z-20 scale-90 sm:scale-100">
                <RotatingSeal
                  text="EDISI HARDCOVER · 3-JANGKAR · USTADZ IMAT · "
                  centerLabel="IV"
                  size={114}
                  tone="coral"
                />
              </div>

              <InteractiveBook3D
                book={FEATURED_BOOK}
                size="lg"
                allowFlip
                initialTiltY={-20}
                buttonTone="light"
              />

              <p className="mt-3 text-center font-mono text-[11px] text-ink-muted">
                Gerakkan kursor pada sampul atau klik untuk membalik buku
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. KINETIC RISO MARQUEE
         ================================================================= */}
      <KineticMarquee items={MARQUEE_ITEMS} />

      {/* =================================================================
          3. 6 PILLARS DIAGRAM (Deep Teal Surface + Mustard & Coral Badges)
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="relative bg-teal-deep bg-halftone-teal py-16 text-cream sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-bold text-4xl leading-[1.03] tracking-[-0.02em] text-cream sm:text-5xl lg:text-6xl">
                Enam pilar{" "}
                <span className="italic text-mustard">Metode 3-Jangkar</span> di
                dalam satu panduan utuh.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-cream-muted max-w-[46ch]">
                {FEATURED_BOOK.shortDescription}
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left 3 Pillars */}
            <div className="space-y-8 lg:col-span-4">
              {leftPillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="border-t border-cream/20 pt-5 transition-colors hover:border-mustard"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-editorial font-semibold text-2xl text-cream">
                      {pillar.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-ink bg-coral px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cream tabular-nums shadow-[2px_2px_0_#1D2B29]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Center 3D Book with Mustard/Coral Riso Rings */}
            <div className="relative flex flex-col items-center justify-center py-8 lg:col-span-4">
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
                  stroke="#F3B43C"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="122"
                  fill="#13625C"
                  fillOpacity="0.85"
                  stroke="#EE5A3C"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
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
                  className="border-t border-cream/20 pt-5 transition-colors hover:border-mustard"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-editorial font-semibold text-2xl text-cream">
                      {pillar.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-ink bg-mustard px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink tabular-nums shadow-[2px_2px_0_#1D2B29]">
                      0{idx + 4}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. HIGH-CONTRAST SPLIT OFFER BLOCK (Warm Paper-Deep + Cream)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative border-y-2 border-ink bg-paper-deep text-ink"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Moody Study Photography inside Riso Print Frame */}
            <div className="flex items-center justify-center p-6 sm:p-10 lg:col-span-6 lg:p-14">
              <div className="relative w-full overflow-hidden rounded-2xl border-2 border-ink bg-cream p-2.5 shadow-[8px_8px_0_#13625C]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/author-study.jpg"
                    alt="Suasana meja kajian dan edisi cetak buku tahfidz Ustadz Imat"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Hardcover Linen · {FEATURED_BOOK.pages} Hal.
                  </span>
                  <span className="rounded-full border border-ink bg-mustard px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink">
                    Bookpaper 72gsm
                  </span>
                </div>
              </div>
            </div>

            {/* Right Clean Cream Offer Panel */}
            <div className="relative flex flex-col justify-center border-t-2 border-ink bg-cream px-6 py-14 sm:px-12 lg:col-span-6 lg:border-t-0 lg:border-l-2 lg:px-16 lg:py-24">
              <CropMarks tone="dark" />

              <RisoSticker tone="coral" tilt="-rotate-1" className="self-start">
                <span>Edisi Cetak Terbatas · {FEATURED_BOOK.pages} Halaman</span>
              </RisoSticker>

              <h2 className="mt-5 font-editorial font-bold text-4xl leading-tight text-ink sm:text-5xl">
                {FEATURED_BOOK.title}:{" "}
                <span className="italic text-teal">
                  {FEATURED_BOOK.subtitle}
                </span>
              </h2>

              <div className="mt-5 flex items-center gap-2.5 text-sm">
                <span className="inline-flex items-center gap-0.5 text-coral">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} weight="fill" />
                  ))}
                </span>
                <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {FEATURED_BOOK.rating}/5 dari {FEATURED_BOOK.reviewCount}{" "}
                  pembaca terverifikasi
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-mono text-4xl font-bold text-coral tabular-nums">
                  {formatRupiah(FEATURED_BOOK.price)}
                </span>
                <span className="font-mono text-lg text-ink-muted/70 line-through tabular-nums">
                  {formatRupiah(FEATURED_BOOK.originalPrice)}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-muted max-w-[50ch]">
                {FEATURED_BOOK.backSynopsis}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="teal"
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
                  <ShoppingBagOpen size={18} weight="bold" />
                  <span>Pesan Paket Bundling</span>
                </MagneticButton>
                <a
                  href="#penawaran"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4 hover:text-coral transition-colors"
                >
                  <span>Lihat semua paket</span>
                  <ArrowRight size={15} weight="bold" />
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
          6. PRICING PACKAGES (Deep Teal Backdrop + Cream & Mustard Cards)
         ================================================================= */}
      <section
        id="penawaran"
        data-nav-tone="dark"
        className="relative bg-teal-deep bg-halftone-teal py-16 text-cream sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-bold text-4xl leading-[1.03] tracking-[-0.02em] text-cream sm:text-5xl lg:text-6xl">
                Pilih paket edisi{" "}
                <span className="italic text-mustard">yang paling sesuai</span>{" "}
                dengan kebutuhan Anda.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-cream-muted max-w-[46ch]">
                Semua paket bisa langsung dipesan lewat checkout interaktif
                dengan pilihan simulasi QRIS, Virtual Account, dan konfirmasi
                otomatis ke WhatsApp admin penerbit.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Personal (5 cols, Cream) & Bundling Tuntas (7 cols, Mustard) */}
            {PRICING_TIERS.slice(0, 2).map((tier) => {
              const isHighlighted = Boolean(tier.recommended);
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-2xl border-2 border-ink p-7 sm:p-9 text-ink ${
                    isHighlighted
                      ? "bg-mustard lg:col-span-7 shadow-[8px_8px_0_#EE5A3C]"
                      : "bg-cream lg:col-span-5 shadow-[6px_6px_0_#EE5A3C]"
                  }`}
                >
                  {isHighlighted && <CropMarks tone="dark" />}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial font-bold text-3xl sm:text-4xl text-ink">
                        {tier.name}
                      </h3>
                      {isHighlighted && (
                        <RisoSticker tone="coral" tilt="rotate-2">
                          <span>Paling Diminati</span>
                        </RisoSticker>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-sm ${
                        isHighlighted ? "text-ink/85" : "text-ink-muted"
                      }`}
                    >
                      {tier.subtitle}
                    </p>

                    <div className="mt-6 border-y-2 border-ink/15 py-5">
                      <div className="font-mono text-xs font-medium text-ink/80">
                        {tier.quantityLabel}
                      </div>
                      <div className="mt-2 flex items-baseline gap-3">
                        <span
                          className={`font-mono text-3xl sm:text-4xl font-bold tabular-nums ${
                            isHighlighted ? "text-teal-deep" : "text-coral"
                          }`}
                        >
                          {formatRupiah(tier.price)}
                        </span>
                        <span className="font-mono text-sm text-ink/55 line-through tabular-nums">
                          {formatRupiah(tier.originalPrice)}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-ink">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            className={`mt-1 shrink-0 ${
                              isHighlighted ? "text-teal-deep" : "text-coral"
                            }`}
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <MagneticButton
                      variant={isHighlighted ? "teal" : "coral"}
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
              <div className="relative rounded-2xl border-2 border-cream/35 bg-teal p-7 sm:p-9 lg:col-span-12 shadow-[6px_6px_0_#F3B43C]">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mustard">
                      Pengadaan Kolektif
                    </div>
                    <h3 className="mt-2 font-editorial font-bold text-3xl text-cream">
                      {PRICING_TIERS[2].name}
                    </h3>
                    <p className="mt-1.5 text-sm text-cream-muted">
                      {PRICING_TIERS[2].subtitle}
                    </p>
                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-mono text-3xl font-bold text-mustard tabular-nums">
                        {formatRupiah(PRICING_TIERS[2].price)}
                      </span>
                      <span className="font-mono text-sm text-cream-muted/70 line-through tabular-nums">
                        {formatRupiah(PRICING_TIERS[2].originalPrice)}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-cream-muted">
                      {PRICING_TIERS[2].quantityLabel}
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-3 text-sm text-cream/90 sm:grid-cols-2 lg:col-span-5">
                    {PRICING_TIERS[2].perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          weight="bold"
                          className="mt-1 shrink-0 text-mustard"
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="lg:col-span-3 lg:text-right">
                    <MagneticButton
                      variant="mustard"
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
          7. READER TESTIMONIALS POSTCARDS (Playful Riso Paper)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative bg-paper bg-halftone-paper py-16 text-ink sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-editorial font-bold text-4xl leading-[1.04] tracking-[-0.02em] text-ink sm:text-5xl">
              Suara para pembaca{" "}
              <span className="italic text-coral">&amp; pengajar tahfidz.</span>
            </h2>
            <RisoSticker tone="teal" tilt="rotate-1">
              <span>4.9 / 5.0 · 418 Ulasan Pembeli</span>
            </RisoSticker>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Featured Review Postcard */}
            <article className="relative flex flex-col justify-between rounded-2xl border-2 border-ink bg-teal p-8 text-cream lg:col-span-5 shadow-[6px_6px_0_#F3B43C]">
              <CropMarks tone="light" />
              <div>
                <Quotes
                  size={34}
                  weight="fill"
                  className="text-mustard"
                />
                <p className="mt-5 font-editorial text-2xl leading-relaxed text-cream sm:text-3xl">
                  &ldquo;{featuredReview.quote}&rdquo;
                </p>
              </div>
              <div className="mt-8 border-t border-cream/20 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-cream">
                    {featuredReview.name}
                  </div>
                  <div className="text-xs text-cream-muted">
                    {featuredReview.role} · {featuredReview.city}
                  </div>
                </div>
                <span className="inline-flex gap-0.5 text-mustard">
                  {Array.from({ length: featuredReview.rating }).map((_, i) => (
                    <Star key={i} size={14} weight="fill" />
                  ))}
                </span>
              </div>
            </article>

            {/* Playful Staggered Postcard Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {otherReviews.slice(0, 4).map((review, idx) => (
                <article
                  key={review.id}
                  className={`flex flex-col justify-between rounded-2xl border-2 border-ink bg-cream p-6 transition-transform duration-200 hover:rotate-0 ${
                    POSTCARD_STYLES[idx % POSTCARD_STYLES.length]
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-coral">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={13} weight="fill" />
                      ))}
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-ink/90">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-ink/12 pt-3">
                    <div className="text-sm font-semibold text-ink">
                      {review.name}
                    </div>
                    <div className="text-xs text-ink-muted">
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
          8. MULTI-BOOK SHOWCASE ("KARYA LAINNYA" — Riso Overprint Gallery)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative overflow-hidden border-y-2 border-ink bg-cream bg-halftone-paper py-16 text-ink sm:py-24 lg:py-32"
      >
        {/* Decorative Riso Overprint Geometric Backdrop */}
        <svg
          viewBox="0 0 800 420"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] max-w-none opacity-[0.16]"
        >
          <circle cx="240" cy="210" r="145" fill="#13625C" />
          <path
            d="M350 350 V165 A145 145 0 0 1 640 165 V350 Z"
            fill="#F3B43C"
          />
          <path
            d="M400 72 L420 155 L503 175 L420 195 L400 278 L380 195 L297 175 L380 155 Z"
            fill="none"
            stroke="#EE5A3C"
            strokeWidth="3"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="hidden h-0.5 flex-1 bg-ink/20 sm:block" />
            <h2 className="font-editorial font-bold text-4xl tracking-[-0.02em] text-ink sm:text-5xl text-center">
              Jelajahi seri{" "}
              <span className="italic text-coral">karya lainnya</span>
            </h2>
            <span className="hidden h-0.5 flex-1 bg-ink/20 sm:block" />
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
                  buttonTone="light"
                  initialTiltY={idx === 1 ? -14 : idx === 0 ? -22 : 18}
                />

                <h3 className="mt-4 font-editorial font-bold text-3xl text-ink">
                  {book.title}
                </h3>
                <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-ink-muted">
                  {book.subtitle}
                </p>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-mono text-lg font-bold text-coral tabular-nums">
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
                  className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink shadow-[3px_3px_0_#1D2B29] transition-all hover:bg-mustard active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                >
                  <ShoppingBagOpen size={15} weight="bold" />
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
