"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BellRinging, X } from "@phosphor-icons/react";
import { SOCIAL_PROOF_NOTIFICATIONS } from "@/data/site-content";
import { useCheckout } from "@/components/CheckoutContext";

// Sample order notifications for social proof; ready to wire to real order webhooks later.
export function SocialProofToast() {
  const { isOpen } = useCheckout();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const [heroClear, setHeroClear] = useState(true);

  useEffect(() => {
    const syncViewport = () => {
      const isNarrow = window.innerWidth < 1024;
      setHeroClear(!isNarrow || window.scrollY > 120);
    };
    syncViewport();
    window.addEventListener("scroll", syncViewport, { passive: true });
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncViewport);
      window.removeEventListener("resize", syncViewport);
    };
  }, []);

  useEffect(() => {
    if (dismissed) return;

    let cycleTimer: number | undefined;
    let hideTimer: number | undefined;

    const showCycle = (nextDelay: number) => {
      cycleTimer = window.setTimeout(() => {
        setVisible(true);
        hideTimer = window.setTimeout(() => {
          setVisible(false);
          setIndex((prev) => (prev + 1) % SOCIAL_PROOF_NOTIFICATIONS.length);
          showCycle(9000);
        }, 6000);
      }, nextDelay);
    };

    showCycle(4500);

    return () => {
      if (cycleTimer) window.clearTimeout(cycleTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [dismissed]);

  if (dismissed || isOpen || !heroClear) return null;

  const current =
    SOCIAL_PROOF_NOTIFICATIONS[index % SOCIAL_PROOF_NOTIFICATIONS.length];

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key={current.id}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          className="fixed bottom-[78px] left-3 right-3 z-25 sm:left-auto sm:right-5 sm:max-w-[335px] lg:bottom-4 lg:z-30"
        >
          <div className="flex items-center gap-2.5 rounded-xl border border-ink/20 bg-gold px-3.5 py-2 text-ink shadow-[0_14px_32px_-12px_rgba(30,20,21,0.34)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-crimson shadow-sm">
              <BellRinging size={16} weight="fill" />
            </span>

            <div className="min-w-0 flex-1 text-[11.5px] leading-snug text-ink">
              <p>
                Alhamdulillah!{" "}
                <strong className="font-bold text-red-deep">
                  {current.name}
                </strong>{" "}
                ({current.city}) memesan{" "}
                <strong className="font-semibold">{current.product}</strong>.{" "}
                <span className="text-ink/80">· {current.timeAgo}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Tutup notifikasi"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-ink/10 hover:text-ink cursor-pointer"
            >
              <X size={14} weight="bold" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
