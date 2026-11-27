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
  RisoSticker,
  RotatingSeal,
} from "@/components/CreativePrimitives";
import { InteractiveBook3D } from "@/components/InteractiveBook3D";

const MILESTONE_PILL_STYLES = [
  "bg-coral text-cream",
  "bg-teal text-cream",
  "bg-mustard text-ink",
  "bg-ink text-cream",
];

export function AuthorPageClient() {
  const { openCheckout } = useCheckout();
  const allBooks = [FEATURED_BOOK, ...OTHER_BOOKS];

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. AUTHOR RISO EDITORIAL HERO (Warm Paper)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative bg-paper bg-halftone-paper pt-24 pb-16 text-ink sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Editorial Portrait / Study Visual inside Riso Print Frame (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-cream p-3 shadow-[8px_8px_0_#13625C] sm:-rotate-1">
                <CropMarks tone="dark" />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-ink/20">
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
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border-2 border-ink bg-mustard px-4 py-2.5 shadow-[3px_3px_0_#1D2B29]">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                      Ruang Penulis · Slot Foto Resmi
                    </div>
                    <p className="mt-0.5 text-xs text-ink/85">
                      Visual editorial sementara—siap diganti dengan potret resmi{" "}
                      {AUTHOR_PROFILE.shortName}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-7 -right-5 z-10">
                <RotatingSeal
                  text="BIOGRAFI PENULIS · 14 TAHUN · TAHFIDZ · "
                  centerLabel="UI"
                  size={108}
                  tone="coral"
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
              <RisoSticker tone="teal" tilt="-rotate-1">
                <span>{AUTHOR_PROFILE.role}</span>
              </RisoSticker>

              <h1 className="mt-5 font-editorial font-bold text-5xl leading-[1.0] tracking-[-0.02em] text-ink sm:text-6xl">
                <EditorialHoverText
                  text={AUTHOR_PROFILE.fullName}
                  accentFirstLetter
                  hoverColor="text-coral"
                />
              </h1>

              <p className="mt-5 font-editorial italic text-2xl leading-snug text-teal sm:text-3xl max-w-[34ch]">
                {AUTHOR_PROFILE.headline}
              </p>

              <p className="mt-6 text-base leading-relaxed text-ink-muted max-w-[58ch]">
                {AUTHOR_PROFILE.leadParagraph}
              </p>

              {/* Playful Riso Metrics Grid */}
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {AUTHOR_PROFILE.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`rounded-2xl border-2 border-ink bg-cream p-4 shadow-[4px_4px_0_#1D2B29] ${
                      idx % 2 === 0 ? "sm:-rotate-1" : "sm:rotate-1"
                    }`}
                  >
                    <div
                      className={`font-editorial font-bold text-3xl tabular-nums ${
                        idx % 2 === 0 ? "text-coral" : "text-teal"
                      }`}
                    >
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink-muted">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="coral"
                  href="#karya-penulis"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <BookBookmark size={18} weight="bold" />
                  <span>Lihat Daftar Karya</span>
                </MagneticButton>
                <MagneticButton
                  variant="outline-ink"
                  href="/kontak"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <MicrophoneStage size={18} weight="bold" />
                  <span>Undang Bedah Buku / Kajian</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. BIOGRAPHY ESSAY & VISION QUOTE (Deep Teal Editorial)
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="border-y-2 border-ink bg-teal-deep bg-halftone-teal py-16 text-cream sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Sticky Pull Quote */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Quotes size={36} weight="fill" className="text-mustard" />
                <blockquote className="mt-4 font-editorial italic text-3xl leading-[1.2] text-cream sm:text-4xl">
                  &ldquo;{AUTHOR_PROFILE.quote}&rdquo;
                </blockquote>
                <div className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-mustard">
                  — {AUTHOR_PROFILE.fullName}
                </div>
              </div>
            </div>

            {/* Right Long-Form Biography */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-bold text-4xl text-cream sm:text-5xl leading-tight">
                Perjalanan lahirnya{" "}
                <span className="italic text-mustard">Metode 3-Jangkar</span>
              </h2>
              <div className="mt-7 space-y-6 text-base leading-[1.85] text-cream/90 max-w-[64ch]">
                {AUTHOR_PROFILE.biographyParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:font-bold first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-mustard"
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
          3. MILESTONES TIMELINE & SPEAKING TOPICS (Warm Paper)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="bg-paper bg-halftone-paper py-16 text-ink sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Timeline */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-bold text-4xl text-ink sm:text-5xl">
                Rekam jejak <span className="italic text-coral">pengabdian</span>
              </h2>

              <div className="mt-10 divide-y-2 divide-ink/15 border-y-2 border-ink/20">
                {AUTHOR_PROFILE.milestones.map((item, idx) => (
                  <div
                    key={item.year}
                    className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="sm:col-span-3">
                      <span
                        className={`inline-block rounded-full border-2 border-ink px-3.5 py-1 font-mono text-xs font-semibold tabular-nums shadow-[2px_2px_0_#1D2B29] ${
                          MILESTONE_PILL_STYLES[idx % MILESTONE_PILL_STYLES.length]
                        }`}
                      >
                        {item.year}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-editorial font-bold text-2xl text-ink">
                        {item.title}
                      </h3>
                      <div className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-teal">
                        {item.institution}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Speaking & Workshop Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border-2 border-ink bg-cream p-8 sm:p-10 shadow-[6px_6px_0_#EE5A3C]">
                <CropMarks tone="dark" />
                <MicrophoneStage size={32} weight="bold" className="text-coral" />
                <h3 className="mt-4 font-editorial font-bold text-3xl text-ink leading-snug">
                  Undangan Bedah Buku &amp; Pelatihan Lembaga
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Tersedia untuk masjid, sekolah Islam terpadu, pesantren,
                  kampus, maupun komunitas pekerja yang ingin mengadakan sesi
                  praktik langsung.
                </p>

                <ul className="mt-6 space-y-3 border-t-2 border-ink/12 pt-6 text-sm text-ink">
                  {AUTHOR_PROFILE.speakingTopics.map((topic) => (
                    <li key={topic} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-coral"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/kontak"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-coral px-6 py-3.5 text-sm font-semibold text-cream shadow-[4px_4px_0_#1D2B29] transition-all hover:bg-coral-deep active:translate-x-[1px] active:translate-y-[1px]"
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
        className="border-t-2 border-ink bg-cream bg-halftone-paper py-16 text-ink sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-editorial font-bold text-4xl text-ink sm:text-5xl">
              Bibliografi lengkap{" "}
              <span className="italic text-coral">{AUTHOR_PROFILE.shortName}</span>
            </h2>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep underline decoration-coral decoration-2 underline-offset-4 hover:text-coral"
            >
              <span>Kembali ke halaman buku utama</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
            {allBooks.map((book) => (
              <div
                key={book.id}
                className="flex flex-col items-center gap-6 rounded-2xl border-2 border-ink bg-paper p-6 shadow-[5px_5px_0_#1D2B29] sm:flex-row sm:items-start sm:p-8"
              >
                <div className="shrink-0">
                  <InteractiveBook3D
                    book={book}
                    size="sm"
                    allowFlip={false}
                    buttonTone="light"
                    initialTiltY={-18}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">
                      {book.seriesTag} · {book.edition}
                    </div>
                    <h3 className="mt-1.5 font-editorial font-bold text-3xl text-ink">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ink-muted">
                      {book.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {book.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t-2 border-ink/12 pt-4 sm:justify-between">
                    <span className="font-mono text-base font-bold text-coral tabular-nums">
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
                      className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mustard px-4 py-2 text-xs font-semibold text-ink shadow-[3px_3px_0_#1D2B29] transition-all hover:bg-mustard-soft active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                    >
                      <ShoppingBagOpen size={14} weight="bold" />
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
