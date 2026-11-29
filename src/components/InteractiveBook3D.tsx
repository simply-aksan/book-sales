"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowsClockwise } from "@phosphor-icons/react";
import type { BookItem } from "@/data/site-content";
import { SITE_CONFIG } from "@/data/site-content";

const TONE_PALETTES: Record<
  BookItem["coverTone"],
  {
    frontBg: string;
    spineBg: string;
    bandBg: string;
    bandText: string;
    border: string;
    ornament: string;
    secondaryOrnament: string;
    titleColor: string;
    titleShadow: string;
    subColor: string;
    backText: string;
    backMuted: string;
  }
> = {
  crimson: {
    frontBg: "linear-gradient(150deg, #D93034 0%, #C02326 58%, #961619 100%)",
    spineBg: "linear-gradient(90deg, #6E0F12 0%, #B82024 55%, #841417 100%)",
    bandBg: "#F2B63D",
    bandText: "#1E1415",
    border: "rgba(255, 251, 244, 0.72)",
    ornament: "#F2B63D",
    secondaryOrnament: "#7E1418",
    titleColor: "#FFFBF4",
    titleShadow: "2px 2px 0 rgba(126, 20, 24, 0.92)",
    subColor: "#FFE6E2",
    backText: "#FFFBF4",
    backMuted: "#F4D6D2",
  },
  maroon: {
    frontBg: "linear-gradient(150deg, #8F191E 0%, #761216 58%, #580C0F 100%)",
    spineBg: "linear-gradient(90deg, #3D0709 0%, #7E1418 55%, #530B0E 100%)",
    bandBg: "#C8282B",
    bandText: "#FFFBF4",
    border: "rgba(242, 182, 61, 0.72)",
    ornament: "#F2B63D",
    secondaryOrnament: "#C8282B",
    titleColor: "#FFFBF4",
    titleShadow: "2px 2px 0 rgba(200, 40, 43, 0.9)",
    subColor: "#F4D6D2",
    backText: "#FFFBF4",
    backMuted: "#E8C3BE",
  },
  cream: {
    frontBg: "linear-gradient(150deg, #FFFBF4 0%, #F5E9D4 58%, #EAD8BA 100%)",
    spineBg: "linear-gradient(90deg, #7E1418 0%, #C8282B 55%, #94191E 100%)",
    bandBg: "#C8282B",
    bandText: "#FFFBF4",
    border: "rgba(200, 40, 43, 0.52)",
    ornament: "#C8282B",
    secondaryOrnament: "#F2B63D",
    titleColor: "#1E1415",
    titleShadow: "2px 2px 0 rgba(242, 182, 61, 0.9)",
    subColor: "#594446",
    backText: "#1E1415",
    backMuted: "#594446",
  },
  charcoal: {
    frontBg: "linear-gradient(150deg, #332325 0%, #241718 58%, #180F10 100%)",
    spineBg: "linear-gradient(90deg, #7E1418 0%, #C8282B 55%, #841417 100%)",
    bandBg: "#F2B63D",
    bandText: "#1E1415",
    border: "rgba(242, 182, 61, 0.65)",
    ornament: "#F2B63D",
    secondaryOrnament: "#C8282B",
    titleColor: "#FFFBF4",
    titleShadow: "2px 2px 0 rgba(200, 40, 43, 0.85)",
    subColor: "#E5D3D0",
    backText: "#FFFBF4",
    backMuted: "#D4BEBA",
  },
};

/**
 * Tactile 3D Hardcover Book supporting BOTH real print cover photography (front/spine/back)
 * and crisp typographic riso fallback covers.
 */
