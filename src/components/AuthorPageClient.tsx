"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookBookmark,
  CaretDown,
  FacebookLogo,
  GraduationCap,
  InstagramLogo,
  MicrophoneStage,
  Quotes,
  ShoppingBagOpen,
} from "@phosphor-icons/react";
import {
  AUTHOR_PROFILE,
  FLAGSHIP_BOOKS,
  OTHER_BOOKS,
  SITE_CONFIG,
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
  "bg-crimson text-cream",
  "bg-red-deep text-cream",
  "bg-gold text-ink",
  "bg-ink text-cream",
];

export function AuthorPageClient() {
  const { openCheckout } = useCheckout();
  const [eduOpen, setEduOpen] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const allBooks = [...FLAGSHIP_BOOKS, ...OTHER_BOOKS];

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
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-8 lg:gap-12">
            {/* Editorial Portrait / Study Visual inside Riso Print Frame (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative md:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-cream p-3 shadow-[0_22px_48px_-18px_rgba(30,20,21,0.22)]">
                <CropMarks tone="dark" />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-ink/15">
                  <Image
                    src="/images/profil-uz-imat.jpeg"
                    alt={`Foto resmi ${AUTHOR_PROFILE.fullName}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-ink/15 bg-gold px-4 py-2.5 shadow-md">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                      {AUTHOR_PROFILE.birthInfo}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-ink/90">
                      Pendiri &amp; Pembina Yayasan Islam An Naajiyah &amp;
                      Yayasan Al Ashr Bina Mandiri
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-7 -right-5 z-10">
                <RotatingSeal
                  text="IMAT RUHIMAT · PENDIDIK · PENULIS · "
                  centerLabel="ALC"
                  size={108}
                  tone="crimson"
                />
              </div>
            </motion.div>

            {/* Author Narrative (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7 md:pl-2 lg:pl-6"
            >
              <RisoSticker tone="red-deep">
                <span>{AUTHOR_PROFILE.role}</span>
              </RisoSticker>

              <h1 className="mt-5 font-editorial font-bold text-4xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl md:text-[2.65rem] lg:text-6xl">
                <EditorialHoverText
                  text={AUTHOR_PROFILE.fullName}
                  accentFirstLetter
                  hoverColor="text-crimson"
                />
              </h1>

              <p className="mt-5 font-editorial italic text-2xl leading-snug text-crimson sm:text-3xl max-w-[36ch]">
                &ldquo;{AUTHOR_PROFILE.headline}&rdquo;
              </p>

              <p className="mt-5 text-base leading-relaxed text-ink-muted max-w-[58ch]">
                {AUTHOR_PROFILE.leadParagraph}
              </p>

              {/* Social Links Pills */}
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 py-2 text-xs font-semibold text-ink shadow-[2px_2px_0_#C8282B] hover:bg-gold transition-colors"
                >
                  <InstagramLogo size={16} weight="bold" className="text-crimson" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 py-2 text-xs font-semibold text-ink shadow-[2px_2px_0_#7E1418] hover:bg-gold transition-colors"
                >
                  <FacebookLogo size={16} weight="bold" className="text-red-deep" />
                  <span>{SITE_CONFIG.facebookName}</span>
                </a>
              </div>

              {/* 6 Real Work Experience Tags */}
              <div className="mt-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted mb-2">
                  Pengalaman Kerja &amp; Amanah
                </div>
                <div className="flex flex-wrap gap-2">
                  {AUTHOR_PROFILE.workRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-ink/25 bg-paper-deep px-3 py-1 text-xs font-semibold text-ink"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  variant="crimson"
                  href="#karya-penulis"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <BookBookmark size={18} weight="bold" />
                  <span>Lihat Karya Tulis &amp; Buku</span>
                </MagneticButton>
                <MagneticButton
                  variant="outline-ink"
                  href="/kontak"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <MicrophoneStage size={18} weight="bold" />
                  <span>Undang Pelatihan / Kajian</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. BIOGRAPHY ESSAY & COMMITMENT (Deep Maroon Editorial)
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="border-y-2 border-ink bg-red-deep bg-halftone-red py-16 text-cream sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
            {/* Left Sticky Pull Quote */}
            <div className="md:col-span-5">
              <div className="md:sticky md:top-28">
                <Quotes size={36} weight="fill" className="text-gold" />
                <blockquote className="mt-4 font-editorial italic text-2xl sm:text-3xl leading-[1.2] text-cream lg:text-4xl">
                  &ldquo;{AUTHOR_PROFILE.quote}&rdquo;
                </blockquote>
                <div className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  — {AUTHOR_PROFILE.fullName}
                </div>
              </div>
            </div>

            {/* Right Long-Form Biography */}
            <div className="md:col-span-7">
              <h2 className="font-editorial font-bold text-4xl text-cream sm:text-5xl leading-tight">
                Komitmen &amp;{" "}
                <span className="italic text-gold">Orientasi Pengabdian</span>
              </h2>
              <div className="mt-7 space-y-6 text-base leading-[1.85] text-cream/92 max-w-[64ch]">
                {AUTHOR_PROFILE.biographyParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:font-bold first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-gold"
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
          3. PENDIDIKAN FORMAL, REKAM JEJAK & FOKUS PENGABDIAN (Warm Paper)
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="bg-paper bg-halftone-paper py-10 text-ink sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
            {/* Left: Pendidikan Formal (6 items) + Fokus Pengabdian (7 items) */}
            <div className="space-y-5 sm:space-y-10 md:col-span-5">
              <div className="rounded-3xl border border-ink/15 bg-cream p-5 sm:p-7 shadow-[0_18px_40px_-18px_rgba(30,20,21,0.16)]">
                <button
                  type="button"
                  onClick={() => setEduOpen((v) => !v)}
                  aria-expanded={eduOpen}
                  className="flex min-h-[44px] w-full items-center justify-between gap-2 text-left md:pointer-events-none cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 text-crimson">
                    <GraduationCap size={24} weight="bold" className="shrink-0" />
                    <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-ink">
                      Riwayat Pendidikan Formal
                    </h2>
                  </div>
                  <CaretDown
                    size={18}
                    weight="bold"
                    className={`shrink-0 text-crimson transition-transform duration-200 md:hidden ${
                      eduOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ol
                  className={`${
                    eduOpen ? "mt-5 block" : "hidden md:block md:mt-6"
                  } space-y-3.5 text-sm text-ink`}
                >
                  {AUTHOR_PROFILE.education.map((edu, idx) => (
                    <li key={edu} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-gold font-mono text-[11px] font-bold text-ink">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{edu}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl border border-ink/15 bg-cream p-5 sm:p-7 shadow-[0_18px_40px_-18px_rgba(30,20,21,0.16)]">
                <button
                  type="button"
                  onClick={() => setFocusOpen((v) => !v)}
                  aria-expanded={focusOpen}
                  className="flex min-h-[44px] w-full items-center justify-between gap-2 text-left md:pointer-events-none cursor-pointer"
                >
                  <h3 className="font-editorial font-bold text-xl sm:text-2xl text-ink">
                    Fokus Pengabdian &amp; Pengembangan Keilmuan
                  </h3>
                  <CaretDown
                    size={18}
                    weight="bold"
                    className={`shrink-0 text-crimson transition-transform duration-200 md:hidden ${
                      focusOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ul
                  className={`${
                    focusOpen ? "mt-4 block" : "hidden md:block md:mt-4"
                  } space-y-2.5 text-sm text-ink-muted`}
                >
                  {AUTHOR_PROFILE.focusAreas.map((area, idx) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-bold text-crimson mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Pengalaman & Rekam Jejak Profesional (5 items) + 5 Kategori Karya */}
            <div className="space-y-12 md:col-span-7">
              <div>
                <h2 className="font-editorial font-bold text-4xl text-ink sm:text-5xl">
                  Rekam jejak{" "}
                  <span className="italic text-crimson">profesional</span>
                </h2>

                <div className="mt-8 divide-y-2 divide-ink/15 border-y-2 border-ink/20">
                  {AUTHOR_PROFILE.professionalTrack.map((item, idx) => (
                    <div
                      key={item.title}
                      className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-start"
                    >
                      <div className="sm:col-span-2">
                        <span
                          className={`inline-block rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-semibold tabular-nums shadow-[2px_2px_0_#1E1415] ${
                            MILESTONE_PILL_STYLES[
                              idx % MILESTONE_PILL_STYLES.length
                            ]
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="font-editorial font-bold text-2xl text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5 Bidang Karya Tulis */}
              <div className="relative rounded-3xl border border-ink/15 bg-gold p-7 sm:p-8 shadow-[0_18px_40px_-18px_rgba(30,20,21,0.18)]">
                <CropMarks tone="dark" />
                <h3 className="font-editorial font-bold text-3xl text-ink">
                  Karya Tulis &amp; Buku (5 Bidang)
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {AUTHOR_PROFILE.bookCategories.map((cat) => (
                    <div
                      key={cat.category}
                      className="rounded-xl border border-ink/15 bg-cream p-4"
                    >
                      <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-crimson">
                        {cat.category}
                      </div>
                      <ul className="mt-2 space-y-1 text-xs font-medium text-ink">
                        {cat.items.map((bookName) => (
                          <li key={bookName}>• {bookName}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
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
        className="border-t-2 border-ink bg-cream bg-halftone-paper py-10 text-ink sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-editorial font-bold text-3xl text-ink sm:text-5xl">
              Etalase karya{" "}
              <span className="italic text-crimson">
                {AUTHOR_PROFILE.shortName}
              </span>
            </h2>
            <Link
              href="/karya-lain"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-deep underline decoration-crimson decoration-2 underline-offset-4 hover:text-crimson"
            >
              <span>Buka katalog lengkap Karya Lainnya</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            {allBooks.map((book) => (
              <div
                key={book.id}
                className="flex flex-col items-center gap-5 sm:gap-6 rounded-2xl border border-ink/15 bg-paper p-5 shadow-[0_18px_40px_-18px_rgba(30,20,21,0.16)] sm:flex-row sm:items-start sm:p-8"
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
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-crimson">
                      {book.seriesTag}
                    </div>
                    <h3 className="mt-1.5 font-editorial font-bold text-2xl sm:text-3xl text-ink">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-ink-muted">
                      {book.subtitle}
                    </p>
                    <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-ink-muted">
                      {book.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t-2 border-ink/12 pt-4 sm:justify-between">
                    <span className="font-mono text-base font-bold text-crimson tabular-nums">
                      {formatRupiah(book.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openCheckout({
                          id: book.id,
                          name: book.title,
                          subtitle: book.subtitle,
                          bookOnlyPrice: book.price,
                          bookOnlyOriginalPrice: book.originalPrice,
                          supportsTrainingBundle: book.supportsTrainingBundle,
                          onlineBundlePrice: book.onlineBundlePrice,
                          offlineBundlePrice: book.offlineBundlePrice,
                          defaultMode: book.supportsTrainingBundle
                            ? "training-online"
                            : "book-only",
                          quantityLabel: `1 Eks. ${book.title}`,
                        })
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ink bg-gold px-5 py-2 text-xs font-semibold text-ink shadow-[3px_3px_0_#1E1415] transition-all hover:bg-gold-soft active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                    >
                      <ShoppingBagOpen size={14} weight="bold" />
                      <span>
                        {book.supportsTrainingBundle
                          ? "Pesan / Training"
                          : "Beli Buku Saja"}
                      </span>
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
