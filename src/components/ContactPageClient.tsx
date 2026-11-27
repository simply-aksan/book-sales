"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Buildings,
  CheckCircle,
  EnvelopeSimple,
  InstagramLogo,
  MapPin,
  MicrophoneStage,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  SITE_CONFIG,
  buildWhatsAppContactUrl,
} from "@/data/site-content";
import {
  CropMarks,
  EditorialHoverText,
  MagneticButton,
  RisoSticker,
} from "@/components/CreativePrimitives";

const TOPICS = [
  "Pemesanan Grosir Pesantren / Lembaga",
  "Undangan Bedah Buku & Pelatihan Tahfidz",
  "Kemitraan Reseller / Toko Buku",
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
    if (name.trim().length < 2) {
      setError("Mohon tuliskan nama lengkap Anda.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Tuliskan detail keperluan Anda minimal 10 karakter.");
      return;
    }
    setError("");
    const url = buildWhatsAppContactUrl({
      topic,
      name: name.trim(),
      institution: institution.trim(),
      message: message.trim(),
    });
    setSubmittedUrl(url);
  };

  return (
    <div className="bg-paper bg-halftone-paper text-ink">
      <section
        data-nav-tone="light"
        className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Direct Channels & Context */}
          <div className="lg:col-span-5">
            <RisoSticker tone="coral" tilt="-rotate-2">
              <span>Hubungi Tim &amp; Penerbit</span>
            </RisoSticker>

            <h1 className="mt-5 font-editorial font-bold text-5xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
              <EditorialHoverText
                text="Mari berdiskusi"
                accentFirstLetter
                hoverColor="text-teal"
              />{" "}
              <span className="italic text-coral riso-shadow-mustard">
                secara langsung.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-ink-muted max-w-[44ch]">
              Untuk pemesanan paket grosir sekolah/pesantren, undangan bedah
              buku bersama {SITE_CONFIG.brandName}, atau bantuan seputar
              pengiriman pesanan Anda.
            </p>

            {/* Quick Use-Case Notes */}
            <div className="mt-8 space-y-4 border-y-2 border-ink/15 py-6">
              <div className="flex items-start gap-3.5">
                <Buildings
                  size={20}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-teal"
                />
                <div>
                  <div className="text-sm font-semibold text-ink">
                    Pengadaan Pesantren &amp; Sekolah
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Tersedia harga khusus mulai dari 10 eksemplar lengkap dengan
                    faktur resmi dan slide materi pengajar.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MicrophoneStage
                  size={20}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-coral"
                />
                <div>
                  <div className="text-sm font-semibold text-ink">
                    Jadwal Bedah Buku &amp; Workshop
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                    Sertakan perkiraan tanggal, kota, dan jumlah peserta agar
                    tim kami segera mengonfirmasi ketersediaan jadwal.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="mt-8 space-y-4 text-sm">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border-2 border-ink bg-teal px-5 py-4 text-cream shadow-[4px_4px_0_#1D2B29] transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <WhatsappLogo size={24} weight="fill" className="text-mustard" />
                  <div>
                    <div className="text-xs text-cream-muted">
                      WhatsApp Admin Penerbit
                    </div>
                    <div className="font-mono text-sm font-semibold text-cream">
                      {SITE_CONFIG.whatsappDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} weight="bold" className="text-mustard" />
              </a>

              <div className="flex items-center gap-3 px-2 text-ink-muted">
                <EnvelopeSimple size={18} weight="bold" className="text-coral" />
                <span>{SITE_CONFIG.email}</span>
              </div>
              <div className="flex items-center gap-3 px-2 text-ink-muted">
                <InstagramLogo size={18} weight="bold" className="text-teal" />
                <span>{SITE_CONFIG.instagram}</span>
              </div>
              <div className="flex items-center gap-3 px-2 text-ink-muted">
                <MapPin size={18} weight="bold" className="text-coral" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Form on Cream Riso Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border-2 border-ink bg-cream p-7 text-ink sm:p-11 shadow-[8px_8px_0_#13625C]">
              <CropMarks tone="dark" />

              <h2 className="font-editorial font-bold text-3xl text-ink sm:text-4xl">
                Kirim pesan terformat ke admin
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Pilih keperluan di bawah ini—pesan akan langsung tersusun rapi
                dan siap dikirim melalui WhatsApp.
              </p>

              {submittedUrl ? (
                <div className="mt-8 rounded-2xl border-2 border-ink bg-mustard-soft/65 p-6 space-y-4 shadow-[4px_4px_0_#1D2B29]">
                  <div className="flex items-center gap-3 text-teal-deep">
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
                      className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-coral px-6 py-3.5 text-sm font-semibold text-cream shadow-[3px_3px_0_#1D2B29] hover:bg-coral-deep"
                    >
                      <WhatsappLogo size={18} weight="fill" className="text-mustard" />
                      <span>Buka WhatsApp Sekarang</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="rounded-full border-2 border-ink/30 bg-cream px-5 py-3.5 text-xs font-semibold text-ink hover:border-ink"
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
                  {/* Topic Selector Pills */}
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
                            className={`rounded-full border-2 px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? "border-ink bg-teal text-cream shadow-[2px_2px_0_#1D2B29]"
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
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Anda"
                        className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="ct-inst"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        Pesantren / Instansi (Opsional)
                      </label>
                      <input
                        id="ct-inst"
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="Contoh: Rumah Qur'an Al-Fajr"
                        className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal focus:outline-none"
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
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan jumlah pesanan grosir, rencana jadwal kajian, atau pertanyaan Anda..."
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-teal focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-coral-deep">{error}</p>
                  )}

                  <MagneticButton type="submit" variant="coral" className="w-full">
                    <WhatsappLogo size={18} weight="fill" className="text-mustard" />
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
