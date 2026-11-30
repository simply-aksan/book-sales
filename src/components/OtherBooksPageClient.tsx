"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowsClockwise,
  BookOpen,
  ShoppingBagOpen,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  ADDITIONAL_WORKS,
  AUTHOR_PROFILE,
  CATALOG_BOOKS,
  CATALOG_CATEGORIES,
  SITE_CONFIG,
  formatRupiah,
  type CatalogBookItem,
  type CatalogCategory,
} from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";
import {
  EditorialHoverText,
  MagneticButton,
  RisoSticker,
} from "@/components/CreativePrimitives";

function CatalogBookCard({ book }: { book: CatalogBookItem }) {
  const { openCheckout } = useCheckout();
  const [showBack, setShowBack] = useState(false);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 bg-cream shadow-[0_16px_38px_-18px_rgba(30,20,21,0.18)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_48px_-18px_rgba(30,20,21,0.26)]">
      {/* Full-Bleed Edge-to-Edge Book Cover Stage (Zero White Background) */}
      <div>
        <div className="relative aspect-[5/7] w-full overflow-hidden bg-ink/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={showBack ? book.backImage : book.frontImage}
            alt={`${book.title} (${showBack ? "Sampul Belakang" : "Sampul Depan"})`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle tactile spine crease on left edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.22), rgba(255,255,255,0.12) 45%, transparent)",
            }}
          />

          {/* Flip Front / Back Cover Toggle */}
          <button
            type="button"
            onClick={() => setShowBack((v) => !v)}
            aria-label={
              showBack
                ? `Lihat sampul depan ${book.title}`
                : `Lihat sampul belakang ${book.title}`
            }
            className="absolute right-2 bottom-2 sm:right-2.5 sm:bottom-2.5 z-10 inline-flex min-h-[34px] items-center gap-1 rounded-full border border-ink/20 bg-cream/95 px-2.5 sm:px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-gold cursor-pointer"
          >
            <ArrowsClockwise
              size={12}
              weight="bold"
              className={`transition-transform duration-300 ${
                showBack ? "rotate-180" : ""
              }`}
            />
            <span>{showBack ? "Depan" : "Balik"}</span>
          </button>
        </div>

        {/* Card Metadata */}
        <div className="p-3 sm:p-5 pb-2 sm:pb-3">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-crimson line-clamp-1">
              {book.category}
            </span>
            <span className="rounded-full bg-paper-deep px-2 py-0.5 font-mono text-[9.5px] sm:text-[10px] font-semibold text-ink">
              {book.gradeLabel}
            </span>
          </div>

          <h2 className="mt-1.5 sm:mt-2 font-editorial font-bold text-base sm:text-xl leading-snug text-ink line-clamp-2">
            {book.title}
          </h2>

          <p className="hidden sm:line-clamp-2 mt-1.5 text-xs leading-relaxed text-ink-muted">
            {book.description}
          </p>
        </div>
      </div>

      {/* Price & Order Footer */}
      <div className="mt-auto border-t border-ink/10 p-3 sm:px-5 sm:py-4">
        <div className="flex items-baseline justify-between gap-1.5">
          <span className="font-mono text-base sm:text-xl font-bold text-crimson tabular-nums">
            {formatRupiah(book.price)}
          </span>
          <span className="font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-wider text-ink-muted">
            Buku Saja
          </span>
        </div>

        <MagneticButton
          variant="crimson"
          className="mt-2.5 sm:mt-3 w-full min-h-[44px] py-2 px-3 text-xs"
          wrapperClassName="block w-full"
          onClick={() =>
            openCheckout({
              id: book.id,
              name: book.title,
              subtitle: book.subtitle,
              bookOnlyPrice: book.price,
              supportsTrainingBundle: false,
              defaultMode: "book-only",
              quantityLabel: `1 Eks. ${book.title}`,
            })
          }
        >
          <ShoppingBagOpen size={15} weight="bold" />
          <span>Pesan Buku</span>
        </MagneticButton>
      </div>
    </article>
  );
}

