"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingBagOpen,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  ADDITIONAL_WORKS,
  AUTHOR_PROFILE,
  SITE_CONFIG,
  STANDALONE_SERIES,
  formatRupiah,
  type BookItem,
  type StandaloneSeries,
} from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";
import {
  CropMarks,
  EditorialHoverText,
  MagneticButton,
  RisoSticker,
} from "@/components/CreativePrimitives";
import { InteractiveBook3D } from "@/components/InteractiveBook3D";

function SeriesCard({
  series,
  index,
}: {
  series: StandaloneSeries;
  index: number;
}) {
  const { openCheckout } = useCheckout();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const variant =
    series.variants[selectedVariantIdx] ?? series.variants[0];

  const bookModel: BookItem = {
    id: variant.id,
    slug: variant.id,
    title: series.title,
    subtitle: variant.label,
    seriesTag: series.category,
    edition: series.format,
    isbn: "-",
    pages: 140,
    format: series.format,
    price: variant.price,
    originalPrice: variant.price,
    supportsTrainingBundle: false,
    rating: 4.9,
    reviewCount: 100,
    coverTone: index === 0 ? "charcoal" : index === 1 ? "cream" : "crimson",
    accentHex: "#F2B63D",
    spineLabel: series.title.toUpperCase(),
    tagline: series.description,
    shortDescription: series.description,
    backSynopsis: series.description,
    backQuote: { text: "", author: "" },
    frontImage: variant.frontImage,
    backImage: variant.backImage,
    imageFit: "contain",
  };

  return (
    <article className="relative flex flex-col justify-between rounded-3xl border-2 border-ink bg-cream p-6 sm:p-8 shadow-[6px_6px_0_#1E1415]">
      <CropMarks tone="dark" />

      <div>
        <div className="flex justify-center">
          <InteractiveBook3D
            key={variant.id}
            book={bookModel}
            size="sm"
            allowFlip
            buttonTone="light"
            initialTiltY={index === 1 ? -14 : index === 0 ? -22 : 18}
          />
        </div>

        <div className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
          {series.category}
        </div>
        <h2 className="mt-1.5 font-editorial font-bold text-3xl text-ink">
          {series.title}
        </h2>
        <p className="mt-1 text-xs font-semibold text-ink-muted">
          {series.subtitle} · {variant.label}
        </p>

        {/* Grade / Variant Selector Pills when series has multiple grades */}
        {series.variants.length > 1 && (
          <div className="mt-4">
            <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Pilih Kelas / Jilid:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {series.variants.map((v, vIdx) => {
                const active = vIdx === selectedVariantIdx;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(vIdx)}
                    className={`rounded-full border-2 px-3 py-1 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-ink bg-crimson text-cream shadow-[2px_2px_0_#1E1415]"
                        : "border-ink/25 bg-paper text-ink hover:border-ink"
                    }`}
                  >
                    {v.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          {series.description}
        </p>
      </div>

      <div className="mt-6 border-t-2 border-ink/12 pt-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-2xl font-bold text-crimson tabular-nums">
            {formatRupiah(variant.price)}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Buku Saja
          </span>
        </div>

        <MagneticButton
          variant="crimson"
          className="mt-4 w-full"
          wrapperClassName="block w-full"
          onClick={() =>
            openCheckout({
              id: variant.id,
              name: `${series.title} (${variant.shortLabel})`,
              subtitle: variant.label,
              bookOnlyPrice: variant.price,
              supportsTrainingBundle: false,
              defaultMode: "book-only",
              quantityLabel: `1 Eks. ${series.title}`,
            })
          }
        >
          <ShoppingBagOpen size={17} weight="bold" />
          <span>Beli Buku Saja</span>
        </MagneticButton>
      </div>
    </article>
  );
}

export function OtherBooksPageClient() {
  const { openCheckout } = useCheckout();

  return (
    <div className="overflow-x-clip bg-paper bg-halftone-paper text-ink">
      <section
        data-nav-tone="light"
        className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8"
      >
        <RisoSticker tone="crimson" tilt="-rotate-2">
          <span>Edisi Mandiri · Tanpa Paket Pelatihan</span>
        </RisoSticker>

        <h1 className="mt-5 font-editorial font-bold text-5xl leading-[1.0] tracking-[-0.02em] text-ink sm:text-6xl">
          <EditorialHoverText
            text="Karya lainnya"
            accentFirstLetter
            hoverColor="text-crimson"
          />{" "}
          <span className="italic text-red-deep">
            dari {AUTHOR_PROFILE.shortName}.
          </span>
        </h1>

        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted">
          Selain 2 buku utama <strong>Metode Ayat</strong>, berikut koleksi
          karya tulis beliau di bidang motivasi, aqidah, adab &amp; akhlak, serta
          ibadah. Klik sampul untuk membalik dan melihat sampul belakang asli.
        </p>

        {/* 3 Interactive Real-Cover Series */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {STANDALONE_SERIES.map((series, idx) => (
            <SeriesCard key={series.id} series={series} index={idx} />
          ))}
        </div>

        {/* Additional Works + Real Catalog Poster */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-editorial font-bold text-3xl text-ink sm:text-4xl">
              Judul Pendidikan &amp; Ibadah Lainnya
            </h2>
            <div className="space-y-4">
              {ADDITIONAL_WORKS.map((work) => (
                <div
                  key={work.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-ink bg-cream p-5 sm:flex-row sm:items-center shadow-[4px_4px_0_#1E1415]"
                >
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-crimson">
                      {work.category}
                    </div>
                    <h3 className="mt-1 font-editorial font-bold text-2xl text-ink">
                      {work.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{work.subtitle}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-mono text-base font-bold text-crimson tabular-nums">
                      {work.priceNote}
                    </span>
                    {work.price ? (
                      <button
                        type="button"
                        onClick={() =>
                          openCheckout({
                            id: work.id,
                            name: work.title,
                            subtitle: work.subtitle,
                            bookOnlyPrice: work.price!,
                            supportsTrainingBundle: false,
                            defaultMode: "book-only",
                            quantityLabel: `1 Eks. ${work.title}`,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-gold px-4 py-2 text-xs font-semibold text-ink shadow-[2px_2px_0_#1E1415] hover:bg-gold-soft cursor-pointer"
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
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-crimson px-4 py-2 text-xs font-semibold text-cream shadow-[2px_2px_0_#1E1415] hover:bg-coral-deep"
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

          {/* Full Catalog Poster */}
          <div className="rounded-3xl border-2 border-ink bg-cream p-5 shadow-[6px_6px_0_#C8282B] lg:col-span-5">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-crimson mb-3">
              Daftar Harga Lengkap Katalog
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-ink bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/katalog%20buku%20dan%20harga.jpeg"
                alt="Katalog lengkap buku karya Ust. Imat Ruhimat dan daftar harga"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Bottom Back-to-Flagship Banner */}
        <div className="mt-16 rounded-3xl border-2 border-ink bg-red-deep bg-halftone-red p-7 text-cream sm:p-10 shadow-[7px_7px_0_#F2B63D]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Program Utama {SITE_CONFIG.brandName}
              </div>
              <h2 className="mt-2 font-editorial font-bold text-3xl text-cream sm:text-4xl">
                Ingin buku Metode Ayat sekaligus ikut Training Online / Offline?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                Lihat 2 buku utama <strong>Metode Ayat (Juz 30 &amp; Juz 29)</strong>{" "}
                dengan pilihan paket buku saja atau bundling pelatihan + Grup
                WhatsApp peserta.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-3.5 text-sm font-semibold text-ink shadow-[4px_4px_0_#1E1415] transition-all hover:bg-gold-soft"
            >
              <ArrowLeft size={16} weight="bold" />
              <span>Kembali ke Seri Metode Ayat</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
