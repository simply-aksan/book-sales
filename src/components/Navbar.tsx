"use client";

import Image from "next/image";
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
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const activeItem =
    NAV_LINKS.find((item) => item.href === pathname) ?? NAV_LINKS[0];

  // Detect whether the section behind the fixed header is light (paper/cream) or dark (crimson/red-deep)
  useEffect(() => {
    let rafId = 0;

    const checkBackdropTone = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 24);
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
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? isLightBehind
            ? "border-b border-ink/10 bg-paper/92 backdrop-blur-md shadow-sm lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none lg:shadow-none"
            : "border-b border-cream/15 bg-red-deep/92 backdrop-blur-md shadow-sm lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none lg:shadow-none"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-3 py-2 sm:px-6 sm:py-2.5 lg:px-8 lg:pt-4 lg:pb-0">
        {/* True 3-column grid eliminates logo/nav collision at every width */}
        <div className="grid grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
          {/* Left Column: Mobile Menu Trigger (< lg) OR Full Nav Pills (lg+) */}
          <div className="pointer-events-auto justify-self-start">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Buka menu navigasi"
              className={`inline-flex h-[44px] lg:h-[36px] items-center gap-1.5 rounded-full border border-ink/20 px-3 text-[11.5px] font-semibold tracking-[0.02em] whitespace-nowrap shadow-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden ${
                menuOpen
                  ? "bg-red-deep text-cream"
                  : "bg-cream/95 text-ink"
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
                    className={`inline-flex h-[34px] items-center rounded-full border px-3.5 text-[11.5px] font-semibold tracking-[0.02em] whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? isLightBehind
                          ? "border-crimson bg-crimson text-cream shadow-sm"
                          : "border-gold bg-gold text-ink shadow-sm"
                        : "border-ink/15 bg-cream/95 text-ink shadow-sm hover:bg-gold-soft"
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
            className={`pointer-events-auto inline-flex min-h-[44px] lg:min-h-0 min-w-0 max-w-full items-center justify-self-center gap-1.5 sm:gap-2 rounded-full px-2.5 sm:px-3 py-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isLightBehind
                ? "bg-paper/85 backdrop-blur-md"
                : "bg-red-deep/75 backdrop-blur-md"
            }`}
          >
            <span className="relative flex h-6 sm:h-7 w-7 sm:w-8 shrink-0 items-center justify-center">
              <Image
                src="/images/logo-alc-light.png"
                alt="Logo Ayat Learning Center"
                width={36}
                height={31}
                className={`h-full w-auto object-contain transition-opacity duration-300 ${
                  isLightBehind ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              />
              <Image
                src="/images/logo-alc-dark.png"
                alt=""
                aria-hidden="true"
                width={36}
                height={31}
                className={`absolute inset-0 m-auto h-full w-auto object-contain transition-opacity duration-300 ${
                  isLightBehind ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
              />
            </span>
            <span
              className={`font-editorial text-[10px] font-bold tracking-[0.02em] whitespace-nowrap uppercase transition-colors duration-300 sm:text-sm md:text-base sm:tracking-[0.06em] ${
                isLightBehind ? "text-ink" : "text-cream"
              }`}
            >
              <span className="sm:hidden">Ayat Learning</span>
              <span className="hidden sm:inline">{SITE_CONFIG.brandName}</span>
            </span>
          </Link>

          {/* Right Column: Compact CTA Pill */}
          <div className="pointer-events-auto flex items-center justify-self-end">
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
              className={`group inline-flex h-[44px] lg:h-[34px] shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border border-ink/20 pr-1.5 pl-3 sm:pl-3.5 text-[11.5px] font-semibold tracking-[0.02em] whitespace-nowrap shadow-md transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isLightBehind
                  ? "bg-crimson text-cream hover:bg-coral-deep"
                  : "bg-gold text-ink hover:bg-gold-soft"
              }`}
            >
              <span>
                Pesan<span className="hidden sm:inline"> Buku</span>
              </span>
              <span
                className={`inline-flex h-[24px] w-[24px] sm:h-[22px] sm:w-[22px] items-center justify-center rounded-full border border-ink/20 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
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
            className="pointer-events-auto mt-2.5 w-full max-w-[270px] rounded-2xl border border-ink/20 bg-cream/98 p-2 shadow-xl backdrop-blur-md lg:hidden"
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
