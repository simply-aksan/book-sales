"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpenText, BookmarkSimple, ArrowRight } from "@phosphor-icons/react";
import { CHAPTER_PREVIEWS, FEATURED_BOOK } from "@/data/site-content";
import { CropMarks } from "@/components/CreativePrimitives";

export function BookPreviewSection() {
  const [activeId, setActiveId] = useState(CHAPTER_PREVIEWS[0].id);
  const current =
    CHAPTER_PREVIEWS.find((c) => c.id === activeId) ?? CHAPTER_PREVIEWS[0];

  return (
    <section
      id="intip-isi"
      data-nav-tone="light"
      className="relative bg-paper bg-halftone-paper py-16 text-ink sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-editorial text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl leading-[1.03]">
              Intip langsung isi{" "}
              <span className="italic text-coral riso-shadow-mustard">
                halaman buku
              </span>{" "}
              sebelum memesan.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-[48ch]">
              Baca tiga cuplikan bab inti untuk merasakan bahasa penulisan
              Ustadz Imat yang jernih, tenang, dan langsung bisa dipraktikkan.
            </p>
          </div>
        </div>

        {/* Mobile Compact Horizontal Chapter Tabs (< lg) */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-1 lg:hidden"
          role="tablist"
          aria-label="Pilihan cuplikan bab seluler"
        >
          {CHAPTER_PREVIEWS.map((chapter) => {
            const isSelected = chapter.id === current.id;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(chapter.id)}
                className={`shrink-0 rounded-full border-2 border-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  isSelected
                    ? "bg-teal text-cream shadow-[3px_3px_0_#1D2B29]"
                    : "bg-cream text-ink hover:bg-mustard-soft"
                }`}
              >
                {chapter.number}
              </button>
            );
          })}
        </div>

        {/* Interactive Chapter Specimen Layout */}
        <div className="mt-4 lg:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Chapter Selector Rail */}
          <div
            className="hidden lg:flex flex-col gap-3.5 lg:col-span-4"
            role="tablist"
            aria-label="Pilihan cuplikan bab"
          >
            {CHAPTER_PREVIEWS.map((chapter, idx) => {
              const isSelected = chapter.id === current.id;
              const activeAccent =
                idx === 0
                  ? "bg-teal text-cream shadow-[5px_5px_0_#EE5A3C]"
                  : idx === 1
                    ? "bg-mustard text-ink shadow-[5px_5px_0_#13625C]"
                    : "bg-coral text-cream shadow-[5px_5px_0_#1D2B29]";
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(chapter.id)}
                  className={`relative rounded-2xl border-2 border-ink p-5 text-left transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? activeAccent
                      : "bg-cream text-ink hover:bg-mustard-soft/60 hover:-translate-y-0.5 shadow-[3px_3px_0_rgba(29,43,41,0.16)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
                        isSelected
                          ? idx === 1
                            ? "text-ink"
                            : "text-mustard"
                          : "text-coral"
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected
                          ? idx === 1
                            ? "text-ink/80"
                            : "text-cream/85"
                          : "text-ink-muted"
                      }`}
                    >
                      {chapter.pages}
                    </span>
                  </div>
                  <div className="mt-2.5 font-editorial font-semibold text-2xl leading-snug">
                    {chapter.title}
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isSelected
                        ? idx === 1
                          ? "text-ink/85"
                          : "text-cream/90"
                        : "text-ink-muted"
                    }`}
                  >
                    {chapter.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Printed Book Page Specimen */}
          <div className="relative rounded-2xl border-2 border-ink bg-cream p-7 sm:p-11 lg:col-span-8 shadow-[8px_8px_0_#13625C]">
            <CropMarks tone="dark" />

            {/* Running Editorial Book Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink/15 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              <span className="inline-flex items-center gap-2 font-semibold text-ink">
                <BookOpenText size={16} weight="bold" className="text-coral" />
                <span>
                  {FEATURED_BOOK.title} · {current.number}
                </span>
              </span>
              <span>{current.pages}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8"
              >
                <h3 className="font-editorial font-bold text-3xl text-ink sm:text-4xl leading-tight">
                  {current.excerptHeading}
                </h3>

                <div className="mt-6 space-y-5 text-[16px] leading-[1.82] text-ink/90 max-w-[66ch]">
                  {current.excerptParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:font-bold first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-coral"
                          : ""
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Key Takeaway Callout */}
                <div className="mt-8 flex items-start gap-3.5 rounded-xl border-2 border-ink bg-mustard-soft/65 p-5 shadow-[4px_4px_0_#1D2B29]">
                  <BookmarkSimple
                    size={22}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-coral"
                  />
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-deep">
                      Intisari Praktik
                    </div>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                      {current.keyTakeaway}
                    </p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink/15 pt-5">
              <span className="font-mono text-xs text-ink-muted">
                ISBN {FEATURED_BOOK.isbn} · {FEATURED_BOOK.format}
              </span>
              <a
                href="#bab-gratis"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-deep underline decoration-coral decoration-2 underline-offset-4 hover:text-coral transition-colors"
              >
                <span>Minta PDF lengkap Bab 1 gratis</span>
                <ArrowRight size={15} weight="bold" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
