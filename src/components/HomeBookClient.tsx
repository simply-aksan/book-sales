"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Buildings,
  CaretDown,
  Check,
  CheckCircle,
  GraduationCap,
  Play,
  PlayCircle,
  Question,
  ShieldCheck,
  ShoppingBagOpen,
  Sparkle,
  UsersThree,
  XCircle,
} from "@phosphor-icons/react";
import {
  AUTHOR_PROFILE,
  BENEFIT_GROUPS,
  BOOK_ADVANTAGES,
  CATALOG_BOOKS,
  FEATURED_BOOK,
  METHOD_COMPARISON,
  PAIN_POINTS,
  PROMO_COPY,
  SITE_CONFIG,
  TARGET_AUDIENCE,
  TRAINING_CURRICULUM,
  TRAINING_TIERS,
  USER_EXPERIENCE_HIGHLIGHTS,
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
  "BUKAN SEKADAR MENGHAFAL BUNYI",
  "HAFAL AYATNYA, FAHAM ARTINYA",
  "PENILAIAN TAFSHIL AYAT PER AYAT",
  "ADAB · TAJWID · KELANCARAN",
  "TERJEMAH PERKATA + MUTABA'AH",
  "AYAT LEARNING CENTER · JUZ 30",
];

const VIDEO_HIGHLIGHTS = [
  "Mengapa hafalan + terjemah perkata jauh lebih tahan lama.",
  "Alur membimbing 3 pilar: kriteria kelas, metode ajar & penilaian.",
  "Perbedaan paket buku mandiri dengan pembekalan Training Online/Offline.",
];

