"use client";

import { useState } from "react";
import {
  CheckCircle,
  FilePdf,
  PaperPlaneTilt,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { SITE_CONFIG, FEATURED_BOOK } from "@/data/site-content";
import { CropMarks, MagneticButton } from "@/components/CreativePrimitives";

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
    `Assalamu'alaikum, saya ${name || "calon pembaca"} ingin meminta cuplikan PDF Bab 1 buku ${FEATURED_BOOK.title} (Metode 3-Jangkar).`
  )}`;

  return (
    <section
      id="bab-gratis"
      data-nav-tone="light"
      className="relative bg-parchment bg-pattern-parchment-lattice py-16 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-abyss p-8 text-ivory sm:p-12 lg:p-14 shadow-[0_32px_70px_-30px_rgba(11,19,30,0.55)]">
          <CropMarks tone="light" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-navy-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                <FilePdf size={15} weight="regular" />
                <span>Cuplikan Gratis · 24 Halaman PDF</span>
              </div>

              <h2 className="mt-5 font-editorial text-4xl leading-[1.04] tracking-[-0.02em] text-ivory sm:text-5xl">
                Belum yakin langsung beli? Baca{" "}
                <span className="italic text-gold">Bab 1 lengkapnya</span> dulu.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-ivory-muted max-w-[44ch]">
                Kami kirimkan cuplikan Bab 1 plus lembar peta Rotasi Muroja&apos;ah
                7-3-1 langsung ke WhatsApp atau email Anda—gratis, tanpa spam.
              </p>
            </div>

            <div className="lg:col-span-6">
              {submitted ? (
                <div className="rounded-2xl border border-gold/35 bg-navy-surface p-6 space-y-4">
                  <div className="flex items-center gap-3 text-gold">
                    <CheckCircle size={24} weight="fill" />
                    <span className="font-editorial text-2xl text-ivory">
                      Siap Dikirim, {name}!
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ivory-muted">
                    Permintaan cuplikan PDF untuk{" "}
                    <span className="text-ivory font-medium">{contact}</span>{" "}
                    telah tercatat. Anda juga bisa langsung mengambil file-nya
                    lewat tombol WhatsApp di bawah ini.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={sampleWaLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-wider text-abyss hover:bg-gold-soft"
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
                      className="rounded-full border border-ivory/20 px-4 py-3 text-xs text-ivory-muted hover:text-ivory"
                    >
                      Kirim ke kontak lain
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-ivory/12 bg-navy-surface p-6 space-y-4"
                  noValidate
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-medium uppercase tracking-wider text-ivory-muted"
                    >
                      Nama Panggilan
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Ibu Rina / Mas Farhan"
                      className="w-full rounded-xl border border-ivory/15 bg-abyss px-4 py-3 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/50 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-contact"
                      className="block text-xs font-medium uppercase tracking-wider text-ivory-muted"
                    >
                      Nomor WhatsApp atau Email
                    </label>
                    <input
                      id="lead-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0812xxxx atau nama@email.com"
                      className="w-full rounded-xl border border-ivory/15 bg-abyss px-4 py-3 text-base sm:text-sm text-ivory placeholder:text-ivory-muted/50 focus:border-gold focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs text-copper">{error}</p>}

                  <MagneticButton
                    type="submit"
                    variant="gold"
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