export function OtherBooksPageClient() {
  const { openCheckout } = useCheckout();
  const [activeCategory, setActiveCategory] =
    useState<CatalogCategory>("Semua");

  const filteredBooks =
    activeCategory === "Semua"
      ? CATALOG_BOOKS
      : CATALOG_BOOKS.filter((b) => b.category === activeCategory);

  return (
    <div className="overflow-x-clip bg-paper bg-halftone-paper text-ink">
      <section
        data-nav-tone="light"
        className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8"
      >
        <RisoSticker tone="crimson">
          <BookOpen size={14} weight="bold" />
          <span>Katalog Lengkap · Edisi Mandiri Tanpa Pelatihan</span>
        </RisoSticker>

        <h1 className="mt-4 sm:mt-5 font-editorial font-bold text-3xl leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl">
          <EditorialHoverText
            text="Katalog buku"
            accentFirstLetter
            hoverColor="text-crimson"
          />{" "}
          <span className="italic text-red-deep">
            karya {AUTHOR_PROFILE.shortName}
          </span>
        </h1>

        <p className="mt-3 sm:mt-4 max-w-[62ch] text-sm sm:text-base leading-relaxed text-ink-muted">
          Selain buku utama <strong>Metode Ayat Juz 30</strong>, Anda dapat
          memesan seluruh judul karya beliau secara satuan—mulai dari buku
          motivasi, seri Adab &amp; Akhlak SMP/MTs, hingga seri Aqidah SD/MI
          Kelas 1–6. Klik tombol <strong>Balik</strong> pada sampul untuk
          melihat sampul belakangnya.
        </p>

        {/* Interactive Category Filter Bar (horizontal swipe on mobile) */}
        <div
          className="mt-6 sm:mt-8 flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0"
          role="tablist"
          aria-label="Filter kategori katalog buku"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const count =
              category === "Semua"
                ? CATALOG_BOOKS.length
                : CATALOG_BOOKS.filter((b) => b.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "border-crimson bg-crimson text-cream shadow-md"
                    : "border-ink/15 bg-cream text-ink hover:border-crimson hover:bg-gold/70"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                    active
                      ? "bg-red-deep text-gold"
                      : "bg-paper-deep text-ink-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Full Individual Book Catalog Grid (2 cols on mobile -> 3 cols on md -> 4 cols on xl) */}
        <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {filteredBooks.map((book) => (
            <CatalogBookCard key={book.id} book={book} />
          ))}
        </div>

        {/* Additional Works (Full Width 3-Column Grid) */}
        <div className="mt-16">
          <h2 className="font-editorial font-bold text-3xl text-ink sm:text-4xl">
            Judul Pendidikan &amp; Ibadah Lainnya
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ADDITIONAL_WORKS.map((work) => (
              <div
                key={work.id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-ink/15 bg-cream p-6 shadow-[0_14px_32px_-16px_rgba(30,20,21,0.16)]"
              >
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-crimson">
                    {work.category}
                  </div>
                  <h3 className="mt-1.5 font-editorial font-bold text-2xl text-ink">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {work.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                  <span className="font-mono text-base font-bold text-crimson tabular-nums">
                    {work.priceNote}
                  </span>
                  {typeof work.price === "number" ? (
                    <button
                      type="button"
                      onClick={() => {
                        const unitPrice = work.price;
                        if (typeof unitPrice !== "number") return;
                        openCheckout({
                          id: work.id,
                          name: work.title,
                          subtitle: work.subtitle,
                          bookOnlyPrice: unitPrice,
                          supportsTrainingBundle: false,
                          defaultMode: "book-only",
                          quantityLabel: `1 Eks. ${work.title}`,
                        });
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/20 bg-gold px-4 py-2 text-xs font-semibold text-ink shadow-sm hover:bg-gold-soft cursor-pointer"
                    >
                      <ShoppingBagOpen size={14} weight="bold" />
                      <span>Pesan</span>
                    </button>
                  ) : (
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                        `Assalamu'alaikum Admin, saya ingin menanyakan ketersediaan dan harga buku "${work.title}".`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/20 bg-crimson px-4 py-2 text-xs font-semibold text-cream shadow-sm hover:bg-coral-deep"
                    >
                      <WhatsappLogo size={14} weight="fill" />
                      <span>Tanya WA</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Back-to-Flagship Banner (Juz 30 Only) */}
        <div className="mt-16 rounded-3xl border border-ink/15 bg-red-deep bg-halftone-red p-7 text-cream sm:p-10 shadow-[0_24px_54px_-18px_rgba(30,20,21,0.38)]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Program Utama {SITE_CONFIG.brandName}
              </div>
              <h2 className="mt-2 font-editorial font-bold text-3xl text-cream sm:text-4xl">
                Ingin buku Metode Ayat Juz 30 sekaligus ikut Training Online /
                Offline?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                Lihat buku utama <strong>Metode Ayat — Juz 30</strong> dengan
                pilihan paket buku saja atau bundling pelatihan + Grup WhatsApp
                peserta.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-ink/20 bg-gold px-6 py-3.5 text-sm font-semibold text-ink shadow-md transition-all hover:bg-gold-soft"
            >
              <ArrowLeft size={16} weight="bold" />
              <span>Kembali ke Metode Ayat Juz 30</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
