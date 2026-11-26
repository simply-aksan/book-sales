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
    border: string;
    ornament: string;
    titleColor: string;
    subColor: string;
  }
> = {
  navy: {
    frontBg: "linear-gradient(148deg, #16263C 0%, #0D1827 56%, #09111C 100%)",
    spineBg: "linear-gradient(90deg, #070E18 0%, #15243A 55%, #0A1320 100%)",
    border: "rgba(214, 165, 91, 0.52)",
    ornament: "#D6A55B",
    titleColor: "#F4EFE6",
    subColor: "#C5D0DD",
  },
  emerald: {
    frontBg: "linear-gradient(148deg, #15352E 0%, #0D241F 56%, #081714 100%)",
    spineBg: "linear-gradient(90deg, #061210 0%, #173B33 55%, #0A1B17 100%)",
    border: "rgba(214, 165, 91, 0.52)",
    ornament: "#D6A55B",
    titleColor: "#F4EFE6",
    subColor: "#BDD2CB",
  },
  burgundy: {
    frontBg: "linear-gradient(148deg, #3D1C24 0%, #281016 56%, #1A090D 100%)",
    spineBg: "linear-gradient(90deg, #120609 0%, #441F28 55%, #1D0B10 100%)",
    border: "rgba(226, 181, 114, 0.52)",
    ornament: "#E2B572",
    titleColor: "#F6EFE8",
    subColor: "#DAC0C5",
  },
  obsidian: {
    frontBg: "linear-gradient(148deg, #1E232B 0%, #13171D 56%, #0D1014 100%)",
    spineBg: "linear-gradient(90deg, #090B0E 0%, #242A34 55%, #11151B 100%)",
    border: "rgba(214, 165, 91, 0.48)",
    ornament: "#D6A55B",
    titleColor: "#F2EFE9",
    subColor: "#B7C0CC",
  },
};

/**
 * Tactile 3D Hardcover Book with cursor-tracking studio lighting, realistic spine & page edges,
 * and an optional playful 180-degree flip to inspect the back cover synopsis & ISBN.
 */
