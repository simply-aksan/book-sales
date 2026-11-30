"use client";

import { useState } from "react";
import { CheckCircle, WhatsappLogo } from "@phosphor-icons/react";
import { SITE_CONFIG, FEATURED_BOOK } from "@/data/site-content";
import { sanitizeSingleLine } from "@/lib/order-security";
import {
  CropMarks,
  MagneticButton,
  RisoSticker,
} from "@/components/CreativePrimitives";

const CONSULT_TOPICS = [
  "Tanya Paket Buku & Training",
  "Pengadaan Sekolah / TPA / Rumah Tahfizh",
  "Koordinasi Jadwal Training",
] as const;

export function LeadMagnetSection() {
  const [topic, setTopic] = useState<string>(CONSULT_TOPICS[0]);
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeSingleLine(name, 80);
    if (cleanName.length < 2) {
      setError("Tuliskan nama panggilan Anda terlebih dahulu.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const cleanName = sanitizeSingleLine(name, 80) || "calon pembaca";
  const cleanContact = sanitizeSingleLine(contact, 120);
  const sampleWaLink = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu'alaikum Admin ${SITE_CONFIG.brandName}, saya ${cleanName}${cleanContact ? ` (${cleanContact})` : ""} ingin berkonsultasi mengenai ${topic} untuk ${FEATURED_BOOK.title} (Juz 30).`
  )}`;

  return (
    <section
      id="konsultasi-admin"
      data-nav-tone="light"
      className="relative bg-paper bg-halftone-paper py-10 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-crimson bg-halftone-red p-5 text-cream sm:p-10 lg:p-14 shadow-[0_24px_54px_-18px_rgba(30,20,21,0.34)]">
          <CropMarks tone="light" />

          <div className="grid grid-cols-1 gap-7 sm:gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <RisoSticker tone="gold">
                <WhatsappLogo size={14} weight="fill" />
                <span>Konsultasi Gratis · Admin Resmi</span>
              </RisoSticker>

              <h2 className="mt-4 sm:mt-5 font-editorial font-bold text-3xl leading-[1.06] tracking-[-0.02em] text-cream sm:text-5xl">
                Masih bingung pilih paket atau mau{" "}
                <span className="italic text-gold">pengadaan lembaga</span>?
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-cream/90 max-w-[44ch]">
                Tanyakan langsung kecocokan paket Buku Saja, Training Online,
                Training Offline, atau pengadaan untuk sekolah, TPA, dan Rumah
                Tahfizh bersama admin resmi kami.
              </p>
            </div>

            <div className="md:col-span-6">
              {submitted ? (
                <div className="rounded-2xl border border-ink/15 bg-cream p-5 sm:p-6 text-ink space-y-4 shadow-[0_18px_40px_-16px_rgba(30,20,21,0.28)]">
                  <div className="flex items-center gap-3 text-crimson">
                    <CheckCircle size={26} weight="fill" />
                    <span className="font-editorial font-bold text-2xl text-ink">
                      Pesan Siap Dikirim, {name}!
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Pesan konsultasi Anda sudah tersusun rapi. Klik tombol di
                    bawah untuk langsung mengirimkannya ke WhatsApp Admin resmi
                    kami ({SITE_CONFIG.whatsappDisplay}).
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={sampleWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink shadow-md hover:bg-gold-soft"
                    >
                      <WhatsappLogo size={17} weight="fill" />
                      <span>Kirim Konsultasi via WhatsApp Admin</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="min-h-[44px] rounded-full border border-ink/25 px-4 py-2.5 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
                    >
                      Ubah Detail Konsultasi
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-ink/15 bg-cream p-5 sm:p-6 text-ink space-y-4 shadow-[0_18px_40px_-16px_rgba(30,20,21,0.28)]"
                  noValidate
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Keperluan Konsultasi
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {CONSULT_TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={`min-h-[44px] rounded-full border px-3.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? "border-ink bg-crimson text-cream shadow-sm"
                                : "border-ink/20 bg-paper text-ink hover:border-ink/50"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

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
                      maxLength={80}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Contoh: Ibu Rina / Ustadz Farhan"
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-contact"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Asal Lembaga / Kota (Opsional)
                    </label>
                    <input
                      id="lead-contact"
                      type="text"
                      maxLength={120}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Contoh: TPA Al-Huda · Bekasi"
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
                    <WhatsappLogo size={17} weight="fill" />
                    <span>Siapkan Pesan Konsultasi WhatsApp</span>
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
