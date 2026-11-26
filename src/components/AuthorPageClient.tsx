"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookBookmark,
  MicrophoneStage,
  Quotes,
  ShoppingBagOpen,
} from "@phosphor-icons/react";
import {
  AUTHOR_PROFILE,
  FEATURED_BOOK,
  OTHER_BOOKS,
  formatRupiah,
} from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";
import {
  CropMarks,
  EditorialHoverText,
  MagneticButton,
  RotatingSeal,
} from "@/components/CreativePrimitives";
import { InteractiveBook3D } from "@/components/InteractiveBook3D";

export function AuthorPageClient() {
  const { openCheckout } = useCheckout();
  const allBooks = [FEATURED_BOOK, ...OTHER_BOOKS];

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. AUTHOR EDITORIAL HERO
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="relative bg-abyss bg-pattern-islamic-dark pt-24 pb-16 text-ivory sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Editorial Portrait / Study Visual (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl border border-ivory/15 bg-navy-surface p-3">
                <CropMarks tone="light" />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/author-study.jpg"
                    alt={`Ruang kajian dan naskah ${AUTHOR_PROFILE.fullName}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-transparent to-abyss/20"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-ivory/15 bg-abyss/85 px-4 py-3 backdrop-blur-md">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                      Ruang Penulis · Slot Foto Resmi
                    </div>
                    <p className="mt-1 text-xs text-ivory-muted">
                      Visual editorial sementara—siap diganti dengan potret resmi{" "}
                      {AUTHOR_PROFILE.shortName}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-8 -right-6 z-10">
                <RotatingSeal
                  text="BIOGRAFI PENULIS · 14 TAHUN · TAHFIDZ · "
                  centerLabel="UI"
                  size={108}
                  tone="gold"
                />
              </div>
            </motion.div>

            {/* Author Narrative (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 lg:pl-6"
            >
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
                {AUTHOR_PROFILE.role}
              </div>

              <h1 className="mt-4 font-editorial text-5xl leading-[1.0] tracking-[-0.02em] text-ivory sm:text-6xl">
                <EditorialHoverText
                  text={AUTHOR_PROFILE.fullName}
                  accentFirstLetter
                />
              </h1>

              <p className="mt-5 font-editorial italic text-2xl leading-snug text-gold-soft sm:text-3xl max-w-[34ch]">
                {AUTHOR_PROFILE.headline}
              </p>

              <p className="mt-6 text-base leading-relaxed text-ivory-muted max-w-[58ch]">
                {AUTHOR_PROFILE.leadParagraph}
              </p>

              {/* Editorial Key Figures (Border-divided, no card boxes) */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-y border-ivory/12 py-6 sm:grid-cols-4">
                {AUTHOR_PROFILE.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-editorial text-3xl text-gold tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-ivory-muted">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="gold"
                  href="#karya-penulis"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <BookBookmark size={18} weight="regular" />
                  <span>Lihat Daftar Karya</span>
                </MagneticButton>
                <MagneticButton
                  variant="outline-dark"
                  href="/kontak"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <MicrophoneStage size={18} weight="regular" />
                  <span>Undang Bedah Buku / Kajian</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. BIOGRAPHY ESSAY & VISION QUOTE (Warm Parchment Editorial)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="bg-parchment bg-pattern-parchment-lattice py-16 text-ink sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Sticky Pull Quote */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Quotes size={36} weight="fill" className="text-copper/75" />
                <blockquote className="mt-4 font-editorial italic text-3xl leading-[1.2] text-ink sm:text-4xl">
                  &ldquo;{AUTHOR_PROFILE.quote}&rdquo;
                </blockquote>
                <div className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-copper">
                  — {AUTHOR_PROFILE.fullName}
                </div>
              </div>
            </div>

            {/* Right Long-Form Biography */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-4xl text-ink sm:text-5xl leading-tight">
                Perjalanan lahirnya{" "}
                <span className="italic text-copper">Metode 3-Jangkar</span>
              </h2>
              <div className="mt-7 space-y-6 text-base leading-[1.85] text-ink/85 max-w-[64ch]">
                {AUTHOR_PROFILE.biographyParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-copper"
                        : ""
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. MILESTONES TIMELINE & SPEAKING TOPICS (Dark Navy Hairlines)
         ================================================================= */}
      <section className="bg-navy-surface bg-pattern-diamond-dark py-16 text-ivory sm:py-24 lg:py-32 border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Timeline */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-4xl text-ivory sm:text-5xl">
                Rekam jejak <span className="italic text-gold">pengabdian</span>
              </h2>

              <div className="mt-10 divide-y divide-ivory/12 border-y border-ivory/12">
                {AUTHOR_PROFILE.milestones.map((item) => (
                  <div
                    key={item.year}
                    className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12"
                  >
                    <div className="font-mono text-sm font-semibold text-gold tabular-nums sm:col-span-3">
                      {item.year}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-editorial text-2xl text-ivory">
                        {item.title}
                      </h3>
                      <div className="mt-1 font-mono text-xs uppercase tracking-wider text-ivory-muted">
                        {item.institution}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Speaking & Workshop Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-gold/30 bg-abyss p-8 sm:p-10">
                <CropMarks tone="light" />
                <MicrophoneStage size={30} weight="regular" className="text-gold" />
                <h3 className="mt-4 font-editorial text-3xl text-ivory leading-snug">
                  Undangan Bedah Buku &amp; Pelatihan Lembaga
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                  Tersedia untuk masjid, sekolah Islam terpadu, pesantren,
                  kampus, maupun komunitas pekerja yang ingin mengadakan sesi
                  praktik langsung.
                </p>

                <ul className="mt-6 space-y-3 border-t border-ivory/12 pt-6 text-sm text-ivory/85">
                  {AUTHOR_PROFILE.speakingTopics.map((topic) => (
                    <li key={topic} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/kontak"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-abyss transition-colors hover:bg-gold-soft active:scale-[0.98]"
                  >
                    <span>Ajukan Jadwal Kajian / Bedah Buku</span>
                    <ArrowRight size={16} weight="bold" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. COMPLETE BIBLIOGRAPHY SHELF
         ================================================================= */}
      <section
        id="karya-penulis"
        data-nav-tone="light"
        className="bg-parchment bg-pattern-parchment-lattice py-16 text-ink sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-4xl text-ink sm:text-5xl">
              Bibliografi lengkap{" "}
              <span className="italic text-copper">{AUTHOR_PROFILE.shortName}</span>
            </h2>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-copper/60 underline-offset-4 hover:text-copper"
            >
              <span>Kembali ke halaman buku utama</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
            {allBooks.map((book) => (
              <div
                key={book.id}
                className="flex flex-col items-center gap-6 rounded-2xl border border-ink/12 bg-[#FAF8F3] p-6 sm:flex-row sm:items-start sm:p-8"
              >
                <div className="shrink-0">
                  <InteractiveBook3D
                    book={book}
                    size="sm"
                    allowFlip={false}
                    initialTiltY={-18}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper">
                      {book.seriesTag} · {book.edition}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-3xl text-ink">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ink-muted">
                      {book.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {book.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-ink/10 pt-4 sm:justify-between">
                    <span className="font-mono text-base font-semibold text-ink tabular-nums">
                      {formatRupiah(book.price)}
                    </span>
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
                      className="inline-flex items-center gap-2 rounded-full bg-abyss px-4 py-2 text-xs font-semibold text-ivory hover:bg-navy-elevated active:scale-[0.98]"
                    >
                      <ShoppingBagOpen size={14} weight="regular" />
                      <span>Pesan Edisi Ini</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
