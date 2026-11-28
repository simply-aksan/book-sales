"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { SITE_CONFIG } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="border-t border-cream/15 bg-red-deep bg-halftone-red text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-gold font-editorial italic font-bold text-lg text-ink shadow-md">
                {SITE_CONFIG.brandMonogram}
              </span>
              <div>
                <div className="font-editorial font-bold text-2xl tracking-wide text-cream">
                  {SITE_CONFIG.brandName}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                  {SITE_CONFIG.brandSubline}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream-muted">
              Pusat resmi{" "}
              <strong className="text-cream">
                Buku Panduan Menghafal Al-Qur&apos;an Metode Ayat
              </strong>{" "}
              dan pelatihan tahfizh terarah bersama Ust. Dr (cand) Imat Ruhimat,
              M.M.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Navigasi
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream-muted">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Beranda · Metode Ayat Juz 30
                </Link>
              </li>
              <li>
                <Link
                  href="/#video-penjelasan"
                  className="hover:text-gold transition-colors"
                >
                  Video Penjelasan
                </Link>
              </li>
              <li>
                <Link
                  href="/#opsi-pembelian"
                  className="hover:text-gold transition-colors"
                >
                  Harga &amp; Paket Training
                </Link>
              </li>
              <li>
                <Link
                  href="/karya-lain"
                  className="hover:text-gold transition-colors"
                >
                  Karya Lainnya
                </Link>
              </li>
              <li>
                <Link
                  href="/penulis"
                  className="hover:text-gold transition-colors"
                >
                  Biografi Penulis
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover:text-gold transition-colors"
                >
                  Kontak &amp; Lembaga
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Real Socials Column */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Pemesanan &amp; Media Sosial
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream-muted">
              <li className="flex items-start gap-2.5">
                <WhatsappLogo
                  size={18}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramLogo
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  <span>{SITE_CONFIG.instagramHandle}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FacebookLogo
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  <span>Facebook: {SITE_CONFIG.facebookName}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.publisherName}. Hak cipta dilindungi.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-cream-muted/85">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.brandSubline}
          </p>
        </div>
      </div>
    </footer>
  );
}
