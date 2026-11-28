"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bank,
  BookOpen,
  Check,
  CheckCircle,
  Copy,
  GraduationCap,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  UsersThree,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { useCheckout, type PurchaseMode } from "@/components/CheckoutContext";
import {
  SITE_CONFIG,
  buildWhatsAppOrderUrl,
  formatRupiah,
} from "@/data/site-content";

type Step = "form" | "payment" | "done";
type PaymentMethod =
  | "QRIS Instan"
  | "Virtual Account BSI"
  | "Virtual Account Mandiri";

export function CheckoutDrawer() {
  const { isOpen, sessionKey, closeCheckout, selectedItem, utmSource } =
    useCheckout();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCheckout]);

  return (
    <AnimatePresence>
      {isOpen && (
        <CheckoutDrawerPanel
          key={sessionKey}
          sessionKey={sessionKey}
          selectedItem={selectedItem}
          utmSource={utmSource}
          closeCheckout={closeCheckout}
        />
      )}
    </AnimatePresence>
  );
}

function CheckoutDrawerPanel({
  sessionKey,
  selectedItem,
  utmSource,
  closeCheckout,
}: {
  sessionKey: number;
  selectedItem: ReturnType<typeof useCheckout>["selectedItem"];
  utmSource: string;
  closeCheckout: () => void;
}) {
  const initialMode: PurchaseMode = selectedItem.supportsTrainingBundle
    ? selectedItem.defaultMode ?? "training-online"
    : "book-only";

  const [step, setStep] = useState<Step>("form");
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>(initialMode);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("QRIS Instan");
  const [isSimulatingPayment, setIsSimulatingPayment] = useState(false);
  const [copiedVa, setCopiedVa] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const orderCode = `IMAT-2026-${String(4100 + ((sessionKey * 373) % 5800))}`;

  const isTraining =
    purchaseMode === "training-online" || purchaseMode === "training-offline";

  const unitPrice =
    purchaseMode === "training-online" && selectedItem.onlineBundlePrice
      ? selectedItem.onlineBundlePrice
      : purchaseMode === "training-offline" && selectedItem.offlineBundlePrice
        ? selectedItem.offlineBundlePrice
        : selectedItem.bookOnlyPrice;

  const totalPrice = unitPrice * quantity;

  const virtualAccountNumber =
    paymentMethod === "Virtual Account BSI"
      ? "9008 2611 4819 0201"
      : "8801 7742 0019 4819";

  const modeDisplayLabel =
    purchaseMode === "training-online"
      ? "Buku + Training Online (Grup WA)"
      : purchaseMode === "training-offline"
        ? "Buku + Training Offline (Grup WA)"
        : "Buku Saja (Mandiri)";

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppOrderUrl({
        orderCode,
        itemName: selectedItem.name,
        purchaseMode,
        quantity,
        totalPrice,
        customerName: customerName.trim() || "Calon Pembaca",
        customerPhone: customerPhone.trim() || "-",
        shippingAddress: shippingAddress.trim() || "-",
        paymentMethod,
        notes,
        utmSource,
      }),
    [
      orderCode,
      selectedItem.name,
      purchaseMode,
      quantity,
      totalPrice,
      customerName,
      customerPhone,
      shippingAddress,
      paymentMethod,
      notes,
      utmSource,
    ]
  );

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = "Tuliskan nama lengkap penerima paket.";
    }
    const cleanPhone = customerPhone.replace(/\D/g, "");
    if (cleanPhone.length < 9) {
      nextErrors.customerPhone =
        "Masukkan nomor WhatsApp aktif (minimal 9 digit).";
    }
    if (shippingAddress.trim().length < 10) {
      nextErrors.shippingAddress =
        "Lengkapi alamat pengiriman termasuk kecamatan dan kota.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStep("payment");
    }
  };

  const handleSimulatePaid = () => {
    setIsSimulatingPayment(true);
    window.setTimeout(() => {
      setIsSimulatingPayment(false);
      setStep("done");
    }, 850);
  };

  const handleCopyVa = async () => {
    try {
      await navigator.clipboard.writeText(
        virtualAccountNumber.replace(/\s/g, "")
      );
      setCopiedVa(true);
      window.setTimeout(() => setCopiedVa(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-drawer-title"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={closeCheckout}
        className="fixed inset-0 bg-ink/60 backdrop-blur-sm"
      />

      {/* Slide-over Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="relative z-10 flex h-[100dvh] w-full max-w-lg flex-col border-l-2 border-ink bg-paper text-ink shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-ink bg-red-deep px-6 py-5 text-cream">
          <div>
            <h2
              id="checkout-drawer-title"
              className="font-editorial font-bold text-2xl text-cream leading-none"
            >
              Pemesanan {SITE_CONFIG.brandSubline}
            </h2>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
              {step === "form" && "Langkah 1 dari 3 · Pilih Opsi & Pengiriman"}
              {step === "payment" && "Langkah 2 dari 3 · Simulasi Pembayaran"}
              {step === "done" &&
                (isTraining
                  ? "Langkah 3 dari 3 · Masuk Grup WA Pelatihan"
                  : "Langkah 3 dari 3 · Konfirmasi WhatsApp")}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-cream/35 bg-crimson text-cream transition-colors hover:border-gold hover:bg-gold hover:text-ink cursor-pointer"
            aria-label="Tutup panel pemesanan"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="grid grid-cols-3 gap-1.5 border-b border-ink/15 bg-paper-deep px-6 py-2.5">
          {(["form", "payment", "done"] as Step[]).map((s, idx) => {
            const activeIdx =
              step === "form" ? 0 : step === "payment" ? 1 : 2;
            return (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-colors duration-300 ${
                  idx <= activeIdx ? "bg-crimson" : "bg-ink/15"
                }`}
              />
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Selected Item Summary Card */}
          <div className="rounded-2xl border-2 border-ink bg-cream p-4 shadow-[4px_4px_0_#1E1415]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-editorial font-bold text-xl text-ink">
                  {selectedItem.name}
                </div>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {selectedItem.subtitle}
                </p>
              </div>
              <div className="text-right">
                <div className="font-mono text-base font-bold text-crimson tabular-nums">
                  {formatRupiah(unitPrice)}
                </div>
              </div>
            </div>

            {step === "form" && (
              <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3">
                <span className="text-xs font-medium text-ink-muted">
                  Jumlah paket
                </span>
                <div className="inline-flex items-center gap-3 rounded-full border-2 border-ink bg-paper px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-ink hover:text-crimson cursor-pointer"
                    aria-label="Kurangi jumlah"
                  >
                    <Minus size={14} weight="bold" />
                  </button>
                  <span className="min-w-[20px] text-center font-mono text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-ink hover:text-crimson cursor-pointer"
                    aria-label="Tambah jumlah"
                  >
                    <Plus size={14} weight="bold" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3-OPTION MODE SWITCHER (Step 1) */}
          {step === "form" && (
            <div className="mt-5">
              {selectedItem.supportsTrainingBundle &&
              selectedItem.onlineBundlePrice &&
              selectedItem.offlineBundlePrice ? (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Pilih Paket Pembelian
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setPurchaseMode("book-only")}
                      className={`flex flex-col justify-between rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                        purchaseMode === "book-only"
                          ? "border-ink bg-cream shadow-[3px_3px_0_#C8282B]"
                          : "border-ink/20 bg-cream/65 hover:border-ink/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-ink">
                          <BookOpen
                            size={13}
                            weight="bold"
                            className="text-crimson"
                          />
                          <span>Buku Saja</span>
                        </span>
                        <span
                          className={`h-3 w-3 rounded-full border-2 ${
                            purchaseMode === "book-only"
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </div>
                      <div className="mt-2 font-mono text-sm font-bold text-ink tabular-nums">
                        {formatRupiah(selectedItem.bookOnlyPrice)}
                      </div>
                      <div className="mt-0.5 text-[10px] text-ink-muted">
                        Mandiri
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPurchaseMode("training-online")}
                      className={`flex flex-col justify-between rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                        purchaseMode === "training-online"
                          ? "border-ink bg-gold shadow-[3px_3px_0_#C8282B]"
                          : "border-ink/20 bg-cream/65 hover:border-ink/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-ink">
                          <GraduationCap
                            size={13}
                            weight="bold"
                            className="text-red-deep"
                          />
                          <span>+ Online</span>
                        </span>
                        <span
                          className={`h-3 w-3 rounded-full border-2 ${
                            purchaseMode === "training-online"
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </div>
                      <div className="mt-2 font-mono text-sm font-bold text-red-deep tabular-nums">
                        {formatRupiah(selectedItem.onlineBundlePrice)}
                      </div>
                      <div className="mt-0.5 text-[10px] font-medium text-ink">
                        Masuk Grup WA
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPurchaseMode("training-offline")}
                      className={`flex flex-col justify-between rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                        purchaseMode === "training-offline"
                          ? "border-ink bg-gold shadow-[3px_3px_0_#7E1418]"
                          : "border-ink/20 bg-cream/65 hover:border-ink/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-ink">
                          <UsersThree
                            size={13}
                            weight="bold"
                            className="text-red-deep"
                          />
                          <span>+ Offline</span>
                        </span>
                        <span
                          className={`h-3 w-3 rounded-full border-2 ${
                            purchaseMode === "training-offline"
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </div>
                      <div className="mt-2 font-mono text-sm font-bold text-red-deep tabular-nums">
                        {formatRupiah(selectedItem.offlineBundlePrice)}
                      </div>
                      <div className="mt-0.5 text-[10px] font-medium text-ink">
                        Tatap Muka + WA
                      </div>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink/25 bg-cream px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ink-muted">
                  <BookOpen size={14} weight="bold" className="text-crimson" />
                  <span>Edisi Mandiri · Buku Saja (Tanpa Paket Pelatihan)</span>
                </div>
              )}
            </div>
          )}

          {/* STEP 1: Shipping Form */}
          {step === "form" && (
            <form
              id="checkout-form"
              onSubmit={validateAndProceed}
              className="mt-5 space-y-4"
              noValidate
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="co-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  Nama Lengkap Penerima
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Hendra Kusuma"
                  className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                />
                {errors.customerName && (
                  <p className="text-xs font-medium text-coral-deep">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="co-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Contoh: 0822-1110-0438"
                  className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                />
                <p className="text-[11px] text-ink-muted">
                  {isTraining
                    ? "Dipakai untuk koordinasi jadwal pelatihan di Grup WA & resi pengiriman."
                    : "Resi pengiriman akan dikirim ke nomor WhatsApp ini."}
                </p>
                {errors.customerPhone && (
                  <p className="text-xs font-medium text-coral-deep">
                    {errors.customerPhone}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="co-address"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  Alamat Pengiriman Lengkap
                </label>
                <textarea
                  id="co-address"
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Nama jalan, nomor rumah, kecamatan, kota/kabupaten, kode pos"
                  className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none resize-none"
                />
                {errors.shippingAddress && (
                  <p className="text-xs font-medium text-coral-deep">
                    {errors.shippingAddress}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="co-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                >
                  Catatan / Nama Lembaga (Opsional)
                </label>
                <input
                  id="co-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Rumah Tahfizh / kelas akhir pekan"
                  className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                />
              </div>

              <div className="rounded-xl border-2 border-ink/20 bg-red-soft/65 p-3.5 text-xs text-ink flex items-start gap-2.5">
                <ShieldCheck
                  size={18}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-crimson"
                />
                <span>
                  Garansi ganti buku baru jika rusak di perjalanan. Admin resmi:{" "}
                  <strong>{SITE_CONFIG.whatsappDisplay}</strong>.
                </span>
              </div>
            </form>
          )}

          {/* STEP 2: Payment Gateway Simulation */}
          {step === "payment" && (
            <div className="mt-6 space-y-5">
              <div className="rounded-xl border-2 border-ink bg-gold-soft/80 px-4 py-3 text-xs text-ink">
                <strong>Mode Simulasi Payment Gateway:</strong> Tampilan ini
                memperagakan alur pembayaran otomatis sebelum terhubung ke
                Midtrans / Xendit / Mayar.
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Pilih Metode Pembayaran
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {(
                    [
                      {
                        id: "QRIS Instan",
                        desc: "Scan via BCA, BSI, GoPay, OVO, Dana, ShopeePay",
                        icon: QrCode,
                      },
                      {
                        id: "Virtual Account BSI",
                        desc: "Verifikasi otomatis tanpa kirim bukti transfer",
                        icon: Bank,
                      },
                      {
                        id: "Virtual Account Mandiri",
                        desc: "Livin' by Mandiri & transfer antarbank",
                        icon: Bank,
                      },
                    ] as const
                  ).map((m) => {
                    const Icon = m.icon;
                    const selected = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`flex items-center justify-between rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-ink bg-cream shadow-[3px_3px_0_#C8282B]"
                            : "border-ink/20 bg-cream/70 hover:border-ink/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            size={22}
                            weight="bold"
                            className={
                              selected ? "text-crimson" : "text-ink-muted"
                            }
                          />
                          <div>
                            <div className="text-sm font-semibold text-ink">
                              {m.id}
                            </div>
                            <div className="text-xs text-ink-muted">
                              {m.desc}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`h-4 w-4 rounded-full border-2 ${
                            selected
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border-2 border-ink bg-cream p-5 text-ink shadow-[4px_4px_0_#1E1415]">
                <div className="flex items-center justify-between border-b-2 border-ink/12 pb-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Kode Order {orderCode}
                  </span>
                  <span className="font-mono text-sm font-bold text-crimson tabular-nums">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                {paymentMethod === "QRIS Instan" ? (
                  <div className="mt-4 flex flex-col items-center text-center">
                    <div className="rounded-xl border-2 border-ink bg-white p-3.5 shadow-sm">
                      <svg
                        viewBox="0 0 100 100"
                        width="136"
                        height="136"
                        aria-label="Kode QRIS Simulasi"
                      >
                        <rect width="100" height="100" fill="#FFFFFF" />
                        <rect x="6" y="6" width="24" height="24" fill="#1E1415" />
                        <rect x="10" y="10" width="16" height="16" fill="#FFFFFF" />
                        <rect x="14" y="14" width="8" height="8" fill="#1E1415" />

                        <rect x="70" y="6" width="24" height="24" fill="#1E1415" />
                        <rect x="74" y="10" width="16" height="16" fill="#FFFFFF" />
                        <rect x="78" y="14" width="8" height="8" fill="#1E1415" />

                        <rect x="6" y="70" width="24" height="24" fill="#1E1415" />
                        <rect x="10" y="74" width="16" height="16" fill="#FFFFFF" />
                        <rect x="14" y="78" width="8" height="8" fill="#1E1415" />

                        {[
                          [38, 8], [46, 8], [54, 8], [60, 14], [38, 18], [50, 20],
                          [8, 38], [16, 42], [26, 38], [38, 38], [46, 38], [56, 42],
                          [66, 38], [78, 38], [86, 44], [12, 52], [24, 54], [38, 52],
                          [50, 50], [62, 54], [74, 52], [86, 58], [38, 66], [46, 72],
                          [58, 68], [70, 70], [82, 70], [38, 82], [52, 84], [64, 82],
                          [78, 84], [86, 86],
                        ].map(([x, y], i) => (
                          <rect
                            key={i}
                            x={x}
                            y={y}
                            width={i % 3 === 0 ? 6 : 5}
                            height={5}
                            fill="#1E1415"
                          />
                        ))}
                      </svg>
                    </div>
                    <p className="mt-3 text-xs text-ink-muted">
                      NMID Demo · {SITE_CONFIG.brandName}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    <div className="text-xs font-medium text-ink-muted">
                      Nomor Virtual Account ({paymentMethod})
                    </div>
                    <div className="flex items-center justify-between rounded-xl border-2 border-ink/20 bg-white px-4 py-3">
                      <span className="font-mono text-base font-bold tracking-wider text-ink tabular-nums">
                        {virtualAccountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyVa}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-ink bg-gold px-3 py-1.5 text-xs font-semibold text-ink hover:bg-gold-soft cursor-pointer"
                      >
                        {copiedVa ? (
                          <>
                            <Check size={14} weight="bold" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} weight="bold" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: Confirmed & WhatsApp Group / Admin Automation */}
          {step === "done" && (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border-2 border-ink bg-gold p-5 text-center shadow-[5px_5px_0_#1E1415]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-cream text-crimson">
                  <CheckCircle size={28} weight="fill" />
                </div>
                <h3 className="mt-3 font-editorial font-bold text-2xl text-ink">
                  {isTraining
                    ? "Pesanan Bundling Tercatat!"
                    : "Pesanan Tercatat!"}
                </h3>
                <p className="mt-1.5 text-sm text-ink/90">
                  {isTraining ? (
                    <>
                      Kode pesanan{" "}
                      <span className="font-mono font-bold text-red-deep">
                        {orderCode}
                      </span>
                      . Langkah selanjutnya: masuk ke{" "}
                      <strong>Grup WhatsApp Peserta Pelatihan</strong> agar
                      admin pelatihan kami mengarahkan jadwal kelas Anda.
                    </>
                  ) : (
                    <>
                      Kode pesanan{" "}
                      <span className="font-mono font-bold text-red-deep">
                        {orderCode}
                      </span>{" "}
                      siap diteruskan otomatis ke WhatsApp admin (
                      {SITE_CONFIG.whatsappDisplay}).
                    </>
                  )}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-ink bg-cream p-4 text-xs space-y-2 text-ink-muted">
                <div className="font-mono font-semibold uppercase tracking-wider text-crimson">
                  Ringkasan Pesanan
                </div>
                <div className="flex justify-between">
                  <span>Pemesan</span>
                  <span className="text-ink font-semibold">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Produk</span>
                  <span className="text-ink font-semibold">
                    {selectedItem.name} × {quantity}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Pilihan Paket</span>
                  <span className="text-ink font-semibold">
                    {modeDisplayLabel}
                  </span>
                </div>
                <div className="flex justify-between border-t border-ink/12 pt-2 text-sm">
                  <span className="text-ink font-semibold">Total</span>
                  <span className="font-mono font-bold text-crimson tabular-nums">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>
                {utmSource && (
                  <div className="pt-1 font-mono text-[10px] text-ink-muted">
                    UTM Terdeteksi: {utmSource}
                  </div>
                )}
              </div>

              {isTraining ? (
                <div className="space-y-3">
                  <a
                    href={SITE_CONFIG.trainingWhatsappGroupUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-crimson px-6 py-4 text-sm font-semibold text-cream shadow-[4px_4px_0_#1E1415] transition-colors hover:bg-coral-deep active:translate-x-[1px] active:translate-y-[1px]"
                  >
                    <UsersThree size={20} weight="fill" className="text-gold" />
                    <span>Gabung Grup WhatsApp Pelatihan</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-cream px-5 py-3.5 text-xs font-semibold text-ink shadow-[3px_3px_0_#1E1415] transition-colors hover:bg-gold-soft"
                  >
                    <WhatsappLogo
                      size={18}
                      weight="fill"
                      className="text-crimson"
                    />
                    <span>Kirim Konfirmasi Pengiriman Buku ke Admin</span>
                  </a>
                </div>
              ) : (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-crimson px-6 py-4 text-sm font-semibold text-cream shadow-[4px_4px_0_#1E1415] transition-colors hover:bg-coral-deep active:translate-x-[1px] active:translate-y-[1px]"
                >
                  <WhatsappLogo size={20} weight="fill" className="text-gold" />
                  <span>Kirim Pesanan ke WhatsApp Admin</span>
                </a>
              )}

              <button
                type="button"
                onClick={closeCheckout}
                className="w-full rounded-full border-2 border-ink/30 bg-cream py-3 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
              >
                Kembali ke Halaman Buku
              </button>
            </div>
          )}
        </div>

        {/* Sticky Footer Bar for Steps 1 & 2 */}
        {step !== "done" && (
          <div className="border-t-2 border-ink bg-cream px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-ink-muted">
                Total Pembayaran
              </span>
              <span className="font-mono text-lg font-bold text-crimson tabular-nums">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            {step === "form" ? (
              <button
                type="submit"
                form="checkout-form"
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-crimson px-6 py-3.5 text-sm font-semibold text-cream shadow-[4px_4px_0_#1E1415] transition-all hover:bg-coral-deep active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
              >
                <span>Lanjut ke Pembayaran</span>
                <ArrowRight size={16} weight="bold" />
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-paper px-4 py-3.5 text-xs font-semibold text-ink hover:bg-gold-soft cursor-pointer"
                >
                  <ArrowLeft size={15} weight="bold" />
                  <span>Ubah</span>
                </button>
                <button
                  type="button"
                  disabled={isSimulatingPayment}
                  onClick={handleSimulatePaid}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink bg-red-deep px-5 py-3.5 text-sm font-semibold text-cream shadow-[4px_4px_0_#1E1415] transition-all hover:bg-crimson disabled:opacity-60 active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
                >
                  <span>
                    {isSimulatingPayment
                      ? "Memverifikasi Pembayaran..."
                      : "Simulasikan Pembayaran Lunas"}
                  </span>
                  <ArrowRight size={16} weight="bold" />
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