export function InteractiveBook3D({
  book,
  size = "lg",
  allowFlip = true,
  initialTiltY = -20,
  className = "",
}: {
  book: BookItem;
  size?: "sm" | "md" | "lg";
  allowFlip?: boolean;
  initialTiltY?: number;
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
        {/* Ground studio shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full blur-2xl"
          style={{
            width: dims.w * 0.92,
            height: 30,
            background: "rgba(5, 10, 18, 0.62)",
          }}
        />

        {/* Interactive 3D Hardcover Assembly (outer handles cursor tilt, inner handles 180° flip) */}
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
              stiffness: 90,
              damping: 18,
            }}
          >
          {/* FRONT COVER */}
          <div
            className="book-face absolute inset-0 overflow-hidden rounded-r-[8px] rounded-l-[2px]"
            style={{
              background: palette.frontBg,
              transform: `translateZ(${halfDepth}px)`,
              boxShadow:
                "inset 3px 0 6px rgba(255,255,255,0.12), inset -1px 0 2px rgba(0,0,0,0.5), 0 24px 48px -18px rgba(4,9,18,0.7)",
            }}
          >
            {/* Specular Light Reflection */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                background:
                  "linear-gradient(112deg, transparent 22%, rgba(255,244,218,0.22) 48%, transparent 72%)",
                backgroundPositionX: sheenX,
                backgroundSize: "180% 100%",
              }}
            />

            {/* Hardcover spine crease line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-3 w-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,0.45), rgba(255,255,255,0.12))",
              }}
            />

            {/* Foil-stamped Inner Editorial Frame */}
            <div
              className="relative flex h-full flex-col justify-between p-5 sm:p-6"
              style={{ paddingLeft: size === "sm" ? 20 : 26 }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-[4px]"
                style={{ border: `1px solid ${palette.border}` }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[18px] rounded-[2px]"
                style={{ border: `1px solid ${palette.border}`, opacity: 0.35 }}
              />

              {/* Top Author & Edition Line */}
              <div className="relative z-10 flex items-center justify-between pt-1">
                <span
                  className="font-mono uppercase tracking-[0.2em]"
                  style={{
                    fontSize: size === "sm" ? 8 : 9.5,
                    color: palette.ornament,
                  }}
                >
                  {SITE_CONFIG.brandName}
                </span>
                <span
                  className="font-mono uppercase tracking-[0.14em]"
                  style={{
                    fontSize: size === "sm" ? 7.5 : 8.5,
                    color: palette.subColor,
                    opacity: 0.8,
                  }}
                >
                  {book.edition.split("·")[0].trim()}
                </span>
              </div>

              {/* Center Geometric Medallion & Display Title */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center px-1">
                {/* Crisp Pure-Geometry Octagram Emblem */}
                <svg
                  viewBox="0 0 80 80"
                  width={size === "sm" ? 44 : size === "md" ? 56 : 68}
                  height={size === "sm" ? 44 : size === "md" ? 56 : 68}
                  className="mb-4"
                  aria-hidden="true"
                >
                  <rect
                    x="18"
                    y="18"
                    width="44"
                    height="44"
                    fill="none"
                    stroke={palette.ornament}
                    strokeWidth="1"
                    strokeOpacity="0.8"
                  />
                  <rect
                    x="18"
                    y="18"
                    width="44"
                    height="44"
                    fill="none"
                    stroke={palette.ornament}
                    strokeWidth="1"
                    strokeOpacity="0.8"
                    transform="rotate(45 40 40)"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="16"
                    fill="none"
                    stroke={palette.ornament}
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="4"
                    fill={palette.ornament}
                    fillOpacity="0.9"
                  />
                </svg>

                <div
                  className="font-editorial tracking-tight leading-[0.98]"
                  style={{
                    fontSize:
                      size === "sm" ? "1.65rem" : size === "md" ? "2.15rem" : "2.75rem",
                    color: palette.titleColor,
                  }}
                >
                  {book.title}
                </div>

                <div
                  className="my-3 h-px w-12"
                  style={{ background: palette.ornament, opacity: 0.7 }}
                />

                <p
                  className="leading-snug"
                  style={{
                    fontSize: size === "sm" ? 10 : size === "md" ? 11.5 : 13,
                    color: palette.subColor,
                    maxWidth: "24ch",
                  }}
                >
                  {book.subtitle}
                </p>
              </div>

              {/* Bottom Publisher Colophon */}
              <div className="relative z-10 flex flex-col items-center pb-1 text-center">
                <span
                  className="font-mono uppercase tracking-[0.22em]"
                  style={{
                    fontSize: size === "sm" ? 7 : 8.5,
                    color: palette.ornament,
                    opacity: 0.88,
                  }}
                >
                  {SITE_CONFIG.publisherName}
                </span>
              </div>
            </div>
          </div>

          {/* BACK COVER */}
          <div
            className="book-face absolute inset-0 overflow-hidden rounded-l-[8px] rounded-r-[2px] p-5 sm:p-6 flex flex-col justify-between"
            style={{
              background: palette.frontBg,
              transform: `rotateY(180deg) translateZ(${halfDepth}px)`,
              boxShadow:
                "inset -3px 0 6px rgba(255,255,255,0.08), 0 24px 48px -18px rgba(4,9,18,0.7)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 rounded-[4px]"
              style={{ border: `1px solid ${palette.border}`, opacity: 0.55 }}
            />
            <div className="relative z-10 pt-1">
              <div
                className="font-mono text-[9px] uppercase tracking-[0.22em] mb-2"
                style={{ color: palette.ornament }}
              >
                Sinopsis Sampul Belakang
              </div>
              <p
                className="leading-relaxed"
                style={{
                  fontSize: size === "sm" ? 9.5 : 11.5,
                  color: palette.titleColor,
                  opacity: 0.9,
                }}
              >
                {book.backSynopsis}
              </p>
            </div>

            <div className="relative z-10 my-3 border-y border-ivory/15 py-2.5">
              <p
                className="font-editorial italic leading-snug"
                style={{
                  fontSize: size === "sm" ? 12.5 : 15,
                  color: palette.ornament,
                }}
              >
                &ldquo;{book.backQuote.text}&rdquo;
              </p>
              <p
                className="mt-1 font-mono text-[8.5px] uppercase tracking-wider"
                style={{ color: palette.subColor }}
              >
                — {book.backQuote.author}
              </p>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3 pb-1">
              <div>
                <div
                  className="font-mono text-[8px] uppercase tracking-widest"
                  style={{ color: palette.subColor }}
                >
                  ISBN {book.isbn}
                </div>
                <div
                  className="font-mono text-[8px]"
                  style={{ color: palette.subColor, opacity: 0.7 }}
                >
                  {book.pages} Halaman · {book.edition}
                </div>
              </div>
              {/* Crisp Vector Barcode */}
              <div className="bg-parchment px-2 py-1.5 rounded-[2px]">
                <svg
                  viewBox="0 0 64 20"
                  width="54"
                  height="16"
                  aria-hidden="true"
                >
                  {[
                    2, 5, 7, 11, 13, 16, 19, 21, 25, 28, 30, 34, 37, 40, 43, 46,
                    49, 53, 56, 59,
                  ].map((xPos, i) => (
                    <rect
                      key={xPos}
                      x={xPos}
                      y="1"
                      width={i % 3 === 0 ? 2 : 1}
                      height="18"
                      fill="#0B131E"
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
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              borderRight: "1px solid rgba(0,0,0,0.5)",
            }}
          >
            <span
              className="whitespace-nowrap font-mono uppercase tracking-[0.22em]"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
                fontSize: size === "sm" ? 7.5 : 9,
                color: palette.ornament,
                opacity: 0.9,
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
              boxShadow: "inset 0 0 8px rgba(11,19,30,0.22)",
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
          className="mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ivory/18 bg-navy-surface/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-muted transition-colors hover:border-gold hover:text-gold active:scale-[0.98]"
        >
          <ArrowsClockwise
            size={14}
            weight="regular"
            className={`transition-transform duration-300 ${isFlipped ? "rotate-180 text-gold" : ""}`}
          />
          <span>{isFlipped ? "Lihat Sampul Depan" : "Balik Sampul Belakang"}</span>
        </button>
      )}
    </div>
  );
}
