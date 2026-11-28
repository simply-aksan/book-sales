"use client";

import { useState } from "react";
import {
  CheckCircle,
  FilePdf,
  PaperPlaneTilt,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { SITE_CONFIG, FEATURED_BOOK } from "@/data/site-content";
import {
  CropMarks,
  MagneticButton,
  RisoSticker,
} from "@/components/CreativePrimitives";

export function LeadMagnetSection() {
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Tuliskan nama panggilan Anda terlebih dahulu.");
      return;
    }
    if (contact.trim().length < 5) {
      setError("Masukkan alamat email atau nomor WhatsApp yang valid.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const sampleWaLink = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu'alaikum, saya ${name || "calon pembaca"} ingin meminta cuplikan PDF Bab 1 buku ${FEATURED_BOOK.title} (${SITE_CONFIG.brandName}).`
  )}`;

  return (
    <section
      id="bab-gratis"
      data-nav-tone="light"
      className="relative bg-paper bg-halftone-paper py-16 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-crimson bg-halftone-red p-8 text-cream sm:p-12 lg:p-14 shadow-[0_24px_54px_-18px_rgba(30,20,21,0.34)]">
          <CropMarks tone="light" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <RisoSticker tone="gold">
                <FilePdf size={14} weight="bold" />
                <span>Gratis · Cuplikan PDF Juz 30</span>
              </RisoSticker>

              <h2 className="mt-5 font-editorial font-bold text-4xl leading-[1.04] tracking-[-0.02em] text-cream sm:text-5xl">
                Belum yakin langsung beli? Baca{" "}
                <span className="italic text-gold">Bab 1 lengkapnya</span>{" "}
                dulu.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-cream/90 max-w-[44ch]">
                Kami kirimkan cuplikan Bab 1 {FEATURED_BOOK.title} (Juz 30) plus
                lembar contoh penilaian ayat langsung ke WhatsApp atau email
                Anda—gratis.
              </p>
            </div>

            <div className="lg:col-span-6">
              {submitted ? (
                <div className="rounded-2xl border border-ink/15 bg-cream p-6 text-ink space-y-4 shadow-[0_18px_40px_-16px_rgba(30,20,21,0.28)]">
                  <div className="flex items-center gap-3 text-crimson">
                    <CheckCircle size={26} weight="fill" />
                    <span className="font-editorial font-bold text-2xl text-ink">
                      Siap Dikirim, {name}!
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Permintaan cuplikan PDF untuk{" "}
                    <span className="text-ink font-semibold">{contact}</span>{" "}
                    telah tercatat. Anda juga bisa langsung mengambil file-nya
                    lewat tombol WhatsApp di bawah ini.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={sampleWaLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink shadow-md hover:bg-gold-soft"
                    >
                      <WhatsappLogo size={17} weight="fill" />
                      <span>Ambil via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setContact("");
                        setName("");
                      }}
                      className="rounded-full border border-ink/25 px-4 py-3 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
                    >
                      Kirim ke kontak lain
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-ink/15 bg-cream p-6 text-ink space-y-4 shadow-[0_18px_40px_-16px_rgba(30,20,21,0.28)]"
                  noValidate
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Nama Panggilan
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Ibu Rina / Mas Farhan"
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-contact"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Nomor WhatsApp atau Email
                    </label>
                    <input
                      id="lead-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0812xxxx atau nama@email.com"
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-coral-deep">{error}</p>
                  )}

                  <MagneticButton
                    type="submit"
                    variant="red-deep"
                    className="w-full"
                  >
                    <PaperPlaneTilt size={17} weight="fill" />
                    <span>Kirim Cuplikan Bab 1 Gratis</span>
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
