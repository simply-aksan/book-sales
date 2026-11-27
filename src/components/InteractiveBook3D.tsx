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
  teal: {
    frontBg: "linear-gradient(150deg, #16726B 0%, #125C56 58%, #0D4440 100%)",
    spineBg: "linear-gradient(90deg, #09322F 0%, #16726B 55%, #0D4742 100%)",
    bandBg: "#EE5A3C",
    border: "rgba(243, 180, 60, 0.72)",
    ornament: "#F3B43C",
    secondaryOrnament: "#EE5A3C",
    titleColor: "#FFF8EA",
    titleShadow: "2px 2px 0 rgba(238, 90, 60, 0.9)",
    subColor: "#E5F0EC",
    backText: "#FFF8EA",
    backMuted: "#C4DDD6",
  },
  coral: {
    frontBg: "linear-gradient(150deg, #F16649 0%, #E05033 58%, #C43D23 100%)",
    spineBg: "linear-gradient(90deg, #982A16 0%, #EE5A3C 55%, #B8371E 100%)",
    bandBg: "#13625C",
    border: "rgba(255, 248, 234, 0.72)",
    ornament: "#F3B43C",
    secondaryOrnament: "#13625C",
    titleColor: "#FFF8EA",
    titleShadow: "2px 2px 0 rgba(19, 98, 92, 0.85)",
    subColor: "#FFE8DF",
    backText: "#FFF8EA",
    backMuted: "#FFD7C9",
  },
  mustard: {
    frontBg: "linear-gradient(150deg, #F6BE4D 0%, #EFA92F 58%, #DF941F 100%)",
    spineBg: "linear-gradient(90deg, #B57310 0%, #F3B43C 55%, #CE8619 100%)",
    bandBg: "#13625C",
    border: "rgba(29, 43, 41, 0.55)",
    ornament: "#13625C",
    secondaryOrnament: "#EE5A3C",
    titleColor: "#1D2B29",
    titleShadow: "2px 2px 0 rgba(255, 248, 234, 0.85)",
    subColor: "#283B38",
    backText: "#1D2B29",
    backMuted: "#3E4D4A",
  },
  cream: {
    frontBg: "linear-gradient(150deg, #FFFBF1 0%, #F5EAD2 58%, #EADAC0 100%)",
    spineBg: "linear-gradient(90deg, #13625C 0%, #197A73 55%, #0E4B46 100%)",
    bandBg: "#EE5A3C",
    border: "rgba(19, 98, 92, 0.5)",
    ornament: "#EE5A3C",
    secondaryOrnament: "#13625C",
    titleColor: "#1D2B29",
    titleShadow: "2px 2px 0 rgba(243, 180, 60, 0.9)",
    subColor: "#3D4E4B",
    backText: "#1D2B29",
    backMuted: "#4F5D5A",
  },
};

/**
 * Tactile Riso-Print 3D Hardcover Book with cursor-tracking tilt, crisp print geometry,
 * spine & paper edges, and a playful 180-degree flip to inspect the back cover.
 */
