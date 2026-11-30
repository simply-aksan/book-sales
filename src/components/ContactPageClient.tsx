"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Buildings,
  CheckCircle,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  MicrophoneStage,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  SITE_CONFIG,
  buildWhatsAppContactUrl,
} from "@/data/site-content";
import { sanitizeMultiline, sanitizeSingleLine } from "@/lib/order-security";
import {
  CropMarks,
  EditorialHoverText,
  MagneticButton,
  RisoSticker,
} from "@/components/CreativePrimitives";

const TOPICS = [
  "Pemesanan Grosir Sekolah / TPA / Rumah Tahfizh",
  "Undangan Training Online / Offline Metode Ayat",
  "Kemitraan Pengadaan Buku Sekolah (Aqidah & Akhlak)",
  "Pertanyaan Pembaca & Pengiriman",
] as const;

export function ContactPageClient() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeSingleLine(name, 100);
    const cleanInstitution = sanitizeSingleLine(institution, 120);
    const cleanMessage = sanitizeMultiline(message, 600);

    if (cleanName.length < 2) {
      setError("Mohon tuliskan nama lengkap Anda.");
      return;
    }
    if (cleanMessage.replace(/\s+/g, "").length < 10) {
      setError("Tuliskan detail keperluan Anda minimal 10 karakter.");
      return;
    }
    setError("");
    const url = buildWhatsAppContactUrl({
      topic,
      name: cleanName,
      institution: cleanInstitution,
      message: cleanMessage,
    });
    setSubmittedUrl(url);
  };

  return (
    <div className="bg-paper bg-halftone-paper text-ink">
      <section
        data-nav-tone="light"
        className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          {/* Left Direct Channels & Context */}
          <div className="md:col-span-5">
            <RisoSticker tone="crimson">
              <span>Hubungi Tim {SITE_CONFIG.brandName}</span>
            </RisoSticker>

            <h1 className="mt-5 font-editorial font-bold text-5xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
              <EditorialHoverText
                text="Mari berdiskusi"
                accentFirstLetter
                hoverColor="text-crimson"
              />{" "}
              <span className="italic text-crimson riso-shadow-gold">
                secara langsung.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-ink-muted max-w-[44ch]">
              Untuk pemesanan buku satuan maupun grosir sekolah, TPA, Rumah
              Tahfizh, atau penjadwalan Training Online &amp; Offline{" "}
              {SITE_CONFIG.brandSubline}.
            </p>

            {/* Quick Use-Case Notes */}
            <div className="mt-8 space-y-4 border-y-2 border-ink/15 py-6">
              <div className="flex items-start gap-3.5">
                <Buildings
                  size={20}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-red-deep"
                />
                <div>
                  <div className="text-sm font-semibold text-ink">
                    Pengadaan Sekolah Islam, TPA &amp; Rumah Tahfizh
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Melayani pengadaan Metode Ayat Juz 30 serta buku kurikulum
                    Aqidah SD &amp; Adab Akhlak SMP.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MicrophoneStage
                  size={20}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-crimson"
                />
                <div>
                  <div className="text-sm font-semibold text-ink">
                    Jadwal Training Online &amp; Offline
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Sertakan perkiraan tanggal, kota, dan jumlah peserta agar
                    tim kami segera mengonfirmasi jadwal pelatihan.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact & Real Social Channels */}
            <div className="mt-8 space-y-3.5 text-sm">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-ink/15 bg-red-deep px-5 py-4 text-cream shadow-[0_14px_32px_-14px_rgba(30,20,21,0.34)] transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <WhatsappLogo size={24} weight="fill" className="text-gold" />
                  <div>
                    <div className="text-xs text-cream-muted">
                      WhatsApp Pemesanan Resmi
                    </div>
                    <div className="font-mono text-sm font-semibold text-cream">
                      {SITE_CONFIG.whatsappDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} weight="bold" className="text-gold" />
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border-2 border-ink/20 bg-cream px-4 py-3 text-ink hover:border-ink transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramLogo
                    size={18}
                    weight="bold"
                    className="text-crimson"
                  />
                  <span>Instagram: {SITE_CONFIG.instagramHandle}</span>
                </span>
                <ArrowUpRight size={15} weight="bold" className="text-crimson" />
              </a>

              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border-2 border-ink/20 bg-cream px-4 py-3 text-ink hover:border-ink transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FacebookLogo
                    size={18}
                    weight="bold"
                    className="text-red-deep"
                  />
                  <span>Facebook: {SITE_CONFIG.facebookName}</span>
                </span>
                <ArrowUpRight size={15} weight="bold" className="text-red-deep" />
              </a>

              <div className="flex items-start gap-3 px-2 pt-1 text-ink-muted">
                <MapPin
                  size={18}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-crimson"
                />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Form on Cream Riso Card */}
          <div className="md:col-span-7">
            <div className="relative rounded-3xl border border-ink/15 bg-cream p-7 text-ink sm:p-11 shadow-[0_20px_48px_-18px_rgba(30,20,21,0.18)]">
              <CropMarks tone="dark" />

              <h2 className="font-editorial font-bold text-3xl text-ink sm:text-4xl">
                Kirim pesan terformat ke admin
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Pilih keperluan di bawah ini—pesan akan langsung tersusun rapi
                dan siap dikirim ke WhatsApp{" "}
                <strong>{SITE_CONFIG.whatsappDisplay}</strong>.
              </p>

              {submittedUrl ? (
                <div className="mt-8 rounded-2xl border-2 border-ink bg-gold-soft/75 p-6 space-y-4 shadow-[4px_4px_0_#1E1415]">
                  <div className="flex items-center gap-3 text-red-deep">
                    <CheckCircle size={26} weight="fill" />
                    <span className="font-editorial font-bold text-2xl text-ink">
                      Pesan Siap Dikirim
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-ink">
                    Terima kasih, <strong>{name}</strong>. Klik tombol di bawah
                    untuk membuka WhatsApp dengan detail keperluan{" "}
                    <em>{topic}</em> yang sudah terisi otomatis.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-crimson px-6 py-3.5 text-sm font-semibold text-cream shadow-[3px_3px_0_#1E1415] hover:bg-coral-deep"
                    >
                      <WhatsappLogo
                        size={18}
                        weight="fill"
                        className="text-gold"
                      />
                      <span>Buka WhatsApp Sekarang</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="rounded-full border-2 border-ink/30 bg-cream px-5 py-3.5 text-xs font-semibold text-ink hover:border-ink cursor-pointer"
                    >
                      Ubah Pesan
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-7 space-y-5"
                  noValidate
                >
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Topik Keperluan
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(item)}
                            className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? "border-ink bg-crimson text-cream shadow-[2px_2px_0_#1E1415]"
                                : "border-ink/25 bg-paper text-ink hover:border-ink"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ct-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        maxLength={100}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Nama Anda"
                        className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="ct-inst"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        Sekolah / TPA / Rumah Tahfizh (Opsional)
                      </label>
                      <input
                        id="ct-inst"
                        type="text"
                        maxLength={120}
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="Contoh: Rumah Tahfizh Al-Fajr"
                        className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ct-msg"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Detail Pesan
                    </label>
                    <textarea
                      id="ct-msg"
                      rows={4}
                      maxLength={600}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Tuliskan jumlah pesanan buku, rencana jadwal training, atau pertanyaan Anda..."
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-coral-deep">{error}</p>
                  )}

                  <MagneticButton
                    type="submit"
                    variant="crimson"
                    className="w-full"
                  >
                    <WhatsappLogo
                      size={18}
                      weight="fill"
                      className="text-gold"
                    />
                    <span>Susun &amp; Kirim Pesan ke WhatsApp</span>
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
