"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { FEATURED_BOOK, SITE_CONFIG } from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";

const NAV_LINKS = [
  { href: "/", code: "01", label: "Buku & Metode", shortLabel: "Buku" },
  { href: "/penulis", code: "02", label: "Biografi Penulis", shortLabel: "Penulis" },
  { href: "/kontak", code: "03", label: "Kontak & Lembaga", shortLabel: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openCheckout } = useCheckout();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLightBehind, setIsLightBehind] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const activeItem =
    NAV_LINKS.find((item) => item.href === pathname) ?? NAV_LINKS[0];

  // Detect whether the section behind the fixed header is light (parchment) or dark (abyss/navy)
  useEffect(() => {
    let rafId = 0;

    const checkBackdropTone = () => {
      rafId = 0;
      const sections = document.querySelectorAll<HTMLElement>("[data-nav-tone]");
      const probeY = 36;
      let nextLight = false;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          nextLight = el.dataset.navTone === "light";
          break;
        }
      }
      setIsLightBehind(nextLight);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkBackdropTone);
      }
    };

    checkBackdropTone();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-transparent"
    >
      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        {/* True 3-column grid on lg+ eliminates logo/nav collision at every width */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
          {/* Left Column: Mobile/Tablet Menu Trigger (< lg) OR Full Nav Pills (lg+) */}
          <div className="pointer-events-auto justify-self-start">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Buka menu navigasi"
              className={`inline-flex h-[36px] items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium tracking-[0.02em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden ${
                menuOpen
                  ? "bg-abyss text-ivory border border-gold/45 shadow-[0_2px_8px_rgba(11,19,30,0.28)]"
                  : "border border-ink/12 bg-parchment/95 text-ink shadow-[0_1px_5px_rgba(11,19,30,0.12)]"
              }`}
            >
              {menuOpen ? (
                <X size={14} weight="bold" />
              ) : (
                <List size={14} weight="bold" />
              )}
              <span>{activeItem.shortLabel}</span>
            </button>

            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-1.5 lg:flex"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex h-[32px] items-center rounded-full px-3.5 text-[11.5px] font-medium tracking-[0.02em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? isLightBehind
                          ? "bg-abyss text-ivory shadow-[0_2px_8px_rgba(11,19,30,0.18)]"
                          : "border border-gold/45 bg-abyss text-ivory shadow-[0_2px_8px_rgba(0,0,0,0.35)]"
                        : "border border-ink/10 bg-parchment/95 text-ink shadow-[0_1px_4px_rgba(11,19,30,0.08)] hover:bg-white"
                    }`}
                  >
                    {link.shortLabel}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Column: Adaptive Floating Brand Identity */}
          <Link
            href="/"
            className={`pointer-events-auto inline-flex items-center justify-self-center gap-1.5 sm:gap-2 rounded-full px-2.5 py-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isLightBehind
                ? "bg-parchment/80 backdrop-blur-md sm:bg-transparent sm:backdrop-blur-none"
                : "bg-abyss/65 backdrop-blur-md sm:bg-transparent sm:backdrop-blur-none"
            }`}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0 sm:h-[21px] sm:w-[21px]"
            >
              <circle
                cx="16"
                cy="16"
                r="14"
                stroke={isLightBehind ? "#0B131E" : "#F2EFE9"}
                strokeWidth="1.6"
              />
              <rect
                x="11.5"
                y="11.5"
                width="9"
                height="9"
                stroke={isLightBehind ? "#C47B52" : "#D6A55B"}
                strokeWidth="1.6"
                transform="rotate(45 16 16)"
              />
              <circle
                cx="16"
                cy="16"
                r="2.2"
                fill={isLightBehind ? "#C47B52" : "#D6A55B"}
              />
            </svg>
            <span
              className={`font-editorial text-sm font-normal tracking-[0.07em] whitespace-nowrap uppercase transition-colors duration-300 sm:text-lg sm:tracking-[0.1em] ${
                isLightBehind ? "text-ink" : "text-ivory"
              }`}
            >
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Right Column: Concise Edition Meta + Compact AksanLab-style CTA Pill */}
          <div className="pointer-events-auto flex items-center justify-self-end gap-3.5">
            <div
              className={`hidden flex-col text-right font-mono text-[10px] leading-tight tracking-[0.04em] transition-colors duration-300 xl:flex ${
                isLightBehind ? "text-ink/75" : "text-ivory/85"
              }`}
            >
              <span>{FEATURED_BOOK.edition}</span>
              <span>Metode 3-Jangkar</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openCheckout({
                  id: FEATURED_BOOK.id,
                  name: FEATURED_BOOK.title,
                  subtitle: "Edisi Hardcover Utama",
                  price: FEATURED_BOOK.price,
                  originalPrice: FEATURED_BOOK.originalPrice,
                  quantityLabel: "1 Eks. Hardcover Jejak Ayat",
                });
              }}
              aria-label="Pesan Buku Sekarang"
              className={`group inline-flex h-[36px] sm:h-[34px] shrink-0 items-center gap-1.5 sm:gap-2 rounded-full bg-abyss pr-1.5 pl-3 sm:pl-3.5 text-[11.5px] font-medium tracking-[0.02em] whitespace-nowrap text-ivory shadow-[0_2px_10px_rgba(11,19,30,0.2)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer ${
                isLightBehind ? "" : "border border-gold/40"
              }`}
            >
              <span>
                Pesan<span className="hidden sm:inline"> Buku</span>
              </span>
              <span className="inline-flex h-[24px] w-[24px] sm:h-[22px] sm:w-[22px] items-center justify-center rounded-full bg-gold text-abyss transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={13} weight="bold" />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Floating Drawer Panel (< lg) */}
        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Navigasi seluler"
            className="pointer-events-auto mt-2.5 w-full max-w-[270px] rounded-2xl border-2 border-ink bg-parchment/95 p-2 shadow-[6px_6px_0px_rgba(11,19,30,0.22)] backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "bg-abyss text-ivory"
                        : "text-ink hover:bg-parchment-tint"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] ${
                        active ? "text-gold" : "text-ink-muted"
                      }`}
                    >
                      {link.code}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