export function InteractiveBook3D({
  book,
  size = "lg",
  allowFlip = true,
  initialTiltY = -20,
  buttonTone = "light",
  className = "",
}: {
  book: BookItem;
  size?: "sm" | "md" | "lg";
  allowFlip?: boolean;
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
            background: "rgba(29, 43, 41, 0.34)",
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
              className="book-face absolute inset-0 overflow-hidden rounded-r-[10px] rounded-l-[3px] border border-ink/25"
              style={{
                background: palette.frontBg,
                transform: `translateZ(${halfDepth}px)`,
                boxShadow:
                  "inset 3px 0 6px rgba(255,255,255,0.18), inset -1px 0 2px rgba(29,43,41,0.3), 0 22px 44px -16px rgba(29,43,41,0.45)",
              }}
            >
              {/* Subtle Riso Halftone Dot Grain on Cover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(29,43,41,0.45) 1px, transparent 1.3px)",
                  backgroundSize: "10px 10px",
                }}
              />

              {/* Specular Light Reflection */}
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

              {/* Hardcover spine crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3 w-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(29,43,41,0.38), rgba(255,255,255,0.2))",
                }}
              />

              {/* Graphic Riso Arch & Frame */}
              <div
                className="relative flex h-full flex-col justify-between p-5 sm:p-6"
                style={{ paddingLeft: size === "sm" ? 20 : 26 }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[6px]"
                  style={{ border: `1.5px solid ${palette.border}` }}
                />

                {/* Top Author & Edition Strip */}
                <div className="relative z-10 flex items-center justify-between pt-0.5">
                  <span
                    className="font-mono font-semibold uppercase tracking-[0.18em]"
                    style={{
                      fontSize: size === "sm" ? 8 : 9.5,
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
                      color: "#FFF8EA",
                    }}
                  >
                    {book.edition.split("·")[0].trim()}
                  </span>
                </div>

                {/* Center Playful Riso Geometric Motif & Display Title */}
                <div className="relative z-10 my-auto flex flex-col items-center text-center px-1">
                  {/* Overprint Geometric Arch & Sun Emblem */}
                  <svg
                    viewBox="0 0 92 82"
                    width={size === "sm" ? 56 : size === "md" ? 72 : 88}
                    height={size === "sm" ? 50 : size === "md" ? 64 : 78}
                    className="mb-3"
                    aria-hidden="true"
                  >
                    {/* Offset secondary shadow arch */}
                    <path
                      d="M22 72 V38 A26 26 0 0 1 74 38 V72 Z"
                      fill={palette.secondaryOrnament}
                      fillOpacity="0.88"
                    />
                    {/* Foreground crisp primary arch */}
                    <path
                      d="M17 68 V34 A26 26 0 0 1 69 34 V68 Z"
                      fill={palette.ornament}
                      stroke="#1D2B29"
                      strokeWidth="1.6"
                    />
                    {/* Inner geometric 8-point star cutout */}
                    <path
                      d="M43 18 L46 28 L56 31 L46 34 L43 44 L40 34 L30 31 L40 28 Z"
                      fill="#FFF8EA"
                    />
                    {/* Horizontal riso registration lines */}
                    <line
                      x1="28"
                      y1="54"
                      x2="58"
                      y2="54"
                      stroke="#1D2B29"
                      strokeWidth="1.4"
                    />
                    <line
                      x1="34"
                      y1="60"
                      x2="52"
                      y2="60"
                      stroke="#1D2B29"
                      strokeWidth="1.4"
                    />
                  </svg>

                  <div
                    className="font-editorial font-bold tracking-tight leading-[0.98]"
                    style={{
                      fontSize:
                        size === "sm"
                          ? "1.55rem"
                          : size === "md"
                            ? "2.05rem"
                            : "2.65rem",
                      color: palette.titleColor,
                      textShadow: palette.titleShadow,
                    }}
                  >
                    {book.title}
                  </div>

                  <p
                    className="mt-2.5 leading-snug font-medium"
                    style={{
                      fontSize: size === "sm" ? 9.5 : size === "md" ? 11.5 : 13,
                      color: palette.subColor,
                      maxWidth: "24ch",
                    }}
                  >
                    {book.subtitle}
                  </p>
                </div>

                {/* Bottom Publisher Colophon */}
                <div className="relative z-10 flex flex-col items-center pb-0.5 text-center">
                  <span
                    className="font-mono font-medium uppercase tracking-[0.18em]"
                    style={{
                      fontSize: size === "sm" ? 7 : 8.5,
                      color: palette.ornament,
                    }}
                  >
                    {SITE_CONFIG.publisherName}
                  </span>
                </div>
              </div>
            </div>

            {/* BACK COVER */}
            <div
              className="book-face absolute inset-0 overflow-hidden rounded-l-[10px] rounded-r-[3px] border border-ink/25 p-5 sm:p-6 flex flex-col justify-between"
              style={{
                background: palette.frontBg,
                transform: `rotateY(180deg) translateZ(${halfDepth}px)`,
                boxShadow:
                  "inset -3px 0 6px rgba(255,255,255,0.12), 0 22px 44px -16px rgba(29,43,41,0.45)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[6px]"
                style={{ border: `1.5px solid ${palette.border}`, opacity: 0.7 }}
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
                      2, 5, 7, 11, 13, 16, 19, 21, 25, 28, 30, 34, 37, 40, 43,
                      46, 49, 53, 56, 59,
                    ].map((xPos, i) => (
                      <rect
                        key={xPos}
                        x={xPos}
                        y="1"
                        width={i % 3 === 0 ? 2 : 1}
                        height="18"
                        fill="#1D2B29"
                      />
                    ))}
                  </svg>
                </div>
              </div>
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
                borderRight: "1px solid rgba(29,43,41,0.45)",
              }}
            >
              <span
                className="whitespace-nowrap font-mono font-semibold uppercase tracking-[0.2em]"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                  fontSize: size === "sm" ? 7.5 : 9,
                  color: "#FFF8EA",
                }}
              >
                {book.spineLabel}
              </span>
            </div>

            {/* RIGHT PAGE EDGES */}
            <div
              aria-hidden="true"
              className="book-page-edges absolute inset-y-[3px] right-0"
              style={{
                width: dims.depth - 4,
                transform: `rotateY(90deg) translateZ(${(dims.depth - 4) / 2 - 2}px)`,
                boxShadow: "inset 0 0 8px rgba(29,43,41,0.2)",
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

      {allowFlip && (
        <button
          type="button"
          onClick={() => setIsFlipped((v) => !v)}
          className={`mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-full border-2 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-all active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
            buttonTone === "dark"
              ? "border-cream/80 bg-teal text-cream shadow-[3px_3px_0_#F3B43C] hover:bg-mustard hover:text-ink hover:border-ink"
              : "border-ink bg-cream text-ink shadow-[3px_3px_0_#1D2B29] hover:bg-mustard"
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
