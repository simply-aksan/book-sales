"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Per-letter playful editorial hover morph (inspired by studio typography toys).
 * Hovering a letter briefly lifts it into expressive italic gold serif.
 */
export function EditorialHoverText({
  text,
  className = "",
  accentFirstLetter = false,
}: {
  text: string;
  className?: string;
  accentFirstLetter?: boolean;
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
            return (
              <span
                key={globalIdx}
                aria-hidden="true"
                onMouseEnter={() => triggerChar(globalIdx)}
                className={`inline-block transition-all duration-200 will-change-transform ${
                  isActive
                    ? "italic text-gold -translate-y-1 scale-[1.06]"
                    : isFirst
                      ? "italic text-gold"
                      : ""
                }`}
              >
                {char}
              </span>
            );
          })}
          {wordIdx < wordsWithOffsets.length - 1 && (
            <span className="inline-block w-[0.19em]" aria-hidden="true" />
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Magnetic CTA button using Framer Motion values outside React render loop.
 */
export function MagneticButton({
  children,
  onClick,
  href,
  variant = "gold",
  className = "",
  wrapperClassName = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "gold" | "outline-dark" | "outline-light" | "ink";
  className?: string;
  wrapperClassName?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.18);
    rawY.set(dy * 0.18);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses = {
    gold: "bg-gold text-abyss hover:bg-gold-soft font-semibold shadow-[0_12px_30px_-10px_rgba(214,165,91,0.45)]",
    "outline-dark":
      "border border-ivory/25 text-ivory hover:border-gold hover:text-gold bg-transparent",
    "outline-light":
      "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-parchment bg-transparent",
    ink: "bg-abyss text-ivory hover:bg-navy-elevated font-semibold shadow-[0_12px_30px_-12px_rgba(11,19,30,0.45)]",
  }[variant];

  const baseClass = `inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm tracking-wide transition-colors duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantClasses} ${className}`;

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
 * Graphic print-house circular editorial seal that rotates slowly.
 */
export function RotatingSeal({
  text = "EDISI HARDCOVER · METODE 3-JANGKAR · USTADZ IMAT · ",
  centerLabel = "IV",
  size = 112,
  tone = "gold",
}: {
  text?: string;
  centerLabel?: string;
  size?: number;
  tone?: "gold" | "ink";
}) {
  const pathId = useId();
  const strokeColor = tone === "gold" ? "#D6A55B" : "#0B131E";
  const textColor = tone === "gold" ? "#E6C286" : "#0B131E";
  const bgFill =
    tone === "gold" ? "rgba(11, 19, 30, 0.82)" : "rgba(242, 239, 233, 0.92)";

  return (
    <div
      style={{ width: size, height: size }}
      className="relative select-none pointer-events-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow drop-shadow-sm"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill={bgFill}
          stroke={strokeColor}
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <circle
          cx="60"
          cy="60"
          r="30"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.75"
          strokeOpacity="0.4"
          strokeDasharray="2 3"
        />
        <text
          fill={textColor}
          fontSize="6"
          letterSpacing="1.2"
          className="font-mono uppercase font-medium"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="0%"
            textLength="256"
            lengthAdjust="spacing"
          >
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-editorial italic text-xl leading-none"
          style={{ color: textColor }}
        >
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Kinetic editorial ribbon with geometric diamond separators.
 */
export function KineticMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="relative w-full overflow-hidden border-y border-ivory/12 bg-navy-surface py-3.5 select-none"
      aria-label="Sorotan metode buku"
    >
      <div className="animate-marquee items-center gap-8">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em] text-ivory-muted"
          >
            <span>{label}</span>
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 bg-gold/80"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Graphic designer print crop marks placed in corners of specimen blocks.
 */
export function CropMarks({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const color = tone === "light" ? "border-ivory/25" : "border-ink/25";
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