export function HomeBookClient() {
  const { openCheckout } = useCheckout();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoStarted, setVideoStarted] = useState(false);
  const [mobileHeroFlipped, setMobileHeroFlipped] = useState(false);
  const [activeBenefitId, setActiveBenefitId] =
    useState<(typeof BENEFIT_GROUPS)[number]["id"]>(BENEFIT_GROUPS[0].id);
  const [selectedTierId, setSelectedTierId] = useState<string>(
    TRAINING_TIERS.find((t) => t.recommended)?.id ?? TRAINING_TIERS[0].id
  );
  const [curriculumOpen, setCurriculumOpen] = useState(false);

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

  const renderBenefitCard = (group: (typeof BENEFIT_GROUPS)[number]) => {
    const GroupIcon =
      group.id === "guru"
        ? GraduationCap
        : group.id === "siswa"
          ? BookOpen
          : Buildings;
    return (
      <div
        key={group.id}
        className="flex flex-col rounded-2xl border border-ink/15 bg-cream p-5 sm:p-6 shadow-[0_14px_32px_-18px_rgba(30,20,21,0.14)]"
      >
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/15 bg-gold px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
          <GroupIcon size={13} weight="bold" />
          <span>{group.badge}</span>
        </span>
        <h4 className="mt-3 font-editorial font-bold text-2xl text-ink">
          {group.title}
        </h4>
        <ul className="mt-3.5 space-y-2 text-sm leading-snug text-ink-muted">
          {group.items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle
                size={16}
                weight="fill"
                className="mt-0.5 shrink-0 text-crimson"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const activeBenefitGroup =
    BENEFIT_GROUPS.find((g) => g.id === activeBenefitId) ?? BENEFIT_GROUPS[0];

  const renderTierCard = (tier: (typeof TRAINING_TIERS)[number]) => {
    const isHighlighted = Boolean(tier.recommended);
    return (
      <div
        key={tier.id}
        className={`relative flex flex-col justify-between rounded-3xl border p-5 sm:p-7 text-ink ${
          isHighlighted
            ? "border-gold bg-gold shadow-[0_24px_54px_-16px_rgba(0,0,0,0.45)]"
            : "border-cream/20 bg-cream shadow-[0_20px_44px_-16px_rgba(0,0,0,0.35)]"
        }`}
      >
        {isHighlighted && <CropMarks tone="dark" />}
        <div>
          <span
            className={`font-mono text-xs font-bold uppercase tracking-[0.14em] ${
              isHighlighted ? "text-red-deep" : "text-crimson"
            }`}
          >
            {tier.badge}
          </span>
          <h3 className="mt-1.5 font-editorial font-bold text-2xl sm:text-3xl text-ink">
            {tier.title}
          </h3>
          <p
            className={`mt-1.5 text-sm ${
              isHighlighted ? "text-ink/85" : "text-ink-muted"
            }`}
          >
            {tier.subtitle}
          </p>

          <div className="mt-4 border-y border-ink/15 py-3.5">
            <span
              className={`font-mono text-3xl sm:text-4xl font-bold tabular-nums ${
                isHighlighted ? "text-red-deep" : "text-crimson"
              }`}
            >
              {formatRupiah(tier.price)}
            </span>
          </div>

          <ul className="mt-4 space-y-2.5 text-sm text-ink">
            {tier.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2">
                <Check
                  size={15}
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

        <div className="mt-6">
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
  };

  const activeTier =
    TRAINING_TIERS.find((t) => t.id === selectedTierId) ?? TRAINING_TIERS[0];

  return (
    <div className="overflow-x-clip">
      {/* =================================================================
          1. CURIOSITY-DRIVEN DOMINANT RED HERO (COMPACT ABOVE THE FOLD)
         ================================================================= */}
      <section
        data-nav-tone="dark"
        className="relative flex items-center bg-crimson bg-halftone-red text-cream pt-[4.75rem] pb-9 sm:pt-24 sm:pb-12 md:pt-28 md:pb-16 lg:min-h-[min(88dvh,780px)] lg:pt-28 lg:pb-16 overflow-hidden"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-6 lg:gap-8">
            {/* Left Curiosity & Value Pitch (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7"
            >
              <RisoSticker tone="gold" className="whitespace-nowrap">
                <span className="sm:hidden">Metode Tahfizh · Ayat Learning</span>
                <span className="hidden sm:inline">
                  Metode Tahfizh Terarah · {SITE_CONFIG.brandName}
                </span>
              </RisoSticker>

              <h1 className="mt-3.5 sm:mt-4 font-editorial font-bold text-[1.95rem] leading-[1.0] tracking-[-0.025em] text-cream sm:text-5xl md:text-[2.65rem] lg:text-[4.15rem]">
                <EditorialHoverText
                  text="Hafal Juz 30 Lebih Kuat,"
                  accentFirstLetter
                  hoverColor="text-gold"
                />
                <span className="block mt-1">
                  <span className="italic text-gold riso-shadow-ink">
                    Sekaligus Faham Artinya.
                  </span>
                </span>
              </h1>

              {/* Mobile Above-the-Fold Book Peek + Hook (< md) */}
              <div className="mt-3.5 flex items-center gap-3.5 md:hidden">
                <button
                  type="button"
                  onClick={() => setMobileHeroFlipped((v) => !v)}
                  aria-label={
                    mobileHeroFlipped
                      ? "Tampilkan sampul depan Buku Tahfizh Metode Ayat Juz 30"
                      : "Balik untuk melihat sampul belakang Buku Tahfizh Metode Ayat Juz 30"
                  }
                  className="relative aspect-[5/7] w-[88px] shrink-0 overflow-hidden rounded-lg border border-cream/45 bg-red-deep shadow-[0_12px_26px_-8px_rgba(0,0,0,0.5)] cursor-pointer active:scale-[0.97] transition-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mobileHeroFlipped ? book.backImage : book.frontImage}
                    alt={`${book.title} Juz 30`}
                    className="h-full w-full object-cover"
                  />
                </button>
                <p className="text-[13.5px] leading-snug text-cream/95">
                  Kenapa banyak anak cepat menyetor surat, tapi mudah lupa lagi
                  dan belum paham artinya?{" "}
                  <strong>Metode Ayat</strong> menyatukan hafalan per ayat,
                  terjemah perkata, metode ajar, &amp; penilaian objektif.
                </p>
              </div>

              <p className="hidden md:block mt-4 max-w-[54ch] text-[15px] leading-relaxed text-cream/95 lg:text-[17px]">
                Kenapa banyak anak cepat menyetor surat, tapi mudah lupa lagi
                dan belum paham artinya?{" "}
                <strong>Buku Tahfizh Metode Ayat</strong> menyatukan hafalan
                per ayat, terjemah perkata, metode mengajar, dan penilaian
                objektif agar hasil tahfizh lebih terukur.
              </p>

              {/* Target Audience Chips */}
              <div className="mt-3.5 sm:mt-4 flex flex-wrap gap-1.5">
                {TARGET_AUDIENCE.map((aud) => (
                  <span
                    key={aud}
                    className="inline-flex items-center gap-1 rounded-full border border-cream/30 bg-red-deep/70 px-2.5 py-0.5 font-mono text-[10.5px] text-cream sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px]"
                  >
                    <Check size={11} weight="bold" className="text-gold" />
                    <span>{aud}</span>
                  </span>
                ))}
              </div>

              {/* Dual Curiosity & Video CTAs */}
              <div className="mt-4 sm:mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <MagneticButton
                  variant="gold"
                  href="#kenapa-berbeda"
                  className="w-full sm:w-auto"
                  wrapperClassName="block w-full sm:inline-block sm:w-auto"
                >
                  <span>Cari Tahu Kenapa Metode Ini Berbeda</span>
                  <ArrowRight size={17} weight="bold" />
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

              {/* Author + Book Spec Bar */}
              <div className="mt-4 sm:mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-cream/20 pt-3.5 sm:pt-5 text-sm">
                <Link
                  href="/penulis"
                  className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-2.5 text-cream hover:text-gold transition-colors"
                >
                  <Image
                    src="/images/profil-uz-imat.jpeg"
                    alt={AUTHOR_PROFILE.shortName}
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full border border-gold object-cover object-top"
                  />
                  <span>
                    Karya{" "}
                    <strong className="font-semibold underline decoration-gold decoration-2 underline-offset-4">
                      {AUTHOR_PROFILE.shortName}
                    </strong>
                  </span>
                </Link>

                <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream px-3 py-1 text-ink shadow-sm">
                  <span className="font-mono text-[11px] font-bold text-crimson">
                    ISBN {book.isbn}
                  </span>
                  <span className="text-ink/30">·</span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums">
                    {book.pages} Halaman Hardcover
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Clean 3D Book (Tablet & Desktop md+, Click cover to flip, no pill button / caption text below) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:flex relative flex-col items-center justify-center md:col-span-5"
            >
              <div className="relative flex flex-col items-center md:scale-[0.78] lg:scale-100 transition-transform">
                <svg
                  viewBox="0 0 640 640"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 lg:h-[540px] lg:w-[540px]"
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

                <div className="absolute -top-3 -right-2 lg:-top-4 lg:right-0 z-20 scale-90 lg:scale-100">
                  <RotatingSeal
                    text="AYAT LEARNING CENTER · METODE AYAT · "
                    centerLabel="ALC"
                    size={108}
                    tone="gold"
                  />
                </div>

                <InteractiveBook3D
                  book={book}
                  size="lg"
                  allowFlip
                  showFlipButton={false}
                  initialTiltY={-20}
                  buttonTone="dark"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. KINETIC GOLD MARQUEE
         ================================================================= */}
      <KineticMarquee items={MARQUEE_ITEMS} />

      {/* =================================================================
          3. PROBLEM AGITATION + PEMBEDA METODE AYAT
         ================================================================= */}
      <section
        id="kenapa-berbeda"
        data-nav-tone="light"
        className="relative bg-cream bg-halftone-paper py-9 text-ink sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <RisoSticker tone="crimson">
              <Question size={14} weight="bold" />
              <span>Realita di Lapangan</span>
            </RisoSticker>
            <h2 className="mt-3 font-editorial font-bold text-3xl leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Pernah mengalami{" "}
              <span className="italic text-crimson">kendala ini</span> saat
              membimbing tahfizh?
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {PAIN_POINTS.map((pain) => (
              <div
                key={pain}
                className="flex items-start gap-3 rounded-2xl border border-ink/15 bg-paper p-4 shadow-[0_10px_24px_-16px_rgba(30,20,21,0.14)]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-crimson font-mono text-xs font-bold text-cream">
                  ?
                </span>
                <p className="text-sm leading-snug text-ink">{pain}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-crimson/25 bg-red-soft/55 px-5 py-3.5 text-sm font-medium text-ink">
            Masalahnya bukan pada kemampuan anak—melainkan karena{" "}
            <strong className="text-red-deep">
              belum adanya panduan yang menyatukan hafalan, pemahaman arti, dan
              penilaian objektif per ayat
            </strong>
            .
          </div>

          {/* Stacked Left-Aligned Header (Gambar 2 fixed) */}
          <div className="mt-12">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Pembeda Utama
              </div>
              <h3 className="mt-1 font-editorial font-bold text-2xl leading-[1.1] text-ink sm:text-4xl">
                Apa yang membedakan{" "}
                <span className="italic text-crimson">Metode Ayat</span> dari
                metode lainnya?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Dirancang agar hasil bacaan dan hafalan konsisten antarguru di
                sekolah, TPA, maupun Rumah Tahfizh.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {METHOD_COMPARISON.map((row) => (
                <div
                  key={row.aspect}
                  className="grid grid-cols-1 gap-2.5 rounded-2xl border border-ink/15 bg-paper p-4 md:grid-cols-12 md:items-center md:gap-4 shadow-[0_10px_24px_-16px_rgba(30,20,21,0.12)]"
                >
                  <div className="md:col-span-3">
                    <span className="inline-block rounded-full bg-gold px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                      {row.aspect}
                    </span>
                  </div>

                  <div className="flex items-start gap-2 text-xs leading-snug text-ink-muted md:col-span-4">
                    <XCircle
                      size={16}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-ink-muted/65"
                    />
                    <span>{row.conventional}</span>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-crimson/20 bg-cream p-3 text-xs font-medium leading-snug text-ink md:col-span-5">
                    <CheckCircle
                      size={16}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-crimson"
                    />
                    <span>{row.metodeAyat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. KEISTIMEWAAN & MANFAAT LENGKAP METODE AYAT
         ================================================================= */}
      <section
        id="manfaat-metode-ayat"
        data-nav-tone="light"
        className="relative border-t border-ink/10 bg-paper bg-halftone-paper py-9 text-ink sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Stacked Left-Aligned Header (Gambar 3 fixed) */}
          <div className="max-w-3xl">
            <RisoSticker tone="crimson">
              <Sparkle size={14} weight="fill" />
              <span>Keistimewaan &amp; Manfaat Metode Ayat</span>
            </RisoSticker>
            <h2 className="mt-3 font-editorial font-bold text-3xl leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.85rem]">
              {PROMO_COPY.headline}
            </h2>
            <p className="mt-2.5 max-w-[62ch] text-sm sm:text-base leading-relaxed text-ink-muted">
              {PROMO_COPY.summary}
            </p>
          </div>

          {/* 3 Pilar Utama (Horizontal snap swipe on mobile, 3-col grid on md+) */}
          <div className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar md:mx-0 md:mt-7 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
            {BOOK_ADVANTAGES.map((adv) => (
              <div
                key={adv.number}
                className="min-w-[82%] sm:min-w-[58%] md:min-w-0 snap-start rounded-2xl border border-ink/15 bg-cream p-4 sm:p-5 shadow-[0_12px_28px_-16px_rgba(30,20,21,0.14)]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold font-mono text-xs font-bold text-ink">
                  {adv.number}
                </span>
                <h3 className="mt-2.5 font-editorial font-bold text-xl text-ink sm:text-2xl">
                  {adv.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-ink-muted">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-crimson md:hidden">
            <span>Geser untuk lihat 3 pilar</span>
            <ArrowRight size={12} weight="bold" />
          </div>

          {/* Manfaat Lengkap: Stacked Left-Aligned Header (Gambar 4 fixed) */}
          <div className="mt-12">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
                Benefit &amp; Manfaat Nyata
              </div>
              <h3 className="mt-1 font-editorial font-bold text-2xl text-ink sm:text-4xl">
                Terstruktur untuk{" "}
                <span className="italic text-crimson">
                  Guru, Siswa, dan Lembaga
                </span>
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Seluruh ekosistem belajar memiliki pegangan dan tolok ukur yang
                seragam.
              </p>
            </div>

            {/* Interactive Role Tabs (< lg) */}
            <div className="mt-5 max-w-2xl lg:hidden">
              <div
                role="tablist"
                aria-label="Pilih peran penerima manfaat"
                className="grid grid-cols-3 gap-1.5 rounded-2xl border border-ink/15 bg-paper p-1.5"
              >
                {BENEFIT_GROUPS.map((group) => {
                  const active = group.id === activeBenefitGroup.id;
                  const shortTitle =
                    group.id === "guru"
                      ? "Guru"
                      : group.id === "siswa"
                        ? "Siswa"
                        : "Lembaga";
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveBenefitId(group.id)}
                      className={`min-h-[44px] rounded-xl px-2 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        active
                          ? "bg-crimson text-cream shadow-sm"
                          : "text-ink-muted hover:bg-cream hover:text-ink"
                      }`}
                    >
                      {shortTitle}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3">{renderBenefitCard(activeBenefitGroup)}</div>
            </div>

            {/* Desktop Full 3-Column View (lg+) */}
            <div className="mt-6 hidden gap-4 lg:grid lg:grid-cols-3">
              {BENEFIT_GROUPS.map((group) => renderBenefitCard(group))}
            </div>
          </div>

          {/* Gambaran Pengalaman Pembelajaran + Cocok Untuk Siapa */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="rounded-2xl border border-ink/15 bg-cream p-6 shadow-[0_14px_32px_-18px_rgba(30,20,21,0.14)] md:col-span-7">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Gambaran Pengalaman Pengguna
              </div>
              <h3 className="mt-1.5 font-editorial font-bold text-2xl text-ink sm:text-3xl">
                Pengalaman Belajar yang Lebih Terarah
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-snug text-ink">
                {USER_EXPERIENCE_HIGHLIGHTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      size={15}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-crimson"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative flex flex-col justify-between rounded-2xl border border-ink/15 bg-red-deep bg-halftone-red p-6 text-cream shadow-[0_18px_40px_-18px_rgba(30,20,21,0.28)] md:col-span-5">
              <CropMarks tone="light" />
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  Sasaran Pengguna
                </div>
                <h3 className="mt-1.5 font-editorial font-bold text-2xl text-cream">
                  Cocok Digunakan Oleh:
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-cream/95">
                  {TARGET_AUDIENCE.map((aud) => (
                    <li key={aud} className="flex items-center gap-2">
                      <CheckCircle
                        size={16}
                        weight="fill"
                        className="shrink-0 text-gold"
                      />
                      <span>{aud}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-cream/15">
                <MagneticButton
                  variant="gold"
                  href="#video-penjelasan"
                  className="w-full"
                  wrapperClassName="block w-full"
                >
                  <PlayCircle size={18} weight="fill" />
                  <span>Tonton Penjelasannya di Video (1:25)</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. VIDEO PENJELASAN RESMI (STACKED HEADER - GAMBAR 5 FIXED)
         ================================================================= */}
      <section
        id="video-penjelasan"
        data-nav-tone="light"
        className="relative border-t border-ink/10 bg-cream bg-halftone-paper py-9 text-ink sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <RisoSticker tone="crimson">
              <PlayCircle size={14} weight="fill" />
              <span>Video Penjelasan Resmi · 1:25</span>
            </RisoSticker>
            <h2 className="mt-3 font-editorial font-bold text-3xl leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Lihat cara kerja{" "}
              <span className="italic text-crimson">Metode Ayat</span> dalam 1
              menit 25 detik.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Pahami isi buku dan alur mengajarnya secara langsung sebelum
              memilih paket belajar.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            {/* Video Theater Stage (7 cols) */}
            <div className="md:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-ink p-2.5 sm:p-3 shadow-[0_22px_50px_-20px_rgba(30,20,21,0.34)]">
                <div className="relative overflow-hidden rounded-2xl bg-black">
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setVideoStarted(true)}
                    className="aspect-video w-full max-h-[450px] object-contain bg-black"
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
                      className="group absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-br from-red-deep via-ink to-ink px-4 text-center cursor-pointer"
                    >
                      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
                        <div className="hidden sm:block h-36 w-24 shrink-0 overflow-hidden rounded-lg border border-gold/60 shadow-lg">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/images/cover-juz30-front.jpg"
                            alt="Sampul Buku Tahfizh Metode Ayat Juz 30"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex flex-col items-center">
                          <span className="flex h-18 w-18 items-center justify-center rounded-full border-2 border-cream/85 bg-crimson text-gold shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-108">
                            <Play size={30} weight="fill" className="ml-1" />
                          </span>
                          <span className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink shadow-md">
                            Putar Video Penjelasan · 1:25
                          </span>
                        </div>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Conversion Context Card (5 cols) */}
            <div className="md:col-span-5">
              <div className="relative rounded-3xl border border-ink/15 bg-paper p-6 sm:p-7 shadow-[0_18px_40px_-18px_rgba(30,20,21,0.14)]">
                <CropMarks tone="dark" />
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  Yang Dibahas di Video Ini
                </div>
                <h3 className="mt-1.5 font-editorial font-bold text-2xl text-ink sm:text-3xl">
                  Mengapa Metode Ayat Mudah Diterapkan?
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm leading-snug text-ink-muted">
                  {VIDEO_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle
                        size={17}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-crimson"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2.5">
                  <MagneticButton
                    variant="crimson"
                    href="#opsi-pembelian"
                    className="w-full"
                    wrapperClassName="block w-full"
                  >
                    <span>Lihat Pilihan Paket &amp; Investasi</span>
                    <ArrowRight size={16} weight="bold" />
                  </MagneticButton>
                  <a
                    href="#buku-utama"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-cream px-5 py-2 text-xs font-semibold text-ink transition-colors hover:border-crimson hover:bg-gold/75"
                  >
                    <BookOpen size={15} weight="bold" className="text-crimson" />
                    <span>Lihat Etalase Buku Juz 30</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. ETALASE BUKU JUZ 30 (STACKED HEADER - GAMBAR 6 FIXED, NO INFOGRAFIS)
         ================================================================= */}
      <section
        id="buku-utama"
        data-nav-tone="light"
        className="relative border-t border-ink/10 bg-paper bg-halftone-paper py-9 text-ink sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <RisoSticker tone="red-deep">
              <span>Edisi Resmi · Juz 30</span>
            </RisoSticker>
            <h2 className="mt-3 font-editorial font-bold text-3xl leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Dirancang sistematis untuk{" "}
              <span className="italic text-crimson riso-shadow-gold">
                hasil hafalan terukur
              </span>
              .
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Setiap halaman memberi tolok ukur yang jelas bagi guru, Rumah
              Tahfizh, dan orang tua saat mendampingi anak menghafal.
            </p>
          </div>

          <div className="relative mt-7 rounded-3xl border border-ink/15 bg-cream p-6 sm:p-8 shadow-[0_18px_40px_-18px_rgba(30,20,21,0.15)]">
            <CropMarks tone="dark" />
            <div className="flex flex-col items-center gap-7 md:flex-row md:items-center">
              <div className="shrink-0">
                <InteractiveBook3D
                  book={book}
                  size="sm"
                  allowFlip
                  initialTiltY={-18}
                />
              </div>

              <div className="flex-1 text-center md:text-left">
                <span className="inline-block rounded-full bg-gold px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
                  {book.seriesTag} · {book.pages} Halaman Hardcover
                </span>
                <h3 className="mt-2 font-editorial font-bold text-3xl text-ink sm:text-4xl">
                  {book.title} (Juz 30)
                </h3>
                <p className="mt-1 text-xs font-semibold text-crimson">
                  {book.format} · ISBN {book.isbn}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted max-w-[58ch]">
                  {book.backSynopsis}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-ink/10 pt-5 sm:grid-cols-2 sm:max-w-xl">
                  <MagneticButton
                    variant="outline-ink"
                    href="#opsi-pembelian"
                    className="w-full"
                    wrapperClassName="block w-full"
                  >
                    <BookOpen size={16} weight="bold" />
                    <span>Lihat Opsi Pembelian</span>
                  </MagneticButton>
                  <MagneticButton
                    variant="crimson"
                    className="w-full"
                    wrapperClassName="block w-full"
                    onClick={() => openFlagshipCheckout("training-online")}
                  >
                    <GraduationCap size={17} weight="bold" />
                    <span>Pesan Paket + Training</span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. PILIHAN PAKET & HARGA (ALL HEADERS CONSISTENTLY STACKED)
         ================================================================= */}
      <section
        id="opsi-pembelian"
        data-nav-tone="dark"
        className="relative border-y border-ink/20 bg-red-deep bg-halftone-red py-14 text-cream sm:py-18 lg:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Investasi &amp; Pilihan Paket Belajar
            </div>
            <h2 className="mt-2 font-editorial font-bold text-3xl leading-[1.06] tracking-[-0.02em] text-cream sm:text-5xl">
              Pilih jalur belajar:{" "}
              <span className="italic text-gold">
                Buku Saja, Training Online,
              </span>{" "}
              atau Offline.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-cream-muted">
              Peserta paket training diundang ke{" "}
              <strong className="text-cream">
                Grup WhatsApp Peserta Pelatihan
              </strong>{" "}
              untuk koordinasi jadwal bersama admin.
            </p>
          </div>

          {/* Mobile Segmented Package Switcher (< lg) */}
          <div className="mt-7 max-w-xl lg:hidden">
            <div
              role="tablist"
              aria-label="Pilih paket pembelian Metode Ayat"
              className="grid grid-cols-3 gap-1.5 rounded-2xl border border-cream/25 bg-black/15 p-1.5"
            >
              {TRAINING_TIERS.map((tier) => {
                const active = tier.id === activeTier.id;
                const shortLabel =
                  tier.mode === "book-only"
                    ? "Buku Saja"
                    : tier.mode === "training-online"
                      ? "+ Online ★"
                      : "+ Offline";
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`flex min-h-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-2 text-center transition-all cursor-pointer ${
                      active
                        ? "bg-gold text-ink shadow-md"
                        : "text-cream hover:bg-cream/10"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider leading-tight">
                      {shortLabel}
                    </span>
                    <span
                      className={`mt-0.5 font-mono text-xs font-bold tabular-nums ${
                        active ? "text-red-deep" : "text-gold"
                      }`}
                    >
                      {formatRupiah(tier.price)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4">{renderTierCard(activeTier)}</div>
          </div>

          {/* 3 Real Pricing Tiers Desktop Grid (lg+) */}
          <div className="mt-9 hidden gap-5 lg:grid lg:grid-cols-3">
            {TRAINING_TIERS.map((tier) => renderTierCard(tier))}
          </div>

          {/* Keistimewaan & Materi Pelatihan (Expandable on mobile, open on md+) */}
          <div className="mt-7 sm:mt-8 rounded-3xl border border-cream/20 bg-cream p-5 sm:p-7 text-ink shadow-[0_20px_44px_-16px_rgba(0,0,0,0.35)]">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-crimson">
                Keistimewaan Pelatihan Metode Ayat
              </span>
              <h3 className="mt-1 font-editorial font-bold text-2xl text-ink sm:text-3xl">
                Materi Pembekalan Guru &amp; Pembimbing
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-ink-muted">
                Membekali pengajar agar langsung siap menerapkan Metode Ayat di
                kelas maupun bimbingan privat.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCurriculumOpen((v) => !v)}
              aria-expanded={curriculumOpen}
              className="mt-4 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-2xl border border-ink/15 bg-paper px-4 py-2.5 text-xs font-semibold text-ink md:hidden cursor-pointer"
            >
              <span>
                {curriculumOpen
                  ? "Tutup Rincian 6 Materi Pelatihan"
                  : "Lihat 6 Materi Pembekalan Guru"}
              </span>
              <CaretDown
                size={16}
                weight="bold"
                className={`shrink-0 text-crimson transition-transform duration-200 ${
                  curriculumOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`${
                curriculumOpen ? "mt-4 grid" : "hidden md:mt-5 md:grid"
              } grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3`}
            >
              {TRAINING_CURRICULUM.map((topic, idx) => (
                <div
                  key={topic}
                  className="flex items-center gap-3 rounded-2xl border border-ink/12 bg-paper p-3.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold font-mono text-xs font-bold text-ink">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium leading-snug text-ink">
                    {topic}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Step Training Flow Strip + Guarantee */}
          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-ink/15 bg-cream p-4 text-xs font-semibold text-ink sm:grid-cols-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crimson font-mono text-xs text-cream">
                1
              </span>
              <span>Pilih Buku Saja atau Bundling Training</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crimson font-mono text-xs text-cream">
                2
              </span>
              <span>Isi Data &amp; Kirim Pesanan ke WhatsApp Admin</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-deep font-mono text-xs text-gold">
                3
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UsersThree size={16} weight="bold" className="text-crimson" />
                Masuk Grup WA untuk Koordinasi Jadwal
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-cream-muted">
            <ShieldCheck size={16} weight="bold" className="text-gold shrink-0" />
            <span>
              Garansi ganti buku baru jika rusak saat pengiriman · Admin resmi{" "}
              {SITE_CONFIG.whatsappDisplay}
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. TEASER KATALOG KARYA LAIN + PENUTUP + LEAD MAGNET
         ================================================================= */}
      <section
        data-nav-tone="light"
        className="relative bg-cream bg-halftone-paper py-12 text-ink sm:py-16 border-b border-ink/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-ink/15 bg-paper p-6 sm:p-9 md:grid-cols-12 md:items-center shadow-[0_18px_42px_-18px_rgba(30,20,21,0.16)]">
            <div className="md:col-span-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                Katalog Lengkap Karya {AUTHOR_PROFILE.shortName}
              </div>
              <h2 className="mt-2 font-editorial font-bold text-3xl text-ink sm:text-4xl">
                Butuh buku kurikulum Aqidah, Akhlak, atau Motivasi?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted max-w-[52ch]">
                Jelajahi {CATALOG_BOOKS.length} judul satuan lengkap (SD/MI
                Kelas 1–6, SMP/MTs Kelas 7–9, serta buku motivasi &amp; ibadah)
                yang dapat dipesan tanpa paket pelatihan.
              </p>
              <div className="mt-5">
                <MagneticButton variant="crimson" href="/karya-lain">
                  <span>Buka Katalog Lengkap Karya Lain</span>
                  <ArrowRight size={16} weight="bold" />
                </MagneticButton>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 md:col-span-5">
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

          {/* Penutup untuk Calon Pelanggan */}
          <div className="relative mt-8 overflow-hidden rounded-3xl border border-ink/15 bg-gold p-6 sm:p-9 text-ink shadow-[0_18px_42px_-18px_rgba(30,20,21,0.2)]">
            <CropMarks tone="dark" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-red-deep">
                  {PROMO_COPY.motto}
                </div>
                <h2 className="mt-2 font-editorial font-bold text-2xl text-ink sm:text-4xl">
                  {PROMO_COPY.closingTitle}
                </h2>
                <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink/90 max-w-[60ch]">
                  {PROMO_COPY.closingParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
              <div className="md:col-span-4 flex flex-col gap-3">
                <MagneticButton
                  variant="crimson"
                  className="w-full"
                  wrapperClassName="block w-full"
                  onClick={() => openFlagshipCheckout("training-online")}
                >
                  <ShoppingBagOpen size={18} weight="bold" />
                  <span>Pesan Buku Metode Ayat Sekarang</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LeadMagnetSection />
    </div>
  );
}