export function InteractiveBook3D({
  book,
  size = "lg",
  allowFlip = true,
  showFlipButton = true,
  initialTiltY = -20,
  buttonTone = "light",
  className = "",
}: {
  book: BookItem;
  size?: "sm" | "md" | "lg";
  allowFlip?: boolean;
  showFlipButton?: boolean;
  initialTiltY?: number;
  buttonTone?: "light" | "dark";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), {
    stiffness: 160,
    damping: 22,
  });
  const tiltY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [initialTiltY - 12, initialTiltY + 14]),
    {
      stiffness: 160,
      damping: 22,
    }
  );
  const sheenX = useSpring(useTransform(pointerX, [-0.5, 0.5], ["15%", "85%"]), {
    stiffness: 140,
    damping: 24,
  });

  const palette = TONE_PALETTES[book.coverTone];

  const dims = {
    sm: { w: 190, h: 274, depth: 24 },
    md: { w: 236, h: 342, depth: 30 },
    lg: { w: 288, h: 416, depth: 36 },
  }[size];

  const halfDepth = dims.depth / 2;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const mobileScaleClass =
    size === "lg"
      ? "scale-[0.82] sm:scale-100 -my-7 sm:my-0"
      : size === "md"
        ? "scale-[0.88] sm:scale-100 -my-4 sm:my-0"
        : "";

  const imgClass =
    book.imageFit === "contain"
      ? "h-full w-full object-contain bg-white p-1"
      : "h-full w-full object-cover";

  return (
    <div className={`flex flex-col items-center max-w-full ${className}`}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`book-stage relative flex items-center justify-center py-6 select-none origin-center ${mobileScaleClass}`}
        style={{ width: dims.w + 56, height: dims.h + 44 }}
      >
        {/* Crisp offset ink floor shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full blur-xl"
          style={{
            width: dims.w * 0.9,
            height: 26,
            background: "rgba(30, 20, 21, 0.42)",
          }}
        />

        {/* Interactive 3D Hardcover Assembly */}
        <motion.div
          className="book-3d relative cursor-grab active:cursor-grabbing"
          style={{
            width: dims.w,
            height: dims.h,
            rotateX: tiltX,
            rotateY: tiltY,
          }}
          onClick={() => {
            if (allowFlip) setIsFlipped((v) => !v);
          }}
        >
          <motion.div
            className="book-3d relative h-full w-full"
            animate={{
              rotateY: isFlipped ? 180 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 92,
              damping: 17,
            }}
          >
            {/* FRONT COVER */}
            <div
              className="book-face absolute inset-0 overflow-hidden rounded-r-[10px] rounded-l-[3px] border border-ink/30"
              style={{
                background: book.frontImage ? "#FFFBF4" : palette.frontBg,
                transform: `translateZ(${halfDepth}px)`,
                boxShadow:
                  "inset 3px 0 6px rgba(255,255,255,0.18), inset -1px 0 2px rgba(30,20,21,0.35), 0 22px 44px -16px rgba(30,20,21,0.5)",
              }}
            >
              {book.frontImage ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={book.frontImage}
                    alt={`${book.title} — ${book.subtitle}`}
                    className={imgClass}
                  />
                  {/* Specular Light Reflection */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      background:
                        "linear-gradient(112deg, transparent 22%, rgba(255,250,235,0.32) 48%, transparent 72%)",
                      backgroundPositionX: sheenX,
                      backgroundSize: "180% 100%",
                    }}
                  />
                  {/* Hardcover spine crease */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-2.5 w-[2px]"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(30,20,21,0.35), rgba(255,255,255,0.18))",
                    }}
                  />
                </>
              ) : (
                <>
                  {/* Subtle Riso Halftone Dot Grain on Fallback Cover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(30,20,21,0.45) 1px, transparent 1.3px)",
                      backgroundSize: "10px 10px",
                    }}
                  />

                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      background:
                        "linear-gradient(112deg, transparent 22%, rgba(255,250,235,0.28) 48%, transparent 72%)",
                      backgroundPositionX: sheenX,
                      backgroundSize: "180% 100%",
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 w-[2px]"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(30,20,21,0.4), rgba(255,255,255,0.2))",
                    }}
                  />

                  <div
                    className="relative flex h-full flex-col justify-between p-5 sm:p-6"
                    style={{ paddingLeft: size === "sm" ? 20 : 26 }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[6px]"
                      style={{ border: `1.5px solid ${palette.border}` }}
                    />

                    <div className="relative z-10 flex items-center justify-between pt-0.5">
                      <span
                        className="font-mono font-semibold uppercase tracking-[0.16em]"
                        style={{
                          fontSize: size === "sm" ? 7.5 : 9,
                          color: palette.ornament,
                        }}
                      >
                        {SITE_CONFIG.brandName}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 font-mono font-semibold uppercase tracking-[0.1em]"
                        style={{
                          fontSize: size === "sm" ? 7 : 8,
                          background: palette.bandBg,
                          color: palette.bandText,
                        }}
                      >
                        {book.badge ?? book.edition.split("·")[0].trim()}
                      </span>
                    </div>

                    <div className="relative z-10 my-auto flex flex-col items-center text-center px-1">
                      <svg
                        viewBox="0 0 92 82"
                        width={size === "sm" ? 56 : size === "md" ? 72 : 88}
                        height={size === "sm" ? 50 : size === "md" ? 64 : 78}
                        className="mb-3"
                        aria-hidden="true"
                      >
                        <path
                          d="M22 72 V38 A26 26 0 0 1 74 38 V72 Z"
                          fill={palette.secondaryOrnament}
                          fillOpacity="0.9"
                        />
                        <path
                          d="M17 68 V34 A26 26 0 0 1 69 34 V68 Z"
                          fill={palette.ornament}
                          stroke="#1E1415"
                          strokeWidth="1.6"
                        />
                        <path
                          d="M43 18 L46 28 L56 31 L46 34 L43 44 L40 34 L30 31 L40 28 Z"
                          fill="#FFFBF4"
                        />
                        <line
                          x1="28"
                          y1="54"
                          x2="58"
                          y2="54"
                          stroke="#1E1415"
                          strokeWidth="1.4"
                        />
                        <line
                          x1="34"
                          y1="60"
                          x2="52"
                          y2="60"
                          stroke="#1E1415"
                          strokeWidth="1.4"
                        />
                      </svg>

                      <div
                        className="font-editorial font-bold tracking-tight leading-[0.98]"
                        style={{
                          fontSize:
                            size === "sm"
                              ? "1.45rem"
                              : size === "md"
                                ? "1.95rem"
                                : "2.35rem",
                          color: palette.titleColor,
                          textShadow: palette.titleShadow,
                        }}
                      >
                        {book.title}
                      </div>

                      <p
                        className="mt-2.5 leading-snug font-medium"
                        style={{
                          fontSize:
                            size === "sm" ? 9.5 : size === "md" ? 11.5 : 13,
                          color: palette.subColor,
                          maxWidth: "24ch",
                        }}
                      >
                        {book.subtitle}
                      </p>
                    </div>

                    <div className="relative z-10 flex flex-col items-center pb-0.5 text-center">
                      <span
                        className="font-mono font-medium uppercase tracking-[0.18em]"
                        style={{
                          fontSize: size === "sm" ? 7 : 8.5,
                          color: palette.ornament,
                        }}
                      >
                        Ust. Imat Ruhimat, M.M.
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* BACK COVER */}
            <div
              className={`book-face absolute inset-0 overflow-hidden rounded-l-[10px] rounded-r-[3px] border border-ink/30 ${
                book.backImage ? "" : "p-5 sm:p-6 flex flex-col justify-between"
              }`}
              style={{
                background: book.backImage ? "#FFFBF4" : palette.frontBg,
                transform: `rotateY(180deg) translateZ(${halfDepth}px)`,
                boxShadow:
                  "inset -3px 0 6px rgba(255,255,255,0.12), 0 22px 44px -16px rgba(30,20,21,0.5)",
              }}
            >
              {book.backImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={book.backImage}
                  alt={`Sampul belakang ${book.title}`}
                  className={imgClass}
                />
              ) : (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[6px]"
                    style={{
                      border: `1.5px solid ${palette.border}`,
                      opacity: 0.7,
                    }}
                  />
                  <div className="relative z-10 pt-1">
                    <div
                      className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] mb-2"
                      style={{ color: palette.ornament }}
                    >
                      Sinopsis Sampul Belakang
                    </div>
                    <p
                      className="leading-relaxed"
                      style={{
                        fontSize: size === "sm" ? 9.5 : 11.5,
                        color: palette.backText,
                      }}
                    >
                      {book.backSynopsis}
                    </p>
                  </div>

                  <div
                    className="relative z-10 my-3 border-y py-2.5"
                    style={{ borderColor: palette.border }}
                  >
                    <p
                      className="font-editorial italic leading-snug"
                      style={{
                        fontSize: size === "sm" ? 12 : 14.5,
                        color: palette.ornament,
                      }}
                    >
                      &ldquo;{book.backQuote.text}&rdquo;
                    </p>
                    <p
                      className="mt-1 font-mono text-[8.5px] uppercase tracking-wider"
                      style={{ color: palette.backMuted }}
                    >
                      — {book.backQuote.author}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-3 pb-1">
                    <div>
                      <div
                        className="font-mono text-[8px] font-semibold uppercase tracking-widest"
                        style={{ color: palette.backMuted }}
                      >
                        ISBN {book.isbn}
                      </div>
                      <div
                        className="font-mono text-[8px]"
                        style={{ color: palette.backMuted, opacity: 0.85 }}
                      >
                        {book.pages} Halaman · {book.edition}
                      </div>
                    </div>
                    <div className="bg-cream px-2 py-1.5 rounded-[3px] border border-ink/20">
                      <svg
                        viewBox="0 0 64 20"
                        width="54"
                        height="16"
                        aria-hidden="true"
                      >
                        {[
                          2, 5, 7, 11, 13, 16, 19, 21, 25, 28, 30, 34, 37, 40,
                          43, 46, 49, 53, 56, 59,
                        ].map((xPos, i) => (
                          <rect
                            key={xPos}
                            x={xPos}
                            y="1"
                            width={i % 3 === 0 ? 2 : 1}
                            height="18"
                            fill="#1E1415"
                          />
                        ))}
                      </svg>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* LEFT SPINE */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 flex items-center justify-center overflow-hidden"
              style={{
                width: dims.depth,
                background: palette.spineBg,
                transform: `rotateY(-90deg) translateZ(${halfDepth}px)`,
                borderLeft: "1px solid rgba(255,255,255,0.14)",
                borderRight: "1px solid rgba(30,20,21,0.45)",
              }}
            >
              {book.spineImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={book.spineImage}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <span
                  className="whitespace-nowrap font-mono font-semibold uppercase tracking-[0.2em]"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                    fontSize: size === "sm" ? 7.5 : 9,
                    color: "#FFFBF4",
                  }}
                >
                  {book.spineLabel}
                </span>
              )}
            </div>

            {/* RIGHT PAGE EDGES */}
            <div
              aria-hidden="true"
              className="book-page-edges absolute inset-y-[3px] right-0"
              style={{
                width: dims.depth - 4,
                transform: `rotateY(90deg) translateZ(${(dims.depth - 4) / 2 - 2}px)`,
                boxShadow: "inset 0 0 8px rgba(30,20,21,0.22)",
              }}
            />

            {/* TOP PAGE EDGES */}
            <div
              aria-hidden="true"
              className="book-page-edges absolute inset-x-[3px] top-0"
              style={{
                height: dims.depth - 4,
                transform: `rotateX(90deg) translateZ(${(dims.depth - 4) / 2 - 2}px)`,
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {allowFlip && showFlipButton && (
        <button
          type="button"
          onClick={() => setIsFlipped((v) => !v)}
          className={`mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ink/20 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
            buttonTone === "dark"
              ? "bg-cream text-ink hover:bg-gold"
              : "bg-cream text-ink hover:bg-gold"
          }`}
        >
          <ArrowsClockwise
            size={14}
            weight="bold"
            className={`transition-transform duration-300 ${isFlipped ? "rotate-180" : ""}`}
          />
          <span>{isFlipped ? "Lihat Sampul Depan" : "Balik Sampul Belakang"}</span>
        </button>
      )}
    </div>
  );
}
