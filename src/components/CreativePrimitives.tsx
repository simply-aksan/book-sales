"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Per-letter playful riso hover morph.
 * Hovering each letter lifts it into expressive Fraunces italic with a playful tilt.
 */
export function EditorialHoverText({
  text,
  className = "",
  accentFirstLetter = false,
  hoverColor = "text-gold",
}: {
  text: string;
  className?: string;
  accentFirstLetter?: boolean;
  hoverColor?: "text-crimson" | "text-gold" | "text-cream" | "text-red-deep";
}) {
  const [activeChars, setActiveChars] = useState<Record<number, boolean>>({});
  const timersRef = useRef<Record<number, number>>({});

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerChar = (idx: number) => {
    setActiveChars((prev) => ({ ...prev, [idx]: true }));
    if (timersRef.current[idx]) {
      window.clearTimeout(timersRef.current[idx]);
    }
    timersRef.current[idx] = window.setTimeout(() => {
      setActiveChars((prev) => {
        if (!prev[idx]) return prev;
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 520);
  };

  const wordsWithOffsets = text.split(" ").reduce<
    Array<{ word: string; startOffset: number }>
  >((acc, word) => {
    const prev = acc[acc.length - 1];
    const startOffset = prev ? prev.startOffset + prev.word.length + 1 : 0;
    acc.push({ word, startOffset });
    return acc;
  }, []);

  return (
    <span className={className} aria-label={text}>
      {wordsWithOffsets.map(({ word, startOffset }, wordIdx) => (
        <span
          key={`${word}-${wordIdx}`}
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map((char, charIdx) => {
            const globalIdx = startOffset + charIdx;
            const isActive = Boolean(activeChars[globalIdx]);
            const isFirst = accentFirstLetter && globalIdx === 0;
            const tiltClass = globalIdx % 2 === 0 ? "-rotate-3" : "rotate-3";
            return (
              <span
                key={globalIdx}
                aria-hidden="true"
                onMouseEnter={() => triggerChar(globalIdx)}
                className={`inline-block transition-all duration-200 will-change-transform ${
                  isActive
                    ? `italic ${hoverColor} -translate-y-1 scale-[1.06] ${tiltClass}`
                    : isFirst
                      ? `italic ${hoverColor}`
                      : ""
                }`}
              >
                {char}
              </span>
            );
          })}
          {wordIdx < wordsWithOffsets.length - 1 && (
            <span className="inline-block w-[0.21em]" aria-hidden="true" />
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Tactile riso-print magnetic CTA button with ink border & offset press feel.
 */
export function MagneticButton({
  children,
  onClick,
  href,
  variant = "crimson",
  className = "",
  wrapperClassName = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?:
    | "crimson"
    | "red-deep"
    | "gold"
    | "cream"
    | "outline-ink"
    | "outline-cream"
    | "coral"
    | "teal"
    | "mustard"
    | "outline-dark"
    | "outline-light"
    | "ink";
  className?: string;
  wrapperClassName?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 240, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 240, damping: 18, mass: 0.35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.16);
    rawY.set(dy * 0.16);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses: Record<string, string> = {
    crimson:
      "bg-crimson text-cream border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-coral-deep hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(30,20,21,0.42)] active:translate-y-0",
    "red-deep":
      "bg-red-deep text-cream border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-crimson hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(30,20,21,0.42)] active:translate-y-0",
    gold:
      "bg-gold text-ink border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-gold-soft hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(30,20,21,0.42)] active:translate-y-0",
    cream:
      "bg-cream text-ink border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.3)] hover:bg-gold hover:-translate-y-0.5 active:translate-y-0",
    "outline-ink":
      "bg-cream text-ink border border-ink/25 font-semibold shadow-[0_10px_24px_-12px_rgba(30,20,21,0.22)] hover:border-crimson hover:bg-gold/90 hover:-translate-y-0.5 active:translate-y-0",
    "outline-cream":
      "bg-red-deep/35 text-cream border border-cream/70 font-semibold shadow-[0_10px_24px_-12px_rgba(30,20,21,0.35)] hover:bg-cream hover:text-red-deep hover:-translate-y-0.5 active:translate-y-0",
    // Legacy aliases mapped cleanly to Red Riso
    coral:
      "bg-crimson text-cream border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-coral-deep hover:-translate-y-0.5 active:translate-y-0",
    teal:
      "bg-red-deep text-cream border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-crimson hover:-translate-y-0.5 active:translate-y-0",
    mustard:
      "bg-gold text-ink border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-gold-soft hover:-translate-y-0.5 active:translate-y-0",
    "outline-dark":
      "bg-transparent text-cream border border-cream/75 font-semibold shadow-sm hover:bg-cream hover:text-red-deep",
    "outline-light":
      "bg-cream text-ink border border-ink/25 font-semibold shadow-sm hover:bg-gold",
    ink:
      "bg-ink text-cream border border-ink/20 font-semibold shadow-[0_12px_28px_-10px_rgba(30,20,21,0.34)] hover:bg-red-deep",
  };

  const baseClass = `inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm tracking-wide transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantClasses[variant]} ${className}`;

  const defaultWrapper = className.includes("w-full")
    ? "block w-full"
    : "inline-block";

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={wrapperClassName || defaultWrapper}
    >
      {href ? (
        <a href={href} className={baseClass} aria-label={ariaLabel}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

/**
 * Playful 16-point scalloped riso-print rotating stamp seal.
 */
export function RotatingSeal({
  text = "AYAT LEARNING CENTER · METODE AYAT · ",
  centerLabel = "60K",
  size = 114,
  tone = "gold",
}: {
  text?: string;
  centerLabel?: string;
  size?: number;
  tone?: "gold" | "crimson" | "red-deep" | "cream" | "ink";
}) {
  const pathId = useId();

  const palette = {
    gold: { bg: "#F2B63D", stroke: "#1E1415", text: "#1E1415" },
    crimson: { bg: "#C8282B", stroke: "#1E1415", text: "#FFFBF4" },
    "red-deep": { bg: "#7E1418", stroke: "#1E1415", text: "#F2B63D" },
    cream: { bg: "#FFFBF4", stroke: "#1E1415", text: "#C8282B" },
    ink: { bg: "#1E1415", stroke: "#FFFBF4", text: "#F2B63D" },
  }[tone];

  const scallopPath =
    "M60 3 L67 9 L76 5 L81 13 L91 12 L94 21 L104 23 L104 33 L113 38 L110 47 L117 55 L112 63 L117 72 L109 78 L111 88 L102 92 L101 102 L91 103 L87 112 L77 110 L71 117 L62 112 L54 117 L47 110 L37 112 L33 103 L23 102 L22 92 L13 88 L15 78 L7 72 L12 63 L7 55 L14 47 L11 38 L20 33 L20 23 L30 21 L33 12 L43 13 L48 5 L57 9 Z";

  return (
    <div
      style={{ width: size, height: size }}
      className="relative select-none pointer-events-none drop-shadow-[0_10px_20px_rgba(30,20,21,0.28)]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <path
          d={scallopPath}
          fill={palette.bg}
          stroke={palette.stroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle
          cx="60"
          cy="60"
          r="25"
          fill="none"
          stroke={palette.text}
          strokeWidth="1"
          strokeOpacity="0.6"
          strokeDasharray="2 3"
        />
        <text
          fill={palette.text}
          fontSize="5.8"
          letterSpacing="1.15"
          className="font-mono uppercase font-semibold"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="0%"
            textLength="228"
            lengthAdjust="spacing"
          >
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-editorial italic font-bold text-2xl leading-none"
          style={{ color: palette.text }}
        >
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Riso sticker tag for callouts & badges (always straight, no tilt).
 */
export function RisoSticker({
  children,
  tone = "gold",
  className = "",
}: {
  children: ReactNode;
  tone?: "gold" | "crimson" | "red-deep" | "cream";
  className?: string;
}) {
  const toneClass = {
    gold: "bg-gold text-ink border-ink/15",
    crimson: "bg-crimson text-cream border-ink/15",
    "red-deep": "bg-red-deep text-cream border-ink/15",
    cream: "bg-cream text-ink border-ink/15",
  }[tone];

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] shadow-sm sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em] ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Kinetic riso print marquee ribbon.
 */
export function KineticMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="relative w-full overflow-hidden border-y border-ink/15 bg-gold bg-halftone-gold py-3.5 select-none"
      aria-label="Sorotan Ayat Learning Center"
    >
      <div className="animate-marquee items-center gap-7">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-7 whitespace-nowrap font-editorial text-lg font-semibold italic tracking-tight text-ink sm:text-xl"
          >
            <span>{label}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M8 0L10 6L16 8L10 10L8 16L6 10L0 8L6 6Z"
                fill={idx % 2 === 0 ? "#C8282B" : "#7E1418"}
              />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Riso print registration corner crosshairs.
 */
export function CropMarks({
  tone = "dark",
}: {
  tone?: "light" | "dark";
}) {
  const color = tone === "light" ? "border-cream/30" : "border-ink/20";
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l ${color}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r ${color}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${color}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${color}`}
      />
    </>
  );
}
