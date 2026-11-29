"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "@phosphor-icons/react";
import { useCheckout } from "@/components/CheckoutContext";
import { FLAGSHIP_BOOKS } from "@/data/site-content";

export function MobileStickyBar() {
  const pathname = usePathname();
  const { isOpen, openCheckout } = useCheckout();
  const [pastFold, setPastFold] = useState(false);
  const [hiddenBySection, setHiddenBySection] = useState(false);

  const flagship = FLAGSHIP_BOOKS[0];

  useEffect(() => {
    const threshold = pathname === "/" ? 520 : 200;
    const onScroll = () => setPastFold(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll("#opsi-pembelian, #konsultasi-admin, footer")
    );
    if (targets.length === 0) return;

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        }
        setHiddenBySection(visibleSet.size > 0);
      },
      { threshold: 0.08 }
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  const shouldShow = pastFold && !hiddenBySection && !isOpen;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/30 bg-red-deep/95 px-3.5 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] text-cream shadow-[0_-10px_28px_-10px_rgba(30,20,21,0.45)] backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <div className="font-editorial text-sm font-bold leading-tight text-cream truncate">
                Metode Ayat · Juz 30
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-gold truncate">
                Buku &amp; Paket Training
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {pathname === "/" && (
                <a
                  href="#video-penjelasan"
                  aria-label="Tonton video penjelasan Metode Ayat"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/35 bg-crimson text-gold transition-colors hover:bg-cream hover:text-crimson"
                >
                  <PlayCircle size={20} weight="fill" />
                </a>
              )}
              <button
                type="button"
                onClick={() =>
                  openCheckout({
                    id: flagship.id,
                    name: `${flagship.title} (Juz 30)`,
                    subtitle: flagship.subtitle,
                    bookOnlyPrice: flagship.price,
                    bookOnlyOriginalPrice: flagship.originalPrice,
                    supportsTrainingBundle: true,
                    onlineBundlePrice: flagship.onlineBundlePrice,
                    offlineBundlePrice: flagship.offlineBundlePrice,
                    defaultMode: "training-online",
                    quantityLabel: "1 Eks. Hardcover Juz 30",
                  })
                }
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/20 bg-gold px-4 text-xs font-bold text-ink shadow-md transition-transform active:scale-[0.98] cursor-pointer"
              >
                <span>Pesan Sekarang</span>
                <ArrowRight size={14} weight="bold" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
