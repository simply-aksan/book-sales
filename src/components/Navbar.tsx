"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { FLAGSHIP_BOOKS, SITE_CONFIG } from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";

const NAV_LINKS = [
  { href: "/", code: "01", label: "Beranda", shortLabel: "Beranda" },
  { href: "/karya-lain", code: "02", label: "Karya Lain", shortLabel: "Karya Lain" },
  { href: "/penulis", code: "03", label: "Biografi Penulis", shortLabel: "Penulis" },
  { href: "/kontak", code: "04", label: "Kontak & Lembaga", shortLabel: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openCheckout } = useCheckout();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLightBehind, setIsLightBehind] = useState(pathname !== "/");
  const headerRef = useRef<HTMLElement>(null);

  const activeItem =
    NAV_LINKS.find((item) => item.href === pathname) ?? NAV_LINKS[0];

  // Detect whether the section behind the fixed header is light (paper/cream) or dark (crimson/red-deep)
  useEffect(() => {
    let rafId = 0;

    const checkBackdropTone = () => {
      rafId = 0;
      const sections = document.querySelectorAll<HTMLElement>("[data-nav-tone]");
      const probeY = 36;
      let nextLight = pathname !== "/";
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          nextLight = el.dataset.navTone !== "dark";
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

  const flagship = FLAGSHIP_BOOKS[0];

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-transparent"
    >
      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        {/* True 3-column grid eliminates logo/nav collision at every width */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
          {/* Left Column: Mobile Menu Trigger (< lg) OR Full Nav Pills (lg+) */}
          <div className="pointer-events-auto justify-self-start">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Buka menu navigasi"
              className={`inline-flex h-[36px] items-center gap-1.5 rounded-full border-2 border-ink px-3 text-[11.5px] font-semibold tracking-[0.02em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden ${
                menuOpen
                  ? "bg-red-deep text-cream shadow-[2px_2px_0_#1E1415]"
                  : "bg-cream/95 text-ink shadow-[2px_2px_0_#1E1415]"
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
                    className={`inline-flex h-[34px] items-center rounded-full border-2 px-3 text-[11.5px] font-semibold tracking-[0.02em] whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? isLightBehind
                          ? "border-ink bg-crimson text-cream shadow-[2px_2px_0_#1E1415]"
                          : "border-ink bg-gold text-ink shadow-[2px_2px_0_#1E1415]"
                        : "border-ink/80 bg-cream/95 text-ink shadow-[2px_2px_0_rgba(30,20,21,0.18)] hover:bg-gold-soft"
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
            className={`pointer-events-auto inline-flex items-center justify-self-center gap-1.5 sm:gap-2 rounded-full px-3 py-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isLightBehind
                ? "bg-paper/85 backdrop-blur-md"
                : "bg-red-deep/75 backdrop-blur-md"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle
                cx="13"
                cy="16"
                r="10"
                fill={isLightBehind ? "#C8282B" : "#FFFBF4"}
                fillOpacity="0.92"
              />
              <circle
                cx="19"
                cy="16"
                r="10"
                fill="#F2B63D"
                fillOpacity="0.9"
              />
              <circle
                cx="16"
                cy="16"
                r="3.2"
                fill={isLightBehind ? "#7E1418" : "#C8282B"}
              />
            </svg>
            <span
              className={`font-editorial text-sm font-bold tracking-[0.05em] whitespace-nowrap uppercase transition-colors duration-300 sm:text-base sm:tracking-[0.07em] ${
                isLightBehind ? "text-ink" : "text-cream"
              }`}
            >
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Right Column: Concise Edition Meta + Compact CTA Pill */}
          <div className="pointer-events-auto flex items-center justify-self-end gap-3.5">
            <div
              className={`hidden flex-col text-right font-mono text-[10px] leading-tight tracking-[0.04em] transition-colors duration-300 xl:flex ${
                isLightBehind ? "text-ink-muted" : "text-cream/90"
              }`}
            >
              <span>{SITE_CONFIG.brandSubline}</span>
              <span>2 Buku Utama</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openCheckout({
                  id: flagship.id,
                  name: flagship.title,
                  subtitle: flagship.subtitle,
                  bookOnlyPrice: flagship.price,
                  bookOnlyOriginalPrice: flagship.originalPrice,
                  supportsTrainingBundle: true,
                  onlineBundlePrice: flagship.onlineBundlePrice,
                  offlineBundlePrice: flagship.offlineBundlePrice,
                  defaultMode: "training-online",
                  quantityLabel: "1 Eks. Hardcover",
                });
              }}
              aria-label="Pesan Buku Sekarang"
              className={`group inline-flex h-[36px] sm:h-[34px] shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border-2 border-ink pr-1.5 pl-3 sm:pl-3.5 text-[11.5px] font-semibold tracking-[0.02em] whitespace-nowrap shadow-[3px_3px_0_#1E1415] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isLightBehind
                  ? "bg-crimson text-cream hover:bg-coral-deep"
                  : "bg-gold text-ink hover:bg-gold-soft"
              }`}
            >
              <span>
                Pesan<span className="hidden sm:inline"> Buku</span>
              </span>
              <span
                className={`inline-flex h-[24px] w-[24px] sm:h-[22px] sm:w-[22px] items-center justify-center rounded-full border border-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  isLightBehind
                    ? "bg-gold text-ink"
                    : "bg-crimson text-cream"
                }`}
              >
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
            className="pointer-events-auto mt-2.5 w-full max-w-[270px] rounded-2xl border-2 border-ink bg-cream/98 p-2 shadow-[6px_6px_0_#1E1415] backdrop-blur-md lg:hidden"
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
                        ? "bg-crimson text-cream"
                        : "text-ink hover:bg-gold-soft/60"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] ${
                        active ? "text-gold" : "text-crimson"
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
