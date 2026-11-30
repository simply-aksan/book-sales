"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  GraduationCap,
  Minus,
  Plus,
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
import {
  resolveAuthoritativeUnitPrice,
  resolveCatalogEntry,
} from "@/lib/catalog";
import {
  MAX_ORDER_QUANTITY,
  sanitizeMultiline,
  sanitizeSingleLine,
  validateOrderInput,
} from "@/lib/order-security";

type Step = "form" | "confirm";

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
          selectedItem={selectedItem}
          utmSource={utmSource}
          closeCheckout={closeCheckout}
        />
      )}
    </AnimatePresence>
  );
}

function CheckoutDrawerPanel({
  selectedItem,
  utmSource,
  closeCheckout,
}: {
  selectedItem: ReturnType<typeof useCheckout>["selectedItem"];
  utmSource: string;
  closeCheckout: () => void;
}) {
  const authoritativeEntry = useMemo(
    () => resolveCatalogEntry(selectedItem.id),
    [selectedItem.id]
  );

  const supportsTrainingBundle = authoritativeEntry
    ? authoritativeEntry.supportsTrainingBundle
    : selectedItem.supportsTrainingBundle;
  const bookOnlyPrice = authoritativeEntry
    ? authoritativeEntry.bookOnlyPrice
    : selectedItem.bookOnlyPrice;
  const onlineBundlePrice = authoritativeEntry
    ? authoritativeEntry.onlineBundlePrice
    : selectedItem.onlineBundlePrice;
  const offlineBundlePrice = authoritativeEntry
    ? authoritativeEntry.offlineBundlePrice
    : selectedItem.offlineBundlePrice;

  const initialMode: PurchaseMode = supportsTrainingBundle
    ? selectedItem.defaultMode ?? "training-online"
    : "book-only";

  const [step, setStep] = useState<Step>("form");
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>(initialMode);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [allocatedOrderCode, setAllocatedOrderCode] = useState<string | null>(
    null
  );

  const isTraining =
    purchaseMode === "training-online" || purchaseMode === "training-offline";

  const unitPrice = authoritativeEntry
    ? resolveAuthoritativeUnitPrice(authoritativeEntry, purchaseMode).unitPrice
    : purchaseMode === "training-online" && onlineBundlePrice
      ? onlineBundlePrice
      : purchaseMode === "training-offline" && offlineBundlePrice
        ? offlineBundlePrice
        : bookOnlyPrice;

  const totalPrice = unitPrice * quantity;

  const modeDisplayLabel =
    purchaseMode === "training-online"
      ? "Buku + Training Online (Bimbingan Grup WA)"
      : purchaseMode === "training-offline"
        ? "Buku + Training Offline (Tatap Muka + Grup WA)"
        : "Buku Saja (Mandiri)";

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppOrderUrl({
        orderCode: allocatedOrderCode ?? "",
        itemName: selectedItem.name,
        purchaseMode,
        quantity,
        totalPrice,
        customerName: sanitizeSingleLine(customerName, 100) || "Calon Pembaca",
        customerPhone: sanitizeSingleLine(customerPhone, 30) || "-",
        shippingAddress: sanitizeMultiline(shippingAddress, 320) || "-",
        notes,
        utmSource,
      }),
    [
      allocatedOrderCode,
      selectedItem.name,
      purchaseMode,
      quantity,
      totalPrice,
      customerName,
      customerPhone,
      shippingAddress,
      notes,
      utmSource,
    ]
  );

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const validateAndProceed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateOrderInput({
      itemId: selectedItem.id,
      purchaseMode,
      quantity,
      customerName,
      customerPhone,
      shippingAddress,
      notes,
    });

    setErrors(validation.errors);
    setSubmitError(null);

    if (!validation.valid) {
      return;
    }

    // Reuse the session's already-allocated sequential code if the user edited details
    if (allocatedOrderCode) {
      setStep("confirm");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/orders/sequence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: selectedItem.id,
          purchaseMode,
          quantity: validation.sanitized.quantity,
          customerName: validation.sanitized.customerName,
          customerPhone: validation.sanitized.customerPhone,
          shippingAddress: validation.sanitized.shippingAddress,
          notes: validation.sanitized.notes,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        orderCode?: string;
        error?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok || !data.orderCode) {
        if (data.fields) {
          setErrors(data.fields);
        }
        setSubmitError(
          data.error ?? "Gagal membuat kode pesanan. Silakan coba lagi."
        );
        return;
      }

      setAllocatedOrderCode(data.orderCode);
      setStep("confirm");
    } catch {
      setSubmitError(
        "Koneksi terputus saat membuat kode pesanan. Silakan periksa jaringan Anda dan coba lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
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

      {/* Slide-over Drawer (Bottom sheet on mobile, right drawer on sm+) */}
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 36, opacity: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-lg flex-col rounded-t-3xl border-t-2 border-ink bg-paper text-ink shadow-2xl sm:h-[100dvh] sm:max-h-none sm:rounded-none sm:border-t-0 sm:border-l-2"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink/15 bg-red-deep px-4 py-3.5 text-cream sm:px-6 sm:py-5">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex h-9 w-10 sm:h-10 sm:w-12 shrink-0 items-center justify-center">
              <Image
                src="/images/logo-alc-dark.png"
                alt="Logo Ayat Learning Center"
                width={44}
                height={38}
                className="h-full w-auto object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
              />
            </span>
            <div>
              <h2
                id="checkout-drawer-title"
                className="font-editorial font-bold text-xl sm:text-2xl text-cream leading-none"
              >
                Pemesanan {SITE_CONFIG.brandName}
              </h2>
              <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-gold">
                {step === "form" && "Langkah 1 dari 2 · Pilih Paket & Data Penerima"}
                {step === "confirm" && "Langkah 2 dari 2 · Kirim Pesanan ke WhatsApp"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-cream/35 bg-crimson text-cream transition-colors hover:border-gold hover:bg-gold hover:text-ink cursor-pointer"
            aria-label="Tutup panel pemesanan"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="grid grid-cols-2 gap-1.5 border-b border-ink/15 bg-paper-deep px-4 py-2 sm:px-6 sm:py-2.5">
          {(["form", "confirm"] as Step[]).map((s, idx) => {
            const activeIdx = step === "form" ? 0 : 1;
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
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
          {/* Selected Item Summary Card */}
          <div className="rounded-2xl border border-ink/15 bg-cream p-3.5 sm:p-4 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-editorial font-bold text-lg sm:text-xl text-ink">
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
              <div className="mt-3 flex items-center justify-between border-t border-ink/15 pt-2.5">
                <span className="text-xs font-medium text-ink-muted">
                  Jumlah paket
                </span>
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper p-0.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:text-crimson cursor-pointer"
                    aria-label="Kurangi jumlah"
                  >
                    <Minus size={15} weight="bold" />
                  </button>
                  <span className="min-w-[22px] text-center font-mono text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(MAX_ORDER_QUANTITY, q + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:text-crimson cursor-pointer"
                    aria-label="Tambah jumlah"
                  >
                    <Plus size={15} weight="bold" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3-OPTION MODE SWITCHER (Step 1) */}
          {step === "form" && (
            <div className="mt-4 sm:mt-5">
              {supportsTrainingBundle &&
              onlineBundlePrice &&
              offlineBundlePrice ? (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Pilih Paket Pembelian
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setPurchaseMode("book-only")}
                      className={`flex min-h-[78px] flex-col justify-between rounded-xl border-2 p-2.5 sm:p-3 text-left transition-all cursor-pointer ${
                        purchaseMode === "book-only"
                          ? "border-ink bg-cream shadow-[3px_3px_0_#C8282B]"
                          : "border-ink/20 bg-cream/65 hover:border-ink/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase text-ink">
                          <BookOpen
                            size={12}
                            weight="bold"
                            className="shrink-0 text-crimson"
                          />
                          <span>Buku</span>
                        </span>
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 ${
                            purchaseMode === "book-only"
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 font-mono text-xs sm:text-sm font-bold text-ink tabular-nums">
                        {formatRupiah(bookOnlyPrice)}
                      </div>
                      <div className="mt-0.5 text-[9.5px] sm:text-[10px] text-ink-muted">
                        Mandiri
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPurchaseMode("training-online")}
                      className={`flex min-h-[78px] flex-col justify-between rounded-xl border-2 p-2.5 sm:p-3 text-left transition-all cursor-pointer ${
                        purchaseMode === "training-online"
                          ? "border-ink bg-gold shadow-[3px_3px_0_#C8282B]"
                          : "border-ink/20 bg-cream/65 hover:border-ink/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase text-ink">
                          <GraduationCap
                            size={12}
                            weight="bold"
                            className="shrink-0 text-red-deep"
                          />
                          <span>+ Online</span>
                        </span>
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 ${
                            purchaseMode === "training-online"
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 font-mono text-xs sm:text-sm font-bold text-red-deep tabular-nums">
                        {formatRupiah(onlineBundlePrice)}
                      </div>
                      <div className="mt-0.5 text-[9.5px] sm:text-[10px] font-medium text-ink">
                        Grup WA
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPurchaseMode("training-offline")}
                      className={`flex min-h-[78px] flex-col justify-between rounded-xl border-2 p-2.5 sm:p-3 text-left transition-all cursor-pointer ${
                        purchaseMode === "training-offline"
                          ? "border-ink bg-gold shadow-[3px_3px_0_#7E1418]"
                          : "border-ink/20 bg-cream/65 hover:border-ink/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase text-ink">
                          <UsersThree
                            size={12}
                            weight="bold"
                            className="shrink-0 text-red-deep"
                          />
                          <span>+ Offline</span>
                        </span>
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 ${
                            purchaseMode === "training-offline"
                              ? "border-ink bg-crimson"
                              : "border-ink/35"
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 font-mono text-xs sm:text-sm font-bold text-red-deep tabular-nums">
                        {formatRupiah(offlineBundlePrice)}
                      </div>
                      <div className="mt-0.5 text-[9.5px] sm:text-[10px] font-medium text-ink">
                        Tatap Muka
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
                  maxLength={100}
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    clearFieldError("customerName");
                  }}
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
                  maxLength={24}
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    clearFieldError("customerPhone");
                  }}
                  placeholder="Contoh: 0812-3456-7890"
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
                  maxLength={320}
                  value={shippingAddress}
                  onChange={(e) => {
                    setShippingAddress(e.target.value);
                    clearFieldError("shippingAddress");
                  }}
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
                  maxLength={160}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Rumah Tahfizh / kelas akhir pekan"
                  className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-crimson bg-red-soft px-3.5 py-2.5 text-xs font-medium text-red-deep"
                >
                  {submitError}
                </div>
              )}

              <div className="rounded-xl border-2 border-ink/20 bg-red-soft/65 p-3.5 text-xs text-ink flex items-start gap-2.5">
                <ShieldCheck
                  size={18}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-crimson"
                />
                <span>
                  Pembayaran &amp; ongkir dikonfirmasi langsung lewat WhatsApp
                  Admin resmi (<strong>{SITE_CONFIG.whatsappDisplay}</strong>)
                  tanpa biaya admin tambahan.
                </span>
              </div>
            </form>
          )}

          {/* STEP 2: Option A WhatsApp Confirmation */}
          {step === "confirm" && (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border border-ink/15 bg-gold p-5 text-center shadow-md">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-cream text-crimson">
                  <CheckCircle size={28} weight="fill" />
                </div>
                <h3 className="mt-3 font-editorial font-bold text-2xl text-ink">
                  Pesanan Siap Dikirim!
                </h3>
                <p className="mt-1.5 text-sm text-ink/90">
                  {isTraining ? (
                    <>
                      Kode pesanan{" "}
                      <span className="font-mono font-bold text-red-deep">
                        {allocatedOrderCode}
                      </span>
                      . Kirim pesanan ini ke WhatsApp Admin (
                      {SITE_CONFIG.whatsappDisplay}) untuk mendapatkan rincian
                      ongkir, rekening/QRIS pembayaran, serta{" "}
                      <strong>link Grup WhatsApp Pelatihan</strong> setelah
                      konfirmasi pembayaran.
                    </>
                  ) : (
                    <>
                      Kode pesanan{" "}
                      <span className="font-mono font-bold text-red-deep">
                        {allocatedOrderCode}
                      </span>
                      . Kirim pesanan ini ke WhatsApp Admin (
                      {SITE_CONFIG.whatsappDisplay}) untuk mendapatkan rincian
                      ongkir serta nomor rekening/QRIS resmi.
                    </>
                  )}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-ink bg-cream p-4 text-xs space-y-2 text-ink-muted">
                <div className="font-mono font-semibold uppercase tracking-wider text-crimson">
                  Ringkasan Pesanan
                </div>
                <div className="flex justify-between gap-4">
                  <span>Pemesan</span>
                  <span className="text-right text-ink font-semibold">
                    {customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>No. WhatsApp</span>
                  <span className="text-right text-ink font-semibold">
                    {customerPhone}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Produk</span>
                  <span className="text-right text-ink font-semibold">
                    {selectedItem.name} × {quantity}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Pilihan Paket</span>
                  <span className="text-right text-ink font-semibold">
                    {modeDisplayLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="shrink-0">Alamat</span>
                  <span className="text-right text-ink font-medium">
                    {shippingAddress}
                  </span>
                </div>
                <div className="border-t border-ink/12 pt-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink font-semibold">
                      Total Harga Paket
                    </span>
                    <span className="font-mono font-bold text-crimson tabular-nums">
                      {formatRupiah(totalPrice)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-ink-muted">
                    Belum termasuk ongkir — diinformasikan oleh admin.
                  </p>
                </div>
                {utmSource && (
                  <div className="pt-1 font-mono text-[10px] text-ink-muted">
                    UTM Terdeteksi: {utmSource}
                  </div>
                )}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-crimson px-6 py-4 text-sm font-semibold text-cream shadow-[4px_4px_0_#1E1415] transition-colors hover:bg-coral-deep active:translate-x-[1px] active:translate-y-[1px]"
              >
                <WhatsappLogo size={20} weight="fill" className="text-gold" />
                <span>Kirim Pesanan ke WhatsApp Admin</span>
              </a>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-ink/30 bg-cream py-2.5 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
                >
                  <ArrowLeft size={14} weight="bold" />
                  <span>Ubah Data Pesanan</span>
                </button>
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="min-h-[44px] rounded-full border-2 border-ink/30 bg-cream py-2.5 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
                >
                  Kembali ke Halaman Buku
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Bar for Step 1 */}
        {step === "form" && (
          <div className="border-t-2 border-ink bg-cream px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-ink-muted">
                Total Harga Paket
              </span>
              <span className="font-mono text-lg font-bold text-crimson tabular-nums">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-crimson px-6 py-3.5 text-sm font-semibold text-cream shadow-[4px_4px_0_#1E1415] transition-all hover:bg-coral-deep active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-60 disabled:cursor-wait cursor-pointer"
            >
              <WhatsappLogo size={18} weight="fill" className="text-gold" />
              <span>
                {isSubmitting
                  ? "Menyiapkan Kode Pesanan..."
                  : "Lanjut ke Ringkasan Pesanan"}
              </span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
